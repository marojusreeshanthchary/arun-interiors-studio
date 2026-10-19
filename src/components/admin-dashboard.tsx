import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Image as ImageIcon,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageCircle,
  MessageSquareQuote,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCMS } from "@/lib/cms-store";
import {
  enquiryStatuses,
  portfolioCategories,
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
import arunLogo from "@/assets/arun/arun-interiors-logo.svg";

type AdminTab =
  | "dashboard"
  | "enquiries"
  | "projects"
  | "gallery"
  | "services"
  | "pricing"
  | "testimonials"
  | "settings";

const inputClass =
  "w-full border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-hidden focus:border-accent";

async function compressImageFileToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select a valid image file (JPG, PNG, or WebP).");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("File size exceeds 10 MB limit.");
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context unavailable."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminPortal() {
  const {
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
    updateEnquiryRecord,
    removeEnquiryRecord,
  } = useCMS();

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const notify = (type: "success" | "error", text: string) => {
    setStatusBanner({ type, text });
    setTimeout(() => {
      setStatusBanner((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  };

  if (!authReady) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-secondary px-5">
        <div className="border border-border bg-background p-10 text-center">
          <p className="eyebrow">Arun Interiors Admin</p>
          <h1 className="mt-3 font-display text-3xl">Verifying administrator session…</h1>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-[82vh] items-center justify-center bg-secondary px-5 py-16">
        <div className="w-full max-w-md border border-border bg-background p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <img
              src={arunLogo}
              alt="Arun Interiors"
              className="h-14 w-14 shrink-0 object-contain"
            />
            <div>
              <p className="eyebrow">Protected Portal</p>
              <h1 className="font-display text-3xl">Studio Administration</h1>
            </div>
          </div>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            Sign in with your authorized Google account to manage projects, services, gallery
            photography, pricing, site settings, and customer enquiries.
          </p>
          {authError && (
            <div className="mt-4 border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
              {authError}
            </div>
          )}
          <Button
            type="button"
            size="lg"
            className="mt-6 w-full"
            onClick={async () => {
              setAuthError(null);
              try {
                await signInWithGoogle();
              } catch (err) {
                setAuthError(
                  err instanceof Error ? err.message : "Google sign-in was cancelled or failed.",
                );
              }
            }}
          >
            Sign in with Google
          </Button>
          <div className="mt-6 border-t border-border pt-4 text-xs leading-6 text-muted-foreground">
            <p className="font-semibold text-foreground">Initial Administrator Setup:</p>
            <p className="mt-1">
              The business owner (<strong>thearuninteriors@gmail.com</strong>) or the first verified
              Google user to initialize the database is automatically granted administrator access.
            </p>
          </div>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" /> Return to public website
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!isAdmin && dbSeeded) {
    return (
      <main className="flex min-h-[78vh] items-center justify-center bg-secondary px-5 py-16">
        <div className="w-full max-w-lg border border-border bg-background p-8 sm:p-10">
          <ShieldAlert className="size-10 text-destructive" />
          <h1 className="mt-4 font-display text-3xl">Unauthorized Account</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Signed in as <strong>{user.email}</strong>. This account is not registered as an Arun
            Interiors administrator. Please sign in with <strong>thearuninteriors@gmail.com</strong>{" "}
            or an authorized studio administrator account.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button type="button" variant="outline" onClick={() => logout()}>
              <LogOut className="size-4" /> Sign out
            </Button>
            <Button asChild>
              <Link to="/">Return to Home</Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const publishedProjectsCount = projects.filter((p) => p.published).length;
  const publishedServicesCount = services.filter((s) => s.published).length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;
  const followUpCount = enquiries.filter((e) =>
    ["New", "Contacted", "Site Visit", "Quotation", "Negotiation"].includes(e.status),
  ).length;

  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    count?: number;
  }> = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "enquiries", label: "Enquiries", icon: Mail, count: enquiries.length },
    { id: "projects", label: "Projects", icon: FolderKanban, count: projects.length },
    { id: "gallery", label: "Gallery & Media", icon: ImageIcon, count: galleryImages.length },
    { id: "services", label: "Services", icon: Wrench, count: services.length },
    { id: "pricing", label: "Indicative Pricing", icon: Tag, count: pricingPackages.length },
    {
      id: "testimonials",
      label: "Testimonials",
      icon: MessageSquareQuote,
      count: testimonials.length,
    },
    { id: "settings", label: "Site Settings & About", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-secondary">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Admin Sidebar */}
        <aside className="w-full shrink-0 border-b border-border bg-foreground text-background lg:min-h-screen lg:w-64 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between border-b border-background/15 px-5 py-5">
            <div className="min-w-0">
              <p className="truncate font-display text-2xl uppercase tracking-wider">
                Arun Interiors
              </p>
              <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.22em] text-background/60">
                Admin Console
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs text-background/75 hover:text-background"
              title="View public site"
            >
              Site <ExternalLink className="size-3.5" />
            </Link>
          </div>

          <nav className="flex gap-1 overflow-x-auto p-3 lg:grid lg:p-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "bg-background text-foreground"
                      : "text-background/75 hover:bg-background/10 hover:text-background"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="size-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === "number" && (
                    <span className="text-[11px] opacity-70 tabular-nums">{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden border-t border-background/15 p-5 lg:block">
            <div className="flex items-center gap-2 text-xs text-background/80">
              <ShieldCheck className="size-4 shrink-0 text-accent" />
              <span className="truncate">{user.email}</span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => logout()}
              className="mt-4 w-full border-background/25 bg-transparent text-background hover:bg-background/10"
            >
              <LogOut className="size-3.5" /> Sign Out
            </Button>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          {statusBanner && (
            <div
              className={`mb-6 flex items-center justify-between border px-4 py-3 text-sm ${
                statusBanner.type === "success"
                  ? "border-accent bg-background text-foreground"
                  : "border-destructive bg-destructive/10 text-destructive"
              }`}
            >
              <span>{statusBanner.text}</span>
              <button
                type="button"
                onClick={() => setStatusBanner(null)}
                aria-label="Dismiss notification"
              >
                <X className="size-4" />
              </button>
            </div>
          )}

          {!dbSeeded && (
            <div className="mb-8 border border-accent bg-background p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <p className="eyebrow text-accent">First-Time Database Setup</p>
                  <h2 className="mt-2 font-display text-3xl">
                    Initialize Administrator & Seed Portfolio Records
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                    Your Firestore database is connected. Click below to register{" "}
                    <strong>{user.email}</strong> as the primary administrator and populate all 16
                    services, 7 documented portfolio projects, 40 extracted site photographs, and 4
                    indicative pricing tiers into persistent storage.
                  </p>
                </div>
                <Button
                  type="button"
                  size="lg"
                  disabled={seeding}
                  onClick={async () => {
                    try {
                      await initializeAndSeedDatabase();
                      notify(
                        "success",
                        "Database initialized and seeded with all Arun Interiors portfolio data.",
                      );
                    } catch (err) {
                      notify(
                        "error",
                        err instanceof Error ? err.message : "Failed to initialize database.",
                      );
                    }
                  }}
                  className="whitespace-nowrap shrink-0"
                >
                  <Database className="size-4" />
                  {seeding ? "Seeding Database…" : "Initialize & Seed Database"}
                </Button>
              </div>
            </div>
          )}

          {activeTab === "dashboard" && (
            <DashboardOverview
              publishedProjectsCount={publishedProjectsCount}
              publishedServicesCount={publishedServicesCount}
              newEnquiriesCount={newEnquiriesCount}
              followUpCount={followUpCount}
              enquiries={enquiries}
              galleryImages={galleryImages}
              dbSeeded={dbSeeded}
              seeding={seeding}
              onSelectTab={setActiveTab}
              onReseed={async () => {
                try {
                  await initializeAndSeedDatabase();
                  notify("success", "Portfolio defaults synchronized with Firestore.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Sync failed.");
                }
              }}
            />
          )}

          {activeTab === "enquiries" && (
            <EnquiriesManager
              enquiries={enquiries}
              onUpdate={async (id, patch) => {
                try {
                  await updateEnquiryRecord(id, patch);
                  notify("success", "Enquiry status and notes updated.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Update failed.");
                }
              }}
              onDelete={async (id) => {
                try {
                  await removeEnquiryRecord(id);
                  notify("success", "Enquiry deleted.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Delete failed.");
                }
              }}
            />
          )}

          {activeTab === "projects" && (
            <ProjectsManager
              projects={projects}
              onSave={async (item, isNew) => {
                try {
                  await saveProject(item, isNew);
                  notify("success", `Project "${item.title}" saved to database.`);
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to save project.");
                }
              }}
              onDelete={async (id) => {
                try {
                  await removeProject(id);
                  notify("success", "Project deleted.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to delete project.");
                }
              }}
            />
          )}

          {activeTab === "gallery" && (
            <GalleryMediaManager
              galleryImages={galleryImages}
              projects={projects}
              onSave={async (item, isNew) => {
                try {
                  await saveGalleryImage(item, isNew);
                  notify("success", `Gallery image "${item.title}" saved.`);
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to save image.");
                }
              }}
              onDelete={async (id) => {
                try {
                  await removeGalleryImage(id);
                  notify("success", "Gallery image removed.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to delete image.");
                }
              }}
            />
          )}

          {activeTab === "services" && (
            <ServicesManager
              services={services}
              onSave={async (item, isNew) => {
                try {
                  await saveService(item, isNew);
                  notify("success", `Service "${item.title}" saved.`);
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to save service.");
                }
              }}
              onDelete={async (id) => {
                try {
                  await removeService(id);
                  notify("success", "Service removed.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to delete service.");
                }
              }}
            />
          )}

          {activeTab === "pricing" && (
            <PricingManager
              packages={pricingPackages}
              siteSettings={siteSettings}
              onToggleVisibility={async (show) => {
                try {
                  await saveSiteSettings({ ...siteSettings, showPricingSection: show });
                  notify(
                    "success",
                    `Indicative pricing section ${show ? "enabled" : "hidden"} on public website.`,
                  );
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to update setting.");
                }
              }}
              onSave={async (item, isNew) => {
                try {
                  await savePricingPackage(item, isNew);
                  notify("success", `Pricing tier "${item.propertyType}" saved.`);
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to save pricing.");
                }
              }}
              onDelete={async (id) => {
                try {
                  await removePricingPackage(id);
                  notify("success", "Pricing tier deleted.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to delete pricing.");
                }
              }}
            />
          )}

          {activeTab === "testimonials" && (
            <TestimonialsManager
              testimonials={testimonials}
              siteSettings={siteSettings}
              onToggleVisibility={async (show) => {
                try {
                  await saveSiteSettings({ ...siteSettings, showTestimonialsSection: show });
                  notify("success", `Public testimonials section ${show ? "enabled" : "hidden"}.`);
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to update setting.");
                }
              }}
              onSave={async (item, isNew) => {
                try {
                  await saveTestimonial(item, isNew);
                  notify("success", `Testimonial from "${item.clientName}" saved.`);
                } catch (err) {
                  notify(
                    "error",
                    err instanceof Error ? err.message : "Failed to save testimonial.",
                  );
                }
              }}
              onDelete={async (id) => {
                try {
                  await removeTestimonial(id);
                  notify("success", "Testimonial deleted.");
                } catch (err) {
                  notify(
                    "error",
                    err instanceof Error ? err.message : "Failed to delete testimonial.",
                  );
                }
              }}
            />
          )}

          {activeTab === "settings" && (
            <SiteSettingsManager
              siteSettings={siteSettings}
              onSave={async (next) => {
                try {
                  await saveSiteSettings(next);
                  notify("success", "Site settings, About content, and contact details saved.");
                } catch (err) {
                  notify("error", err instanceof Error ? err.message : "Failed to save settings.");
                }
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function DashboardOverview({
  publishedProjectsCount,
  publishedServicesCount,
  newEnquiriesCount,
  followUpCount,
  enquiries,
  galleryImages,
  dbSeeded,
  seeding,
  onSelectTab,
  onReseed,
}: {
  publishedProjectsCount: number;
  publishedServicesCount: number;
  newEnquiriesCount: number;
  followUpCount: number;
  enquiries: EnquiryItem[];
  galleryImages: PortfolioPhoto[];
  dbSeeded: boolean;
  seeding: boolean;
  onSelectTab: (tab: AdminTab) => void;
  onReseed: () => Promise<void>;
}) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Operations Summary</p>
          <h1 className="mt-2 font-display text-4xl">Admin Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" disabled={seeding} onClick={onReseed}>
            <Database className="size-3.5" />
            {dbSeeded ? "Restore Portfolio Defaults" : "Initialize Database"}
          </Button>
          <Button type="button" size="sm" onClick={() => onSelectTab("enquiries")}>
            View Enquiries ({enquiries.length})
          </Button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border border-border bg-background p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Published Projects
          </p>
          <p className="mt-4 font-display text-5xl tabular-nums">{publishedProjectsCount}</p>
          <button
            type="button"
            onClick={() => onSelectTab("projects")}
            className="mt-4 text-xs font-semibold text-accent hover:underline"
          >
            Manage projects →
          </button>
        </div>
        <div className="border border-border bg-background p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Published Services
          </p>
          <p className="mt-4 font-display text-5xl tabular-nums">{publishedServicesCount}</p>
          <button
            type="button"
            onClick={() => onSelectTab("services")}
            className="mt-4 text-xs font-semibold text-accent hover:underline"
          >
            Manage 16 services →
          </button>
        </div>
        <div className="border border-border bg-background p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">New Enquiries</p>
          <p className="mt-4 font-display text-5xl tabular-nums">{newEnquiriesCount}</p>
          <button
            type="button"
            onClick={() => onSelectTab("enquiries")}
            className="mt-4 text-xs font-semibold text-accent hover:underline"
          >
            Open pipeline →
          </button>
        </div>
        <div className="border border-border bg-background p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Awaiting Follow-Up
          </p>
          <p className="mt-4 font-display text-5xl tabular-nums">{followUpCount}</p>
          <button
            type="button"
            onClick={() => onSelectTab("enquiries")}
            className="mt-4 text-xs font-semibold text-accent hover:underline"
          >
            Review active leads →
          </button>
        </div>
      </div>

      {/* Recent Enquiries & Gallery Items */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="border border-border bg-background p-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="font-display text-2xl">Recent Enquiry Activity</h2>
            <button
              type="button"
              onClick={() => onSelectTab("enquiries")}
              className="text-xs font-semibold text-accent hover:underline"
            >
              All Enquiries
            </button>
          </div>
          {enquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No customer enquiries recorded yet. Enquiries submitted on the Contact page appear
              here in real time.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {enquiries.slice(0, 5).map((enq) => (
                <div key={enq.id} className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{enq.fullName}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {enq.propertyType} · {enq.projectLocation || "Hyderabad"} · {enq.phone}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-accent whitespace-nowrap shrink-0">
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-border bg-background p-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="font-display text-2xl">Recent Gallery Photography</h2>
            <button
              type="button"
              onClick={() => onSelectTab("gallery")}
              className="text-xs font-semibold text-accent hover:underline"
            >
              Media Library ({galleryImages.length})
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {galleryImages.slice(0, 6).map((img) => (
              <div key={img.id} className="border border-border bg-secondary p-2">
                <img src={img.src} alt={img.altText} className="aspect-[4/3] w-full object-cover" />
                <p className="mt-1.5 truncate text-xs font-medium">{img.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">{img.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EnquiriesManager({
  enquiries,
  onUpdate,
  onDelete,
}: {
  enquiries: EnquiryItem[];
  onUpdate: (
    id: string,
    patch: { status: EnquiryStatus; followUpDate: string; internalNotes: string },
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | EnquiryStatus>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = enquiries.filter((e) => {
    const matchesStatus = statusFilter === "All" || e.status === statusFilter;
    const matchesSearch =
      !search.trim() ||
      `${e.fullName} ${e.phone} ${e.email} ${e.projectLocation} ${e.propertyType} ${e.requiredServices.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const activeEnquiry = enquiries.find((e) => e.id === selectedId) ?? null;

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Lead Pipeline</p>
          <h1 className="mt-2 font-display text-4xl">Customer Enquiries</h1>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col justify-between gap-4 border border-border bg-background p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-1.5">
          {(["All", ...enquiryStatuses] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                statusFilter === st
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground hover:bg-border"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="flex w-full max-w-xs items-center gap-2 border border-border px-3 py-1.5">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, area…"
            className="w-full bg-transparent text-xs outline-hidden"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 border border-dashed border-border bg-background p-12 text-center">
          <p className="font-display text-2xl">No matching enquiries</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Customer enquiries submitted from the Contact page are stored here automatically.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="divide-y divide-border border border-border bg-background">
            {filtered.map((enq) => (
              <div
                key={enq.id}
                className={`p-5 transition-colors ${
                  selectedId === enq.id ? "bg-secondary" : "hover:bg-secondary/50"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(enq.id)}
                      className="text-left font-display text-2xl hover:text-accent"
                    >
                      {enq.fullName}
                    </button>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {enq.propertyType} · {enq.projectLocation || "Hyderabad"} · Budget:{" "}
                      {enq.approxBudget || "Not specified"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Preferred: {enq.preferredContactMethod} · Phone: {enq.phone}
                      {enq.email ? ` · ${enq.email}` : ""}
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {enq.status}
                  </span>
                </div>
                {enq.message && (
                  <p className="mt-3 text-sm leading-6 text-foreground/85">{enq.message}</p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedId(enq.id)}
                  >
                    <Edit3 className="size-3.5" /> Manage Status & Notes
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={`tel:${enq.phone.replace(/\s+/g, "")}`}>
                      <Phone className="size-3.5" /> Call
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a
                      href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Hello ${enq.fullName}, this is Arun Interiors following up on your interior design enquiry.`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="size-3.5" /> WhatsApp
                    </a>
                  </Button>
                  {confirmDeleteId === enq.id ? (
                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={async () => {
                          await onDelete(enq.id);
                          setConfirmDeleteId(null);
                          if (selectedId === enq.id) setSelectedId(null);
                        }}
                      >
                        Confirm Delete
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => setConfirmDeleteId(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setConfirmDeleteId(enq.id)}
                    >
                      <Trash2 className="size-3.5 text-destructive" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Enquiry Detail & Internal Notes Panel */}
          <div className="self-start border border-border bg-background p-6">
            {activeEnquiry ? (
              <EnquiryEditor
                key={activeEnquiry.id}
                enquiry={activeEnquiry}
                onSave={(patch) => onUpdate(activeEnquiry.id, patch)}
              />
            ) : (
              <p className="py-12 text-center text-sm text-muted-foreground">
                Select an enquiry on the left to update pipeline status, record a follow-up date, or
                save private internal notes.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function EnquiryEditor({
  enquiry,
  onSave,
}: {
  enquiry: EnquiryItem;
  onSave: (patch: {
    status: EnquiryStatus;
    followUpDate: string;
    internalNotes: string;
  }) => Promise<void>;
}) {
  const [status, setStatus] = useState<EnquiryStatus>(enquiry.status);
  const [followUpDate, setFollowUpDate] = useState(enquiry.followUpDate);
  const [internalNotes, setInternalNotes] = useState(enquiry.internalNotes);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ status, followUpDate, internalNotes });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <p className="eyebrow">Enquiry Details</p>
        <h2 className="mt-1 font-display text-3xl">{enquiry.fullName}</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {enquiry.phone} {enquiry.email ? `· ${enquiry.email}` : ""}
        </p>
      </div>
      {enquiry.requiredServices.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Requested Services
          </p>
          <p className="mt-1 text-sm">{enquiry.requiredServices.join(" · ")}</p>
        </div>
      )}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider">
          Pipeline Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
            className={`${inputClass} mt-1.5`}
          >
            {enquiryStatuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider">
          Follow-Up Date
          <input
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
            className={`${inputClass} mt-1.5`}
          />
        </label>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider">
          Private Internal Notes (Admin Only)
          <textarea
            value={internalNotes}
            onChange={(e) => setInternalNotes(e.target.value)}
            rows={4}
            placeholder="Record measurement notes, site visit schedule, or quotation details…"
            className={`${inputClass} mt-1.5`}
          />
        </label>
      </div>
      <Button type="submit" disabled={saving} className="w-full">
        <Check className="size-4" />
        {saving ? "Saving…" : "Save Pipeline Update"}
      </Button>
    </form>
  );
}

function ProjectsManager({
  projects,
  onSave,
  onDelete,
}: {
  projects: Project[];
  onSave: (item: Project, isNew?: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<Project | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const startNew = () => {
    const nextNum = String(projects.length + 1).padStart(2, "0");
    setIsNew(true);
    setEditing({
      id: `project-${Date.now()}`,
      slug: `hyderabad-interior-project-${nextNum}`,
      number: nextNum,
      title: "",
      publicName: "",
      privateClientName: "",
      location: "Hyderabad",
      type: "2 BHK flat",
      category: "Modular Kitchens",
      scope: ["Modular kitchen", "Wardrobes", "TV unit"],
      details: ["Executed by Arun Interiors"],
      cost: "₹5,00,000",
      completionYear: "2024",
      image: "project01",
      coverImage: "/portfolio/extracted/photo-01.jpg",
      galleryImages: ["/portfolio/extracted/photo-01.jpg"],
      summary: "",
      featured: false,
      displayOrder: projects.length + 1,
      published: true,
      status: "public",
    });
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Portfolio Records</p>
          <h1 className="mt-2 font-display text-4xl">Manage Projects ({projects.length})</h1>
        </div>
        <Button type="button" onClick={startNew}>
          <Plus className="size-4" /> Add Project
        </Button>
      </div>

      {editing && (
        <ProjectFormModal
          project={editing}
          isNew={isNew}
          onClose={() => setEditing(null)}
          onSave={async (updated) => {
            await onSave(updated, isNew);
            setEditing(null);
          }}
        />
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.id} className="border border-border bg-background p-5">
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <img src={p.coverImage} alt={p.title} className="aspect-[4/3] w-full object-cover" />
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                  <span>
                    Project {p.number} · {p.category}
                  </span>
                  <span>{p.published ? "Published" : "Draft"}</span>
                </div>
                <h2 className="mt-1 truncate font-display text-2xl">{p.title}</h2>
                <p className="text-xs text-muted-foreground">
                  {p.location} · {p.type} · Cost: {p.cost}
                </p>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{p.summary}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(p);
                  }}
                >
                  <Edit3 className="size-3.5" /> Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onSave({ ...p, published: !p.published }, false)}
                >
                  {p.published ? (
                    <>
                      <EyeOff className="size-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="size-3.5" /> Publish
                    </>
                  )}
                </Button>
              </div>
              {confirmDeleteId === p.id ? (
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={async () => {
                      await onDelete(p.id);
                      setConfirmDeleteId(null);
                    }}
                  >
                    Confirm
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmDeleteId(null)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setConfirmDeleteId(p.id)}
                >
                  <Trash2 className="size-3.5 text-destructive" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectFormModal({
  project,
  isNew,
  onClose,
  onSave,
}: {
  project: Project;
  isNew: boolean;
  onClose: () => void;
  onSave: (p: Project) => Promise<void>;
}) {
  const [form, setForm] = useState<Project>(project);
  const [scopeText, setScopeText] = useState(project.scope.join("\n"));
  const [detailsText, setDetailsText] = useState(project.details.join("\n"));
  const [galleryText, setGalleryText] = useState(project.galleryImages.join("\n"));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...form,
        scope: scopeText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        details: detailsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        galleryImages: galleryText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-border bg-background p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-display text-3xl">{isNew ? "Add Project" : "Edit Project"}</h2>
          <button type="button" onClick={onClose}>
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold uppercase">
            Project Title *
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Project Number *
            <input
              required
              value={form.number}
              onChange={(e) => setForm({ ...form, number: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            URL Slug *
            <input
              required
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Category *
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as PortfolioCategory })}
              className={`${inputClass} mt-1`}
            >
              {portfolioCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold uppercase">
            Location *
            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Property Type *
            <input
              required
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Private Client Name (Optional)
            <input
              value={form.privateClientName ?? ""}
              onChange={(e) => setForm({ ...form, privateClientName: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Historical Portfolio Cost
            <input
              value={form.cost}
              onChange={(e) => setForm({ ...form, cost: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Completion Year
            <input
              value={form.completionYear}
              onChange={(e) => setForm({ ...form, completionYear: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Display Order
            <input
              type="number"
              value={form.displayOrder}
              onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
              className={`${inputClass} mt-1`}
            />
          </label>
        </div>
        <label className="mt-4 block text-xs font-semibold uppercase">
          Cover Image Path / URL *
          <input
            required
            value={form.coverImage}
            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            className={`${inputClass} mt-1`}
          />
        </label>
        <label className="mt-4 block text-xs font-semibold uppercase">
          Summary *
          <textarea
            required
            rows={3}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className={`${inputClass} mt-1`}
          />
        </label>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold uppercase">
            Scope Items (One per line)
            <textarea
              rows={4}
              value={scopeText}
              onChange={(e) => setScopeText(e.target.value)}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="block text-xs font-semibold uppercase">
            Execution Details (One per line)
            <textarea
              rows={4}
              value={detailsText}
              onChange={(e) => setDetailsText(e.target.value)}
              className={`${inputClass} mt-1`}
            />
          </label>
        </div>
        <label className="mt-4 block text-xs font-semibold uppercase">
          Gallery Image URLs (One per line)
          <textarea
            rows={3}
            value={galleryText}
            onChange={(e) => setGalleryText(e.target.value)}
            className={`${inputClass} mt-1`}
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            Featured on Homepage
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
            />
            Published Publicly
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-3 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save Project"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function GalleryMediaManager({
  galleryImages,
  projects,
  onSave,
  onDelete,
}: {
  galleryImages: PortfolioPhoto[];
  projects: Project[];
  onSave: (item: PortfolioPhoto, isNew?: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [categoryFilter, setCategoryFilter] = useState<"All" | PortfolioCategory>("All");
  const [editing, setEditing] = useState<PortfolioPhoto | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const filtered = galleryImages.filter(
    (img) => categoryFilter === "All" || img.category === categoryFilter,
  );

  const handleMultiFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]!;
        const dataUrl = await compressImageFileToDataUrl(file);
        const defaultProj = projects[0];
        const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        await onSave(
          {
            id: `media-${Date.now()}-${i}`,
            pageNumber: galleryImages.length + i + 1,
            src: dataUrl,
            title: baseName.charAt(0).toUpperCase() + baseName.slice(1),
            caption: "Uploaded via Arun Interiors Media Library.",
            altText: `${baseName} — Arun Interiors Hyderabad`,
            category: "Modular Kitchens",
            projectSlug: defaultProj?.slug ?? "narsingi-2bhk-modular-interior",
            projectNumber: defaultProj?.number ?? "01",
            projectTitle: defaultProj?.title ?? "Arun Interiors Project",
            location: defaultProj?.location ?? "Hyderabad",
            featured: false,
            displayOrder: galleryImages.length + i + 1,
            published: true,
          },
          true,
        );
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Media Library & Gallery</p>
          <h1 className="mt-2 font-display text-4xl">
            Gallery Photography ({galleryImages.length})
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 bg-foreground px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-foreground/90">
            <ImagePlus className="size-4" />
            {uploading ? "Uploading…" : "Upload Images"}
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading}
              onChange={handleMultiFileUpload}
              className="sr-only"
            />
          </label>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              const defaultProj = projects[0];
              setIsNew(true);
              setEditing({
                id: `photo-${Date.now()}`,
                pageNumber: galleryImages.length + 1,
                src: "/portfolio/extracted/photo-01.jpg",
                title: "",
                caption: "",
                altText: "",
                category: "Modular Kitchens",
                projectSlug: defaultProj?.slug ?? "narsingi-2bhk-modular-interior",
                projectNumber: defaultProj?.number ?? "01",
                projectTitle: defaultProj?.title ?? "Shri Dhanvi Enclave 2BHK Interior",
                location: "Hyderabad",
                featured: false,
                displayOrder: galleryImages.length + 1,
                published: true,
              });
            }}
          >
            <Plus className="size-4" /> Add Gallery Entry
          </Button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-6 flex flex-wrap gap-1.5 border border-border bg-background p-4">
        <button
          type="button"
          onClick={() => setCategoryFilter("All")}
          className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
            categoryFilter === "All"
              ? "bg-foreground text-background"
              : "bg-secondary text-foreground"
          }`}
        >
          All ({galleryImages.length})
        </button>
        {portfolioCategories.map((cat) => {
          const count = galleryImages.filter((g) => g.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 tabular-nums ${
                categoryFilter === cat
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {editing && (
        <GalleryImageModal
          photo={editing}
          projects={projects}
          isNew={isNew}
          onClose={() => setEditing(null)}
          onSave={async (updated) => {
            await onSave(updated, isNew);
            setEditing(null);
          }}
        />
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between border border-border bg-background p-4"
          >
            <div>
              <div className="relative overflow-hidden bg-secondary">
                <img
                  src={item.src}
                  alt={item.altText}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute top-2 left-2 bg-foreground/85 px-2 py-0.5 text-[10px] uppercase tracking-wider text-background">
                  #{item.displayOrder} · {item.published ? "Public" : "Draft"}
                </span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Project {item.projectNumber} · {item.category}
              </p>
              <h3 className="mt-1 font-display text-xl">{item.title}</h3>
              {item.caption && (
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.caption}</p>
              )}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(item);
                  }}
                >
                  <Edit3 className="size-3.5" /> Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onSave({ ...item, published: !item.published }, false)}
                >
                  {item.published ? "Hide" : "Publish"}
                </Button>
              </div>
              {confirmDeleteId === item.id ? (
                <div className="flex gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={async () => {
                      await onDelete(item.id);
                      setConfirmDeleteId(null);
                    }}
                  >
                    Confirm
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmDeleteId(null)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setConfirmDeleteId(item.id)}
                >
                  <Trash2 className="size-3.5 text-destructive" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryImageModal({
  photo,
  projects,
  isNew,
  onClose,
  onSave,
}: {
  photo: PortfolioPhoto;
  projects: Project[];
  isNew: boolean;
  onClose: () => void;
  onSave: (p: PortfolioPhoto) => Promise<void>;
}) {
  const [form, setForm] = useState<PortfolioPhoto>(photo);
  const [saving, setSaving] = useState(false);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageFileToDataUrl(file);
    setForm((prev) => ({ ...prev, src: dataUrl }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setSaving(true);
          try {
            await onSave(form);
          } finally {
            setSaving(false);
          }
        }}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-border bg-background p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-display text-3xl">
            {isNew ? "Add Gallery Photograph" : "Edit Gallery Photograph"}
          </h2>
          <button type="button" onClick={onClose}>
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-4 grid gap-4">
          <div className="grid grid-cols-[120px_1fr] items-center gap-4">
            <img src={form.src} alt={form.altText} className="aspect-[4/3] w-full object-cover" />
            <label className="block text-xs font-semibold uppercase">
              Replace Image File (JPG/PNG)
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="mt-1.5 block w-full text-xs"
              />
            </label>
          </div>
          <label className="text-xs font-semibold uppercase">
            Image Path or URL *
            <input
              required
              value={form.src}
              onChange={(e) => setForm({ ...form, src: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Title *
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Alt Text (Accessibility & SEO) *
            <input
              required
              value={form.altText}
              onChange={(e) => setForm({ ...form, altText: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Caption
            <textarea
              rows={2}
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold uppercase">
              Room / Work Category *
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as PortfolioCategory })
                }
                className={`${inputClass} mt-1`}
              >
                {portfolioCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold uppercase">
              Associated Project
              <select
                value={form.projectSlug}
                onChange={(e) => {
                  const found = projects.find((p) => p.slug === e.target.value);
                  if (found) {
                    setForm({
                      ...form,
                      projectSlug: found.slug,
                      projectNumber: found.number,
                      projectTitle: found.title,
                      location: found.location,
                    });
                  }
                }}
                className={`${inputClass} mt-1`}
              >
                {projects.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.number}. {p.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold uppercase">
              Location
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              Display Order
              <input
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                className={`${inputClass} mt-1`}
              />
            </label>
          </div>
          <div className="flex gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on Homepage
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
              />
              Published
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save Photograph"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function ServicesManager({
  services,
  onSave,
  onDelete,
}: {
  services: ServiceRecord[];
  onSave: (item: ServiceRecord, isNew?: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<ServiceRecord | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Service Offerings</p>
          <h1 className="mt-2 font-display text-4xl">Manage Services ({services.length})</h1>
        </div>
        <Button
          type="button"
          onClick={() => {
            setIsNew(true);
            setEditing({
              id: `service-${Date.now()}`,
              slug: `custom-service-${services.length + 1}`,
              title: "",
              shortDescription: "",
              fullDescription: "",
              mainImage: "/portfolio/extracted/photo-18.jpg",
              galleryImages: ["/portfolio/extracted/photo-18.jpg"],
              displayOrder: services.length + 1,
              ctaText: "Enquire About This Service",
              published: true,
            });
          }}
        >
          <Plus className="size-4" /> Add Service
        </Button>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await onSave(editing, isNew);
              setEditing(null);
            }}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-border bg-background p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-display text-3xl">{isNew ? "Create Service" : "Edit Service"}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4 grid gap-4">
              <label className="text-xs font-semibold uppercase">
                Service Name *
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold uppercase">
                  Slug *
                  <input
                    required
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    className={`${inputClass} mt-1`}
                  />
                </label>
                <label className="text-xs font-semibold uppercase">
                  Display Order *
                  <input
                    type="number"
                    required
                    value={editing.displayOrder}
                    onChange={(e) =>
                      setEditing({ ...editing, displayOrder: Number(e.target.value) })
                    }
                    className={`${inputClass} mt-1`}
                  />
                </label>
              </div>
              <label className="text-xs font-semibold uppercase">
                Main Image Path / URL *
                <input
                  required
                  value={editing.mainImage}
                  onChange={(e) => setEditing({ ...editing, mainImage: e.target.value })}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className="text-xs font-semibold uppercase">
                Short Summary *
                <textarea
                  required
                  rows={2}
                  value={editing.shortDescription}
                  onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className="text-xs font-semibold uppercase">
                Detailed Description *
                <textarea
                  required
                  rows={4}
                  value={editing.fullDescription}
                  onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className="text-xs font-semibold uppercase">
                Enquiry CTA Button Text *
                <input
                  required
                  value={editing.ctaText}
                  onChange={(e) => setEditing({ ...editing, ctaText: e.target.value })}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                Published on Public Services Page
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-3 border-t border-border pt-4">
              <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button type="submit">Save Service</Button>
            </div>
          </form>
        </div>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <div
            key={s.id}
            className="flex flex-col justify-between border border-border bg-background p-5"
          >
            <div className="grid grid-cols-[96px_1fr] gap-4">
              <img src={s.mainImage} alt={s.title} className="aspect-[4/3] w-full object-cover" />
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
                  <span>Order #{String(s.displayOrder).padStart(2, "0")}</span>
                  <span>{s.published ? "Published" : "Draft"}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl">{s.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {s.shortDescription}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(s);
                  }}
                >
                  <Edit3 className="size-3.5" /> Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onSave({ ...s, published: !s.published }, false)}
                >
                  {s.published ? "Unpublish" : "Publish"}
                </Button>
              </div>
              {confirmDeleteId === s.id ? (
                <div className="flex gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={async () => {
                      await onDelete(s.id);
                      setConfirmDeleteId(null);
                    }}
                  >
                    Confirm
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmDeleteId(null)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setConfirmDeleteId(s.id)}
                >
                  <Trash2 className="size-3.5 text-destructive" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingManager({
  packages,
  siteSettings,
  onToggleVisibility,
  onSave,
  onDelete,
}: {
  packages: PricingPackageRecord[];
  siteSettings: SiteSettingsData;
  onToggleVisibility: (show: boolean) => Promise<void>;
  onSave: (item: PricingPackageRecord, isNew?: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<PricingPackageRecord | null>(null);
  const [isNew, setIsNew] = useState(false);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Indicative Starting Budgets</p>
          <h1 className="mt-2 font-display text-4xl">Pricing Packages</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onToggleVisibility(!siteSettings.showPricingSection)}
          >
            {siteSettings.showPricingSection ? (
              <>
                <EyeOff className="size-4" /> Hide Pricing Section on Website
              </>
            ) : (
              <>
                <Eye className="size-4" /> Enable Pricing Section on Website
              </>
            )}
          </Button>
          <Button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({
                id: `pricing-${Date.now()}`,
                propertyType: "",
                startingBudget: "",
                description: "",
                displayOrder: packages.length + 1,
                published: true,
              });
            }}
          >
            <Plus className="size-4" /> Add Pricing Tier
          </Button>
        </div>
      </div>

      {editing && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await onSave(editing, isNew);
            setEditing(null);
          }}
          className="mt-6 border border-accent bg-background p-6"
        >
          <h2 className="font-display text-2xl">
            {isNew ? "Add Indicative Budget Tier" : "Edit Indicative Budget Tier"}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="text-xs font-semibold uppercase">
              Property Type *
              <input
                required
                value={editing.propertyType}
                onChange={(e) => setEditing({ ...editing, propertyType: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              Indicative Starting Budget *
              <input
                required
                value={editing.startingBudget}
                onChange={(e) => setEditing({ ...editing, startingBudget: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              Display Order
              <input
                type="number"
                value={editing.displayOrder}
                onChange={(e) => setEditing({ ...editing, displayOrder: Number(e.target.value) })}
                className={`${inputClass} mt-1`}
              />
            </label>
          </div>
          <label className="mt-4 block text-xs font-semibold uppercase">
            Description
            <input
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <div className="mt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit">Save Tier</Button>
          </div>
        </form>
      )}

      <div className="mt-6 divide-y divide-border border border-border bg-background">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-display text-2xl">{pkg.propertyType}</p>
              <p className="mt-1 text-sm text-muted-foreground">{pkg.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display text-2xl text-accent tabular-nums">
                {pkg.startingBudget}
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setIsNew(false);
                  setEditing(pkg);
                }}
              >
                Edit
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => onDelete(pkg.id)}>
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsManager({
  testimonials,
  siteSettings,
  onToggleVisibility,
  onSave,
  onDelete,
}: {
  testimonials: TestimonialRecord[];
  siteSettings: SiteSettingsData;
  onToggleVisibility: (show: boolean) => Promise<void>;
  onSave: (item: TestimonialRecord, isNew?: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<TestimonialRecord | null>(null);
  const [isNew, setIsNew] = useState(false);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Content Authenticity Policy</p>
          <h1 className="mt-2 font-display text-4xl">Verified Testimonials</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Per studio policy, testimonials remain hidden on the public website until genuine,
            verified customer feedback is added and approved here.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onToggleVisibility(!siteSettings.showTestimonialsSection)}
          >
            {siteSettings.showTestimonialsSection
              ? "Hide Testimonials on Website"
              : "Show Approved Testimonials on Website"}
          </Button>
          <Button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({
                id: `testimonial-${Date.now()}`,
                clientName: "",
                propertyDetails: "",
                quote: "",
                displayOrder: testimonials.length + 1,
                published: true,
              });
            }}
          >
            <Plus className="size-4" /> Add Verified Testimonial
          </Button>
        </div>
      </div>

      {editing && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await onSave(editing, isNew);
            setEditing(null);
          }}
          className="mt-6 border border-accent bg-background p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold uppercase">
              Client Name *
              <input
                required
                value={editing.clientName}
                onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              Property & Location *
              <input
                required
                value={editing.propertyDetails}
                onChange={(e) => setEditing({ ...editing, propertyDetails: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
          </div>
          <label className="mt-4 block text-xs font-semibold uppercase">
            Verified Client Quote *
            <textarea
              required
              rows={3}
              value={editing.quote}
              onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <div className="mt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit">Save Testimonial</Button>
          </div>
        </form>
      )}

      {testimonials.length === 0 ? (
        <div className="mt-6 border border-dashed border-border bg-background p-12 text-center">
          <p className="font-display text-2xl">No verified testimonials published yet</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Add real customer quotes above when approved by the client.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.id} className="border border-border bg-background p-5">
              <p className="text-sm italic leading-7">“{t.quote}”</p>
              <p className="mt-4 font-display text-xl">{t.clientName}</p>
              <p className="text-xs text-muted-foreground">{t.propertyDetails}</p>
              <div className="mt-4 flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(t);
                  }}
                >
                  Edit
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => onDelete(t.id)}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SiteSettingsManager({
  siteSettings,
  onSave,
}: {
  siteSettings: SiteSettingsData;
  onSave: (next: SiteSettingsData) => Promise<void>;
}) {
  const [form, setForm] = useState<SiteSettingsData>(siteSettings);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Global Configuration</p>
          <h1 className="mt-2 font-display text-4xl">Site Settings, About & Contact</h1>
        </div>
        <Button type="submit" disabled={saving} size="lg">
          <Check className="size-4" />
          {saving ? "Saving Changes…" : "Save All Settings"}
        </Button>
      </div>

      {/* Business Identity & Contact */}
      <div className="border border-border bg-background p-6">
        <h2 className="font-display text-2xl">Business Information & Contact</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold uppercase">
            Business Name *
            <input
              required
              value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Tagline *
            <input
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Years of Experience *
            <input
              type="number"
              required
              value={form.experienceYears}
              onChange={(e) => setForm({ ...form, experienceYears: Number(e.target.value) })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Official Email *
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Primary Phone *
            <input
              required
              value={form.phonePrimary}
              onChange={(e) => setForm({ ...form, phonePrimary: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Secondary Phone
            <input
              value={form.phoneSecondary}
              onChange={(e) => setForm({ ...form, phoneSecondary: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            WhatsApp Number (Digits with country code) *
            <input
              required
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Official Website
            <input
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase sm:col-span-2">
            Studio Address *
            <input
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Instagram URL
            <input
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Facebook URL
            <input
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
        </div>
      </div>

      {/* Homepage & About Content */}
      <div className="border border-border bg-background p-6">
        <h2 className="font-display text-2xl">Homepage Hero & About Page Narrative</h2>
        <div className="mt-4 grid gap-4">
          <label className="text-xs font-semibold uppercase">
            Homepage Hero Headline *
            <input
              required
              value={form.heroTitle}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Homepage Hero Supporting Text *
            <textarea
              required
              rows={2}
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            Homepage Hero Image Path/URL *
            <input
              required
              value={form.heroImage}
              onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className="text-xs font-semibold uppercase">
            About Page Company Story *
            <textarea
              required
              rows={4}
              value={form.aboutStory}
              onChange={(e) => setForm({ ...form, aboutStory: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold uppercase">
              Chairperson Name
              <input
                value={form.chairpersonName}
                onChange={(e) => setForm({ ...form, chairpersonName: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              Chairperson Bio
              <textarea
                rows={2}
                value={form.chairpersonBio}
                onChange={(e) => setForm({ ...form, chairpersonBio: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              CEO Name
              <input
                value={form.ceoName}
                onChange={(e) => setForm({ ...form, ceoName: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold uppercase">
              CEO Bio
              <textarea
                rows={2}
                value={form.ceoBio}
                onChange={(e) => setForm({ ...form, ceoBio: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Public Display & Privacy Toggles */}
      <div className="border border-border bg-background p-6">
        <h2 className="font-display text-2xl">Public Display & Privacy Controls</h2>
        <div className="mt-4 grid gap-3 text-sm">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.showPricingSection}
              onChange={(e) => setForm({ ...form, showPricingSection: e.target.checked })}
            />
            Display Indicative Starting Budget table on Services & Home pages
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.showProjectCosts}
              onChange={(e) => setForm({ ...form, showProjectCosts: e.target.checked })}
            />
            Display historical portfolio project costs publicly on project cards
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.showClientNames}
              onChange={(e) => setForm({ ...form, showClientNames: e.target.checked })}
            />
            Display portfolio customer names publicly (kept private by default)
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.showTestimonialsSection}
              onChange={(e) => setForm({ ...form, showTestimonialsSection: e.target.checked })}
            />
            Display Verified Testimonials section on the public website
          </label>
        </div>
      </div>
    </form>
  );
}

export { AdminPortal as AdminDashboard };
