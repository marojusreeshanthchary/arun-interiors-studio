import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { auth, db, googleAuthProvider, handleFirestoreError, OperationType } from "@/lib/firebase";
import {
  defaultPricingPackages,
  defaultServices,
  defaultSiteSettings,
  defaultTestimonials,
  portfolioPhotos,
  projects as defaultProjects,
  type EnquiryItem,
  type EnquiryStatus,
  type PortfolioCategory,
  type PortfolioPhoto,
  type PricingPackageRecord,
  type Project,
  type ServiceRecord,
  type SiteSettingsData,
  type TestimonialRecord,
} from "@/lib/site-data";

const BOOTSTRAPPED_ADMIN_EMAILS = ["sricharyy@gmail.com", "thearuninteriors@gmail.com"];

const clampStr = (val: string | undefined | null, max: number, fallback = ""): string => {
  const s = (val ?? fallback).trim();
  return s.length > max ? s.slice(0, max) : s;
};

const safeId = (raw: string): string => {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
  return cleaned || `item-${Date.now()}`;
};

export interface AdminProfileRecord {
  uid: string;
  email: string;
  displayName: string;
  role: "admin";
}

interface CMSContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  dbSeeded: boolean;
  seeding: boolean;
  siteSettings: SiteSettingsData;
  services: ServiceRecord[];
  projects: Project[];
  galleryImages: PortfolioPhoto[];
  pricingPackages: PricingPackageRecord[];
  testimonials: TestimonialRecord[];
  enquiries: EnquiryItem[];
  admins: AdminProfileRecord[];
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  initializeAndSeedDatabase: () => Promise<void>;
  saveSiteSettings: (next: SiteSettingsData) => Promise<void>;
  saveService: (item: ServiceRecord, isNew?: boolean) => Promise<void>;
  removeService: (id: string) => Promise<void>;
  saveProject: (item: Project, isNew?: boolean) => Promise<void>;
  removeProject: (id: string) => Promise<void>;
  saveGalleryImage: (item: PortfolioPhoto, isNew?: boolean) => Promise<void>;
  removeGalleryImage: (id: string) => Promise<void>;
  savePricingPackage: (item: PricingPackageRecord, isNew?: boolean) => Promise<void>;
  removePricingPackage: (id: string) => Promise<void>;
  saveTestimonial: (item: TestimonialRecord, isNew?: boolean) => Promise<void>;
  removeTestimonial: (id: string) => Promise<void>;
  submitPublicEnquiry: (
    input: Omit<
      EnquiryItem,
      "id" | "status" | "followUpDate" | "internalNotes" | "createdAt" | "updatedAt"
    >,
  ) => Promise<string>;
  updateEnquiryRecord: (
    id: string,
    patch: { status: EnquiryStatus; followUpDate: string; internalNotes: string },
  ) => Promise<void>;
  removeEnquiryRecord: (id: string) => Promise<void>;
}

const CMSContext = createContext<CMSContextValue | null>(null);

export function CMSProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isRegisteredAdmin, setIsRegisteredAdmin] = useState(false);
  const [dbSeeded, setDbSeeded] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const [siteSettings, setSiteSettings] = useState<SiteSettingsData>(defaultSiteSettings);
  const [services, setServices] = useState<ServiceRecord[]>(defaultServices);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [galleryImages, setGalleryImages] = useState<PortfolioPhoto[]>(portfolioPhotos);
  const [pricingPackages, setPricingPackages] =
    useState<PricingPackageRecord[]>(defaultPricingPackages);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>(defaultTestimonials);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [admins, setAdmins] = useState<AdminProfileRecord[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (
          currentUser.email &&
          BOOTSTRAPPED_ADMIN_EMAILS.includes(currentUser.email.toLowerCase())
        ) {
          setIsRegisteredAdmin(true);
        } else {
          try {
            const adminSnap = await getDoc(doc(db, "admins", currentUser.uid));
            setIsRegisteredAdmin(adminSnap.exists());
          } catch {
            setIsRegisteredAdmin(false);
          }
        }
      } else {
        setIsRegisteredAdmin(false);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const isAdmin = useMemo(() => {
    if (!user || !user.emailVerified) return false;
    if (user.email && BOOTSTRAPPED_ADMIN_EMAILS.includes(user.email.toLowerCase())) {
      return true;
    }
    return isRegisteredAdmin;
  }, [user, isRegisteredAdmin]);

  // Subscribe to public / admin Firestore collections
  useEffect(() => {
    if (typeof window === "undefined" || !authReady) return;

    const unsubscribers: Array<() => void> = [];

    // 1. site_settings/main
    const settingsRef = doc(db, "site_settings", "main");
    unsubscribers.push(
      onSnapshot(
        settingsRef,
        (snap) => {
          if (snap.exists()) {
            const d = snap.data() as Partial<SiteSettingsData>;
            setDbSeeded(true);
            setSiteSettings({
              ...defaultSiteSettings,
              ...d,
            });
          } else {
            setDbSeeded(false);
          }
        },
        (err) => {
          // If unseeded and not public, ignore quietly; otherwise report permission errors
          if (isAdmin) {
            handleFirestoreError(err, OperationType.GET, "site_settings/main");
          }
        },
      ),
    );

    // 2. services
    const servicesQuery = isAdmin
      ? collection(db, "services")
      : query(collection(db, "services"), where("published", "==", true));
    unsubscribers.push(
      onSnapshot(
        servicesQuery,
        (snap) => {
          if (!snap.empty) {
            const items: ServiceRecord[] = snap.docs.map((docSnap) => {
              const d = docSnap.data();
              return {
                id: docSnap.id,
                slug: String(d.slug ?? docSnap.id),
                title: String(d.title ?? ""),
                shortDescription: String(d.shortDescription ?? ""),
                fullDescription: String(d.fullDescription ?? ""),
                mainImage: String(d.mainImage ?? "/portfolio/extracted/photo-18.jpg"),
                galleryImages: Array.isArray(d.galleryImages) ? d.galleryImages.map(String) : [],
                displayOrder: Number(d.displayOrder ?? 1),
                ctaText: String(d.ctaText ?? "Enquire Now"),
                published: Boolean(d.published ?? true),
              };
            });
            items.sort((a, b) => a.displayOrder - b.displayOrder);
            setServices(items);
          }
        },
        (err) => handleFirestoreError(err, OperationType.LIST, "services"),
      ),
    );

    // 3. projects
    const projectsQuery = isAdmin
      ? collection(db, "projects")
      : query(collection(db, "projects"), where("published", "==", true));
    unsubscribers.push(
      onSnapshot(
        projectsQuery,
        (snap) => {
          if (!snap.empty) {
            const items: Project[] = snap.docs.map((docSnap) => {
              const d = docSnap.data();
              return {
                id: docSnap.id,
                slug: String(d.slug ?? docSnap.id),
                number: String(d.projectNumber ?? "01"),
                title: String(d.title ?? ""),
                publicName: String(d.publicName ?? ""),
                privateClientName: String(d.clientName ?? ""),
                location: String(d.location ?? "Hyderabad"),
                type: String(d.propertyType ?? "Residential"),
                category: (d.category as PortfolioCategory) ?? "Modular Kitchens",
                scope: Array.isArray(d.scopeItems) ? d.scopeItems.map(String) : [],
                details: Array.isArray(d.detailItems) ? d.detailItems.map(String) : [],
                cost: String(d.historicalCost ?? ""),
                completionYear: String(d.completionYear ?? ""),
                image: "project01",
                coverImage: String(d.coverImage ?? "/portfolio/extracted/photo-01.jpg"),
                galleryImages: Array.isArray(d.galleryImages) ? d.galleryImages.map(String) : [],
                summary: String(d.summary ?? ""),
                featured: Boolean(d.featured ?? false),
                displayOrder: Number(d.displayOrder ?? 1),
                published: Boolean(d.published ?? true),
                status: d.published ? "public" : "ready-for-review",
              };
            });
            items.sort((a, b) => a.displayOrder - b.displayOrder);
            setProjects(items);
          }
        },
        (err) => handleFirestoreError(err, OperationType.LIST, "projects"),
      ),
    );

    // 4. gallery_images
    const galleryQuery = isAdmin
      ? collection(db, "gallery_images")
      : query(collection(db, "gallery_images"), where("published", "==", true));
    unsubscribers.push(
      onSnapshot(
        galleryQuery,
        (snap) => {
          if (!snap.empty) {
            const items: PortfolioPhoto[] = snap.docs.map((docSnap) => {
              const d = docSnap.data();
              return {
                id: docSnap.id,
                pageNumber: Number(d.pageNumber ?? 1),
                src: String(d.src ?? "/portfolio/extracted/photo-01.jpg"),
                title: String(d.title ?? ""),
                caption: String(d.caption ?? ""),
                altText: String(d.altText ?? d.title ?? "Arun Interiors project photo"),
                category: (d.category as PortfolioCategory) ?? "Modular Kitchens",
                projectSlug: String(d.projectSlug ?? "narsingi-2bhk-modular-interior"),
                projectNumber: String(d.projectNumber ?? "01"),
                projectTitle: String(d.projectTitle ?? "Arun Interiors Project"),
                location: String(d.location ?? "Hyderabad"),
                featured: Boolean(d.featured ?? false),
                displayOrder: Number(d.displayOrder ?? 1),
                published: Boolean(d.published ?? true),
              };
            });
            items.sort((a, b) => a.displayOrder - b.displayOrder);
            setGalleryImages(items);
          }
        },
        (err) => handleFirestoreError(err, OperationType.LIST, "gallery_images"),
      ),
    );

    // 5. pricing_packages
    const pricingQuery = isAdmin
      ? collection(db, "pricing_packages")
      : query(collection(db, "pricing_packages"), where("published", "==", true));
    unsubscribers.push(
      onSnapshot(
        pricingQuery,
        (snap) => {
          if (!snap.empty) {
            const items: PricingPackageRecord[] = snap.docs.map((docSnap) => {
              const d = docSnap.data();
              return {
                id: docSnap.id,
                propertyType: String(d.propertyType ?? ""),
                startingBudget: String(d.startingBudget ?? ""),
                description: String(d.description ?? ""),
                displayOrder: Number(d.displayOrder ?? 1),
                published: Boolean(d.published ?? true),
              };
            });
            items.sort((a, b) => a.displayOrder - b.displayOrder);
            setPricingPackages(items);
          }
        },
        (err) => handleFirestoreError(err, OperationType.LIST, "pricing_packages"),
      ),
    );

    // 6. testimonials
    const testimonialsQuery = isAdmin
      ? collection(db, "testimonials")
      : query(collection(db, "testimonials"), where("published", "==", true));
    unsubscribers.push(
      onSnapshot(
        testimonialsQuery,
        (snap) => {
          const items: TestimonialRecord[] = snap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              clientName: String(d.clientName ?? ""),
              propertyDetails: String(d.propertyDetails ?? ""),
              quote: String(d.quote ?? ""),
              displayOrder: Number(d.displayOrder ?? 1),
              published: Boolean(d.published ?? false),
            };
          });
          items.sort((a, b) => a.displayOrder - b.displayOrder);
          setTestimonials(items);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, "testimonials"),
      ),
    );

    // 7. Admin-only collections: enquiries & admins
    if (isAdmin) {
      const enquiriesQuery = query(
        collection(db, "enquiries"),
        where("consentAccepted", "==", true),
      );
      unsubscribers.push(
        onSnapshot(
          enquiriesQuery,
          (snap) => {
            const items: EnquiryItem[] = snap.docs.map((docSnap) => {
              const d = docSnap.data();
              return {
                id: docSnap.id,
                fullName: String(d.fullName ?? ""),
                phone: String(d.phone ?? ""),
                email: String(d.email ?? ""),
                propertyType: String(d.propertyType ?? ""),
                requiredServices: Array.isArray(d.requiredServices)
                  ? d.requiredServices.map(String)
                  : [],
                approxBudget: String(d.approxBudget ?? ""),
                projectLocation: String(d.projectLocation ?? ""),
                preferredContactMethod:
                  (d.preferredContactMethod as EnquiryItem["preferredContactMethod"]) ??
                  "Phone Call",
                message: String(d.message ?? ""),
                consentAccepted: Boolean(d.consentAccepted ?? true),
                status: (d.status as EnquiryStatus) ?? "New",
                followUpDate: String(d.followUpDate ?? ""),
                internalNotes: String(d.internalNotes ?? ""),
                createdAt: d.createdAt,
                updatedAt: d.updatedAt,
              };
            });
            setEnquiries(items);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "enquiries"),
        ),
      );

      const adminsQuery = query(collection(db, "admins"), where("role", "==", "admin"));
      unsubscribers.push(
        onSnapshot(
          adminsQuery,
          (snap) => {
            const items: AdminProfileRecord[] = snap.docs.map((docSnap) => {
              const d = docSnap.data();
              return {
                uid: String(d.uid ?? docSnap.id),
                email: String(d.email ?? ""),
                displayName: String(d.displayName ?? "Administrator"),
                role: "admin",
              };
            });
            setAdmins(items);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "admins"),
        ),
      );
    } else {
      setEnquiries([]);
      setAdmins([]);
    }

    return () => {
      unsubscribers.forEach((u) => u());
    };
  }, [authReady, isAdmin]);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleAuthProvider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  // Atomic First-Admin Setup & Initial Portfolio Seeding
  const initializeAndSeedDatabase = async () => {
    if (!user) throw new Error("Please sign in with Google first.");
    setSeeding(true);
    try {
      const batch = writeBatch(db);
      const now = serverTimestamp();

      // 1. Register current user in /admins/{uid}
      batch.set(doc(db, "admins", user.uid), {
        uid: clampStr(user.uid, 128),
        email: clampStr(user.email, 150, "thearuninteriors@gmail.com"),
        displayName: clampStr(user.displayName, 120, "Arun Interiors Admin"),
        role: "admin",
        createdAt: now,
        updatedAt: now,
      });

      // 2. Create /site_settings/main
      batch.set(doc(db, "site_settings", "main"), {
        brand: clampStr(defaultSiteSettings.brand, 100),
        tagline: clampStr(defaultSiteSettings.tagline, 200),
        description: clampStr(defaultSiteSettings.description, 500),
        experienceYears: Number(defaultSiteSettings.experienceYears),
        email: clampStr(defaultSiteSettings.email, 150),
        phonePrimary: clampStr(defaultSiteSettings.phonePrimary, 40),
        phoneSecondary: clampStr(defaultSiteSettings.phoneSecondary, 40),
        whatsappNumber: clampStr(defaultSiteSettings.whatsappNumber, 40),
        address: clampStr(defaultSiteSettings.address, 300),
        website: clampStr(defaultSiteSettings.website, 200),
        instagramUrl: clampStr(defaultSiteSettings.instagramUrl, 300),
        facebookUrl: clampStr(defaultSiteSettings.facebookUrl, 300),
        heroTitle: clampStr(defaultSiteSettings.heroTitle, 200),
        heroSubtitle: clampStr(defaultSiteSettings.heroSubtitle, 500),
        heroImage: clampStr(defaultSiteSettings.heroImage, 500),
        aboutStory: clampStr(defaultSiteSettings.aboutStory, 3000),
        chairpersonName: clampStr(defaultSiteSettings.chairpersonName, 120),
        chairpersonRole: clampStr(defaultSiteSettings.chairpersonRole, 120),
        chairpersonBio: clampStr(defaultSiteSettings.chairpersonBio, 1000),
        ceoName: clampStr(defaultSiteSettings.ceoName, 120),
        ceoRole: clampStr(defaultSiteSettings.ceoRole, 120),
        ceoBio: clampStr(defaultSiteSettings.ceoBio, 1000),
        showPricingSection: Boolean(defaultSiteSettings.showPricingSection),
        showTestimonialsSection: Boolean(defaultSiteSettings.showTestimonialsSection),
        showClientNames: Boolean(defaultSiteSettings.showClientNames),
        showProjectCosts: Boolean(defaultSiteSettings.showProjectCosts),
        published: true,
        createdAt: now,
        updatedAt: now,
      });

      await batch.commit();
      setIsRegisteredAdmin(true);

      // 3. Seed 16 Services, 7 Projects, 4 Pricing Packages, and 40 Gallery Images
      const contentBatch = writeBatch(db);
      for (const s of defaultServices) {
        contentBatch.set(doc(db, "services", safeId(s.id)), {
          slug: safeId(s.slug),
          title: clampStr(s.title, 150),
          shortDescription: clampStr(s.shortDescription, 400),
          fullDescription: clampStr(s.fullDescription, 3000),
          mainImage: clampStr(s.mainImage, 500),
          galleryImages: s.galleryImages.slice(0, 10).map((u) => clampStr(u, 500)),
          displayOrder: Number(s.displayOrder),
          ctaText: clampStr(s.ctaText, 80, "Enquire Now"),
          published: Boolean(s.published),
          createdAt: now,
          updatedAt: now,
        });
      }

      for (const p of defaultProjects) {
        contentBatch.set(doc(db, "projects", safeId(p.id)), {
          slug: safeId(p.slug),
          projectNumber: clampStr(p.number, 20),
          title: clampStr(p.title, 160),
          publicName: clampStr(p.publicName, 160),
          clientName: clampStr(p.privateClientName ?? "", 160),
          location: clampStr(p.location, 160),
          propertyType: clampStr(p.type, 120),
          category: clampStr(p.category, 100),
          summary: clampStr(p.summary, 600),
          scopeItems: p.scope.slice(0, 15).map((x) => clampStr(x, 200)),
          detailItems: p.details.slice(0, 15).map((x) => clampStr(x, 250)),
          historicalCost: clampStr(p.cost, 60),
          completionYear: clampStr(p.completionYear, 20),
          coverImage: clampStr(p.coverImage, 500),
          galleryImages: p.galleryImages.slice(0, 20).map((u) => clampStr(u, 500)),
          featured: Boolean(p.featured),
          displayOrder: Number(p.displayOrder),
          published: Boolean(p.published),
          createdAt: now,
          updatedAt: now,
        });
      }

      for (const pkg of defaultPricingPackages) {
        contentBatch.set(doc(db, "pricing_packages", safeId(pkg.id)), {
          propertyType: clampStr(pkg.propertyType, 150),
          startingBudget: clampStr(pkg.startingBudget, 100),
          description: clampStr(pkg.description, 500),
          displayOrder: Number(pkg.displayOrder),
          published: Boolean(pkg.published),
          createdAt: now,
          updatedAt: now,
        });
      }

      for (const photo of portfolioPhotos) {
        contentBatch.set(doc(db, "gallery_images", safeId(photo.id)), {
          title: clampStr(photo.title, 200),
          caption: clampStr(photo.caption, 500),
          altText: clampStr(photo.altText, 250, photo.title),
          src: clampStr(photo.src, 150000),
          category: clampStr(photo.category, 100),
          projectSlug: clampStr(photo.projectSlug, 120),
          projectNumber: clampStr(photo.projectNumber, 20),
          projectTitle: clampStr(photo.projectTitle, 160),
          location: clampStr(photo.location, 160),
          pageNumber: Number(photo.pageNumber),
          featured: Boolean(photo.featured),
          displayOrder: Number(photo.displayOrder),
          published: Boolean(photo.published),
          createdAt: now,
          updatedAt: now,
        });
      }

      await contentBatch.commit();
      setDbSeeded(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "initializeAndSeedDatabase");
    } finally {
      setSeeding(false);
    }
  };

  const saveSiteSettings = async (next: SiteSettingsData) => {
    const ref = doc(db, "site_settings", "main");
    const payload = {
      brand: clampStr(next.brand, 100, "Arun Interiors"),
      tagline: clampStr(next.tagline, 200, defaultSiteSettings.tagline),
      description: clampStr(next.description, 500, defaultSiteSettings.description),
      experienceYears: Math.max(1, Math.min(100, Number(next.experienceYears) || 12)),
      email: clampStr(next.email, 150, defaultSiteSettings.email),
      phonePrimary: clampStr(next.phonePrimary, 40, defaultSiteSettings.phonePrimary),
      phoneSecondary: clampStr(next.phoneSecondary, 40),
      whatsappNumber: clampStr(next.whatsappNumber, 40, defaultSiteSettings.whatsappNumber),
      address: clampStr(next.address, 300, defaultSiteSettings.address),
      website: clampStr(next.website, 200),
      instagramUrl: clampStr(next.instagramUrl, 300),
      facebookUrl: clampStr(next.facebookUrl, 300),
      heroTitle: clampStr(next.heroTitle, 200, defaultSiteSettings.heroTitle),
      heroSubtitle: clampStr(next.heroSubtitle, 500, defaultSiteSettings.heroSubtitle),
      heroImage: clampStr(next.heroImage, 500, defaultSiteSettings.heroImage),
      aboutStory: clampStr(next.aboutStory, 3000, defaultSiteSettings.aboutStory),
      chairpersonName: clampStr(next.chairpersonName, 120),
      chairpersonRole: clampStr(next.chairpersonRole, 120),
      chairpersonBio: clampStr(next.chairpersonBio, 1000),
      ceoName: clampStr(next.ceoName, 120),
      ceoRole: clampStr(next.ceoRole, 120),
      ceoBio: clampStr(next.ceoBio, 1000),
      showPricingSection: Boolean(next.showPricingSection),
      showTestimonialsSection: Boolean(next.showTestimonialsSection),
      showClientNames: Boolean(next.showClientNames),
      showProjectCosts: Boolean(next.showProjectCosts),
      published: Boolean(next.published),
      updatedAt: serverTimestamp(),
    };
    try {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, payload);
      } else {
        await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "site_settings/main");
    }
  };

  const saveService = async (item: ServiceRecord, isNew = false) => {
    const docId = safeId(item.id || item.slug || item.title);
    const ref = doc(db, "services", docId);
    const payload = {
      slug: safeId(item.slug || item.title),
      title: clampStr(item.title, 150, "Interior Service"),
      shortDescription: clampStr(item.shortDescription, 400, "Interior service by Arun Interiors."),
      fullDescription: clampStr(item.fullDescription, 3000, item.shortDescription),
      mainImage: clampStr(item.mainImage, 500, "/portfolio/extracted/photo-18.jpg"),
      galleryImages: item.galleryImages.slice(0, 10).map((u) => clampStr(u, 500)),
      displayOrder: Math.max(0, Math.min(1000, Number(item.displayOrder) || 1)),
      ctaText: clampStr(item.ctaText, 80, "Enquire Now"),
      published: Boolean(item.published),
      updatedAt: serverTimestamp(),
    };
    try {
      if (!isNew) {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, payload);
          return;
        }
      }
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `services/${docId}`);
    }
  };

  const removeService = async (id: string) => {
    const docId = safeId(id);
    try {
      await deleteDoc(doc(db, "services", docId));
      setServices((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `services/${docId}`);
    }
  };

  const saveProject = async (item: Project, isNew = false) => {
    const docId = safeId(item.id || item.slug || item.title);
    const ref = doc(db, "projects", docId);
    const payload = {
      slug: safeId(item.slug || item.title),
      projectNumber: clampStr(item.number, 20, "01"),
      title: clampStr(item.title, 160, "Interior Project"),
      publicName: clampStr(item.publicName, 160, item.title),
      clientName: clampStr(item.privateClientName ?? "", 160),
      location: clampStr(item.location, 160, "Hyderabad"),
      propertyType: clampStr(item.type, 120, "2 BHK flat"),
      category: clampStr(item.category, 100, "Modular Kitchens"),
      summary: clampStr(item.summary, 600, "Executed by Arun Interiors."),
      scopeItems: item.scope.slice(0, 15).map((s) => clampStr(s, 200)),
      detailItems: item.details.slice(0, 15).map((d) => clampStr(d, 250)),
      historicalCost: clampStr(item.cost, 60),
      completionYear: clampStr(item.completionYear, 20),
      coverImage: clampStr(item.coverImage, 500, "/portfolio/extracted/photo-01.jpg"),
      galleryImages: item.galleryImages.slice(0, 20).map((u) => clampStr(u, 500)),
      featured: Boolean(item.featured),
      displayOrder: Math.max(0, Math.min(1000, Number(item.displayOrder) || 1)),
      published: Boolean(item.published),
      updatedAt: serverTimestamp(),
    };
    try {
      if (!isNew) {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, payload);
          return;
        }
      }
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `projects/${docId}`);
    }
  };

  const removeProject = async (id: string) => {
    const docId = safeId(id);
    try {
      await deleteDoc(doc(db, "projects", docId));
      setProjects((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${docId}`);
    }
  };

  const saveGalleryImage = async (item: PortfolioPhoto, isNew = false) => {
    const docId = safeId(item.id || item.title);
    const ref = doc(db, "gallery_images", docId);
    const payload = {
      title: clampStr(item.title, 200, "Portfolio Photograph"),
      caption: clampStr(item.caption, 500),
      altText: clampStr(item.altText || item.title, 250, "Arun Interiors work"),
      src: clampStr(item.src, 150000, "/portfolio/extracted/photo-01.jpg"),
      category: clampStr(item.category, 100, "Modular Kitchens"),
      projectSlug: clampStr(item.projectSlug, 120, "narsingi-2bhk-modular-interior"),
      projectNumber: clampStr(item.projectNumber, 20, "01"),
      projectTitle: clampStr(item.projectTitle, 160, "Arun Interiors Project"),
      location: clampStr(item.location, 160, "Hyderabad"),
      pageNumber: Math.max(0, Math.min(500, Number(item.pageNumber) || 1)),
      featured: Boolean(item.featured),
      displayOrder: Math.max(0, Math.min(2000, Number(item.displayOrder) || 1)),
      published: Boolean(item.published),
      updatedAt: serverTimestamp(),
    };
    try {
      if (!isNew) {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, payload);
          return;
        }
      }
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `gallery_images/${docId}`);
    }
  };

  const removeGalleryImage = async (id: string) => {
    const docId = safeId(id);
    try {
      await deleteDoc(doc(db, "gallery_images", docId));
      setGalleryImages((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery_images/${docId}`);
    }
  };

  const savePricingPackage = async (item: PricingPackageRecord, isNew = false) => {
    const docId = safeId(item.id || item.propertyType);
    const ref = doc(db, "pricing_packages", docId);
    const payload = {
      propertyType: clampStr(item.propertyType, 150, "2 BHK flat"),
      startingBudget: clampStr(item.startingBudget, 100, "₹7–7.5 lakh"),
      description: clampStr(item.description, 500),
      displayOrder: Math.max(0, Math.min(500, Number(item.displayOrder) || 1)),
      published: Boolean(item.published),
      updatedAt: serverTimestamp(),
    };
    try {
      if (!isNew) {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, payload);
          return;
        }
      }
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `pricing_packages/${docId}`);
    }
  };

  const removePricingPackage = async (id: string) => {
    const docId = safeId(id);
    try {
      await deleteDoc(doc(db, "pricing_packages", docId));
      setPricingPackages((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `pricing_packages/${docId}`);
    }
  };

  const saveTestimonial = async (item: TestimonialRecord, isNew = false) => {
    const docId = safeId(item.id || item.clientName);
    const ref = doc(db, "testimonials", docId);
    const payload = {
      clientName: clampStr(item.clientName, 120, "Verified Client"),
      propertyDetails: clampStr(item.propertyDetails, 160, "Hyderabad Residence"),
      quote: clampStr(item.quote, 1500, "Approved testimonial."),
      displayOrder: Math.max(0, Math.min(500, Number(item.displayOrder) || 1)),
      published: Boolean(item.published),
      updatedAt: serverTimestamp(),
    };
    try {
      if (!isNew) {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, payload);
          return;
        }
      }
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `testimonials/${docId}`);
    }
  };

  const removeTestimonial = async (id: string) => {
    const docId = safeId(id);
    try {
      await deleteDoc(doc(db, "testimonials", docId));
      setTestimonials((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `testimonials/${docId}`);
    }
  };

  const submitPublicEnquiry: CMSContextValue["submitPublicEnquiry"] = async (input) => {
    const enquiryId = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const ref = doc(db, "enquiries", enquiryId);
    const payload = {
      fullName: clampStr(input.fullName, 120),
      phone: clampStr(input.phone, 30),
      email: clampStr(input.email, 150),
      propertyType: clampStr(input.propertyType, 100, "2 BHK Flat"),
      requiredServices: input.requiredServices.slice(0, 16).map((s) => clampStr(s, 120)),
      approxBudget: clampStr(input.approxBudget, 100),
      projectLocation: clampStr(input.projectLocation, 200),
      preferredContactMethod: input.preferredContactMethod,
      message: clampStr(input.message, 2000),
      consentAccepted: true,
      status: "New" as const,
      followUpDate: "",
      internalNotes: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(ref, payload);
      return enquiryId;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `enquiries/${enquiryId}`);
    }
  };

  const updateEnquiryRecord: CMSContextValue["updateEnquiryRecord"] = async (id, patch) => {
    const ref = doc(db, "enquiries", id);
    try {
      await updateDoc(ref, {
        status: patch.status,
        followUpDate: clampStr(patch.followUpDate, 40),
        internalNotes: clampStr(patch.internalNotes, 4000),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `enquiries/${id}`);
    }
  };

  const removeEnquiryRecord = async (id: string) => {
    try {
      await deleteDoc(doc(db, "enquiries", id));
      setEnquiries((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `enquiries/${id}`);
    }
  };

  const value: CMSContextValue = {
    user,
    authReady,
    isAdmin,
    dbSeeded,
    seeding,
    siteSettings,
    services,
    projects,
    galleryImages,
    pricingPackages,
    testimonials,
    enquiries,
    admins,
    signInWithGoogle,
    logout,
    initializeAndSeedDatabase,
    saveSiteSettings,
    saveService,
    removeService,
    saveProject,
    removeProject,
    saveGalleryImage,
    removeGalleryImage,
    savePricingPackage,
    removePricingPackage,
    saveTestimonial,
    removeTestimonial,
    submitPublicEnquiry,
    updateEnquiryRecord,
    removeEnquiryRecord,
  };

  return <CMSContext.Provider value={value}>{children}</CMSContext.Provider>;
}

export function useCMS() {
  const ctx = useContext(CMSContext);
  if (!ctx) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return ctx;
}

export { CMSProvider as CmsProvider, useCMS as useCms };
