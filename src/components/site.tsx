import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Facebook,
  Hammer,
  Instagram,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import arunLogo from "@/assets/arun/arun-interiors-logo.svg";
import { useCMS } from "@/lib/cms-store";
import {
  blogPosts,
  buildWhatsAppUrl,
  factoryModularAdvantages,
  faqs,
  keySellingPoints,
  philosophy,
  portfolioCategories,
  type PortfolioCategory,
  type PortfolioPhoto,
  type Project,
  type ServiceRecord,
} from "@/lib/site-data";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/budget-estimator", label: "Pricing & Scope" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function PortfolioLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: {
  photos: PortfolioPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null || photos.length === 0) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onSelectIndex(((activeIndex ?? 0) + 1) % photos.length);
      } else if (event.key === "ArrowLeft") {
        onSelectIndex(((activeIndex ?? 0) - 1 + photos.length) % photos.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length, onClose, onSelectIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;

  const current = photos[activeIndex];
  const total = photos.length;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#332A24]/95 text-[#F7F3ED] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <div className="flex items-center justify-between border-b border-[#B79A7A]/30 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <span className="font-mono font-semibold text-[#B79A7A]">
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="text-[#E6D9C8]/50">·</span>
          <span className="font-medium text-[#F7F3ED]">{current.category}</span>
          <span className="hidden text-[#E6D9C8]/50 sm:inline">·</span>
          <span className="hidden text-[#E6D9C8] sm:inline">
            Project #{current.projectNumber} ({current.location})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#B79A7A]/40 bg-[#332A24] px-3 py-1.5 text-xs font-medium text-[#F7F3ED] transition-colors hover:border-[#B79A7A] hover:bg-[#B79A7A] hover:text-[#332A24]"
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
          >
            {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
            <span className="hidden sm:inline">{zoomed ? "Reset Zoom" : "Zoom 1.75x"}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#B79A7A]/40 bg-[#332A24] px-3 py-1.5 text-xs font-medium text-[#F7F3ED] transition-colors hover:border-[#B79A7A] hover:bg-[#B79A7A] hover:text-[#332A24]"
            aria-label="Close lightbox"
          >
            <X className="size-4" />
            <span>Close</span>
          </button>
        </div>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
        onClick={onClose}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectIndex((activeIndex - 1 + total) % total);
            }}
            className="absolute left-3 z-10 inline-flex size-11 items-center justify-center rounded-full border border-[#B79A7A]/40 bg-[#332A24] text-[#F7F3ED] transition-colors hover:bg-[#B79A7A] hover:text-[#332A24] sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5" />
          </button>
        )}

        <div
          className="relative flex max-h-full max-w-full items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={current.src}
            alt={current.altText || current.title}
            onClick={() => setZoomed((z) => !z)}
            className={`max-h-[76vh] w-auto max-w-[90vw] rounded-md border border-[#D9CDBE]/30 object-contain shadow-2xl transition-transform duration-300 ${
              zoomed ? "scale-150 cursor-zoom-out sm:scale-175" : "cursor-zoom-in"
            }`}
          />
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectIndex((activeIndex + 1) % total);
            }}
            className="absolute right-3 z-10 inline-flex size-11 items-center justify-center rounded-full border border-[#B79A7A]/40 bg-[#332A24] text-[#F7F3ED] transition-colors hover:bg-[#B79A7A] hover:text-[#332A24] sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="size-5" />
          </button>
        )}
      </div>

      <div className="flex flex-col justify-between gap-3 border-t border-[#B79A7A]/30 bg-[#332A24] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-semibold text-[#FFFFFF]">{current.title}</p>
          <p className="mt-0.5 text-xs text-[#E6D9C8]">
            Project #{current.projectNumber} · {current.projectTitle} · {current.location} ·
            Portfolio Page {current.pageNumber}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/projects/$slug"
            params={{ slug: current.projectSlug }}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#B79A7A] px-3.5 py-2 text-xs font-semibold text-[#332A24] transition-colors hover:bg-[#F7F3ED]"
          >
            View Project #{current.projectNumber}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { siteSettings } = useCMS();

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9CDBE] bg-[#F7F3ED]/95 backdrop-blur">
      <div className="mx-auto flex h-[100px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={arunLogo}
            alt={siteSettings.brand}
            className="h-[100px] w-[100px] rounded-md object-contain"
          />
          <div>
            <span className="block font-display text-2xl leading-none font-semibold tracking-wide text-[#332A24]">
              {siteSettings.brand}
            </span>
            <span className="mt-1 block text-xs text-[#62564C]">
              Interior Designing & Execution · Hyderabad
            </span>
          </div>
        </Link>

        <nav className="m-2 hidden items-center gap-6 border-dotted border-[#D9CDBE] p-2 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-[#332A24] transition-colors hover:text-[#62564C] [&.active]:border-b-2 [&.active]:border-[#B79A7A] [&.active]:pb-0.5 [&.active]:font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <a
            href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#E6D9C8]"
          >
            <Phone className="size-3.5 text-[#B79A7A]" />
            {siteSettings.phonePrimary}
          </a>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-4 py-2 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
          >
            Book Consultation
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border border-[#D9CDBE] bg-[#FFFFFF] p-2 text-[#332A24] lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#D9CDBE] bg-[#F7F3ED] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#332A24]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t border-[#D9CDBE] pt-3">
              <a
                href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#332A24]"
              >
                <Phone className="size-3.5 text-[#B79A7A]" />
                {siteSettings.phonePrimary}
              </a>
              <Link
                to="/book-consultation"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-md bg-[#B79A7A] px-3.5 py-2 text-xs font-semibold text-[#332A24]"
              >
                Book Consultation
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { siteSettings, services } = useCMS();
  const publishedServices = services.filter((s) => s.published);

  return (
    <footer className="border-t border-[#D9CDBE] bg-[#332A24] text-[#F7F3ED]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <img
              src={arunLogo}
              alt={siteSettings.brand}
              className="size-12 rounded-md object-contain"
            />
            <div>
              <p className="font-display text-2xl font-semibold text-[#F7F3ED]">
                {siteSettings.brand}
              </p>
              <p className="text-xs text-[#E6D9C8]">{siteSettings.tagline}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#E6D9C8]">
            {siteSettings.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={siteSettings.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#B79A7A]/50 bg-[#332A24] px-3 py-2 text-xs font-semibold text-[#F7F3ED] transition-colors hover:border-[#B79A7A] hover:bg-[#B79A7A] hover:text-[#332A24]"
            >
              <Instagram className="size-3.5 text-[#B79A7A]" />
              Instagram
            </a>
            <a
              href={siteSettings.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#B79A7A]/50 bg-[#332A24] px-3 py-2 text-xs font-semibold text-[#F7F3ED] transition-colors hover:border-[#B79A7A] hover:bg-[#B79A7A] hover:text-[#332A24]"
            >
              <Facebook className="size-3.5 text-[#B79A7A]" />
              Facebook
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-widest text-[#B79A7A] uppercase">
            Quick Navigation
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/testimonials" className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]">
              Testimonials
            </Link>
            <Link to="/blog" className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]">
              Guides & Blog
            </Link>
            <Link to="/privacy" className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]">
              Privacy
            </Link>
            <Link to="/terms" className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]">
              Terms
            </Link>
            <Link to="/admin" className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]">
              Studio Admin
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="text-xs font-semibold tracking-widest text-[#B79A7A] uppercase">
            Core Services
          </p>
          <div className="mt-3 flex flex-col gap-2 text-xs">
            {publishedServices.slice(0, 7).map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-widest text-[#B79A7A] uppercase">
            Manikonda, Hyderabad Office
          </p>
          <div className="mt-3 space-y-2 text-sm text-[#E6D9C8]">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#B79A7A]" />
              <span>{siteSettings.address}</span>
            </p>
            <p>
              <a
                href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 font-medium text-[#F7F3ED] transition-colors hover:text-[#B79A7A]"
              >
                <Phone className="size-4 shrink-0 text-[#B79A7A]" />
                {siteSettings.phonePrimary}
              </a>
            </p>
            <p>
              <a
                href={`tel:${siteSettings.phoneSecondary.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 font-medium text-[#F7F3ED] transition-colors hover:text-[#B79A7A]"
              >
                <Phone className="size-4 shrink-0 text-[#B79A7A]" />
                {siteSettings.phoneSecondary}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${siteSettings.email}`}
                className="flex items-center gap-2 text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]"
              >
                <Mail className="size-4 shrink-0 text-[#B79A7A]" />
                {siteSettings.email}
              </a>
            </p>
            <p>
              <a
                href={siteSettings.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#E6D9C8] transition-colors hover:text-[#FFFFFF]"
              >
                {siteSettings.website.replace("https://", "")}
                <ExternalLink className="size-3 text-[#B79A7A]" />
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-[#B79A7A]/25 px-4 py-4 text-center text-xs text-[#E6D9C8]">
        © {new Date().getFullYear()} {siteSettings.brand}. Residential & Commercial Interior
        Designing and Execution in Hyderabad.
      </div>
    </footer>
  );
}

export function MobileActions() {
  const { siteSettings } = useCMS();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex border-t border-[#D9CDBE] bg-[#F7F3ED]/95 p-2 backdrop-blur sm:hidden">
      <a
        href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] py-2.5 text-xs font-semibold text-[#332A24]"
      >
        <Phone className="size-3.5 text-[#B79A7A]" />
        Call Now
      </a>
      <a
        href={buildWhatsAppUrl(
          "Hello Arun Interiors, I would like to discuss an interior project in Hyderabad.",
          siteSettings.whatsappNumber,
        )}
        target="_blank"
        rel="noreferrer"
        className="ml-2 flex flex-1 items-center justify-center gap-2 rounded-md bg-[#B79A7A] py-2.5 text-xs font-semibold text-[#332A24]"
      >
        <MessageSquare className="size-3.5" />
        WhatsApp
      </a>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="border-b border-[#D9CDBE] bg-[#E6D9C8]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
            <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-balance text-[#332A24] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#62564C]">
            {description}
          </p>
        </div>
        {image && (
          <div className="lg:col-span-5">
            <img
              src={image}
              alt={title}
              className="aspect-[4/3] w-full rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] object-cover p-1.5 shadow-xs"
            />
          </div>
        )}
      </div>
    </section>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
        <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-balance text-[#332A24] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#62564C]">{description}</p>
      )}
    </div>
  );
}

function GalleryPreview({ photos }: { photos: PortfolioPhoto[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const featured = photos.filter((p) => p.featured);
  const displayPhotos = (featured.length >= 6 ? featured : photos).slice(0, 8);

  return (
    <section className="border-t border-[#D9CDBE] bg-[#E6D9C8] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Portfolio Photography"
            title={`${photos.length} Executed Interior & Commercial Photographs`}
            description="Every photograph is extracted directly from documented Arun Interiors residential and commercial projects across Hyderabad. Click any photograph to inspect in full screen."
          />
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#332A24] transition-colors hover:bg-[#B79A7A]"
          >
            Browse All {photos.length} Photos <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayPhotos.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              onClick={() => setLightboxIndex(index)}
              className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] text-left transition-all hover:border-[#B79A7A]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F3ED]">
                <img
                  src={photo.src}
                  alt={photo.altText || photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-2.5 bottom-2.5 rounded border border-[#B79A7A]/50 bg-[#332A24]/90 px-2 py-1 text-[11px] font-medium text-[#F7F3ED] opacity-0 transition-opacity group-hover:opacity-100">
                  Full Screen
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#62564C]">
                  Project #{photo.projectNumber} · {photo.category} · {photo.location}
                </p>
                <p className="mt-1 line-clamp-1 text-sm font-medium text-[#332A24]">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <PortfolioLightbox
        photos={displayPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}

export function LeadEnquirySection({ compact = false }: { compact?: boolean }) {
  const { siteSettings, services, submitPublicEnquiry } = useCMS();
  const publishedServices = services.filter((s) => s.published);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("Hyderabad");
  const [propertyType, setPropertyType] = useState("2 BHK Flat");
  const [serviceRequired, setServiceRequired] = useState("Complete Home Interiors");
  const [budgetRange, setBudgetRange] = useState("₹7–7.5 lakh (2 BHK Flat Range)");
  const [preferredContactMethod, setPreferredContactMethod] = useState<
    "Phone Call" | "WhatsApp" | "Email"
  >("WhatsApp");
  const [projectMessage, setProjectMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const whatsappText = `Hello Arun Interiors,\n\nNew Project Enquiry:\n- Name: ${fullName || "Client"}\n- Phone: ${phone}\n- Location: ${location}\n- Property Type: ${propertyType}\n- Service Required: ${serviceRequired}\n- Budget Range: ${budgetRange}\n- Preferred Contact: ${preferredContactMethod}\n- Details: ${projectMessage || "Please contact me for a site discussion."}`;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Please enter your full name and phone number.");
      return;
    }
    if (!consentAccepted) {
      setErrorMsg("Please accept consent so our studio team can contact you.");
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await submitPublicEnquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        projectLocation: location.trim() || "Hyderabad",
        propertyType,
        requiredServices: [serviceRequired],
        approxBudget: budgetRange,
        preferredContactMethod,
        message:
          projectMessage.trim() ||
          `Enquiry for ${serviceRequired} (${propertyType}) in ${location}.`,
        consentAccepted: true,
      });
      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Unable to save online right now. Please click the WhatsApp or Call button to connect directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 sm:p-8">
      <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
        <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
        Direct Studio Enquiry
      </p>
      <h3 className="mt-2 font-display text-3xl font-semibold text-[#332A24]">
        {compact ? "Request a Free Consultation & Estimate" : "Send Your Project Enquiry"}
      </h3>
      <p className="mt-1 text-sm text-[#62564C]">
        Submit your details below to save your enquiry with our Manikonda, Hyderabad studio, or send
        it directly via WhatsApp.
      </p>

      {submitted ? (
        <div className="mt-6 rounded-lg border border-[#B79A7A] bg-[#F7F3ED] p-6">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="size-6 text-[#B79A7A]" />
            <h4 className="font-display text-2xl font-semibold text-[#332A24]">
              Thank You! Enquiry Recorded
            </h4>
          </div>
          <p className="mt-2 text-sm text-[#62564C]">
            We have saved your project details for{" "}
            <strong className="text-[#332A24]">{location}</strong>. Our team will contact{" "}
            <strong className="text-[#332A24]">{fullName}</strong> on{" "}
            <strong className="text-[#332A24]">{phone}</strong> shortly.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(whatsappText, siteSettings.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-4 py-2.5 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
            >
              Also Send on WhatsApp
              <ArrowRight className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setProjectMessage("");
              }}
              className="rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#332A24] hover:border-[#B79A7A]"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {errorMsg && (
            <div className="rounded-md border border-[#332A24] bg-[#E6D9C8] p-3 text-xs font-medium text-[#332A24]">
              {errorMsg}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[#332A24]">
              Full Name *
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              />
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Phone / WhatsApp Number *
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              />
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Email Address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              />
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Location / Area in Hyderabad *
              <input
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Narsingi, Manikonda, Begumbazar, Balapur"
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              />
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Property Type *
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              >
                <option>2 BHK Flat</option>
                <option>3 BHK Flat</option>
                <option>Independent 3 BHK Home</option>
                <option>Villa</option>
                <option>Commercial Showroom / Retail Shop</option>
                <option>Renovation / Single Room</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Service Required *
              <select
                value={serviceRequired}
                onChange={(e) => setServiceRequired(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              >
                {publishedServices.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Approximate Budget Range
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              >
                <option>₹7–7.5 lakh (2 BHK Flat Range)</option>
                <option>₹9–10 lakh (3 BHK Flat Range)</option>
                <option>₹10–12 lakh (Independent 3 BHK Range)</option>
                <option>₹18–50 lakh (Villa Range)</option>
                <option>Need Quote After Site Visit</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-[#332A24]">
              Preferred Contact Method
              <select
                value={preferredContactMethod}
                onChange={(e) =>
                  setPreferredContactMethod(e.target.value as "Phone Call" | "WhatsApp" | "Email")
                }
                className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2.5 text-sm font-normal text-[#332A24]"
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="Phone Call">Phone Call</option>
                <option value="Email">Email</option>
              </select>
            </label>
          </div>

          <label className="block text-xs font-semibold text-[#332A24]">
            Project Message / Scope Notes
            <textarea
              rows={3}
              value={projectMessage}
              onChange={(e) => setProjectMessage(e.target.value)}
              placeholder="Tell us about your rooms, kitchen layout, wardrobes, ceiling or timeline..."
              className="mt-1 w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2 text-sm font-normal text-[#332A24]"
            />
          </label>

          <label className="flex items-start gap-2.5 text-xs text-[#62564C]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 accent-[#332A24]"
            />
            <span>
              I agree to be contacted by Arun Interiors via phone, WhatsApp, or email regarding my
              interior project enquiry.
            </span>
          </label>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-5 py-3 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF] disabled:opacity-50"
            >
              {submitting ? "Submitting Enquiry..." : "Submit Project Enquiry"}
              <ArrowRight className="size-4" />
            </button>
            <a
              href={buildWhatsAppUrl(whatsappText, siteSettings.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#F7F3ED]"
            >
              <MessageSquare className="size-4 text-[#B79A7A]" />
              WhatsApp Directly
            </a>
          </div>
        </form>
      )}
    </div>
  );
}

export function HomePage() {
  const { siteSettings, services, projects, galleryImages, pricingPackages, testimonials } =
    useCMS();

  const publishedServices = services.filter((s) => s.published);
  const publishedProjects = projects.filter((p) => p.published);
  const publishedPhotos = galleryImages.filter((g) => g.published);
  const publishedPackages = pricingPackages.filter((p) => p.published);
  const publishedTestimonials = testimonials.filter((t) => t.published);

  return (
    <main className="bg-[#F7F3ED]">
      <section className="relative overflow-hidden border-b border-[#D9CDBE] bg-[#E6D9C8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-22">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold tracking-wider text-[#332A24] uppercase">
              <Sparkles className="size-3.5 text-[#B79A7A]" />
              {siteSettings.experienceYears} Years Interior Execution Experience · Hyderabad
            </div>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold text-balance text-[#332A24] sm:text-6xl">
              {siteSettings.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#62564C]">
              {siteSettings.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book-consultation"
                className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-6 py-3.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
              >
                Book Free Consultation
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Arun Interiors, I would like a consultation and estimate for my interior project in Hyderabad.",
                  siteSettings.whatsappNumber,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-5 py-3.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#F7F3ED]"
              >
                <MessageSquare className="size-4 text-[#B79A7A]" />
                Chat on WhatsApp
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-5 py-3.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#F7F3ED]"
              >
                Explore {publishedProjects.length} Projects
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#D9CDBE] pt-6">
              <div>
                <p className="font-display text-3xl font-semibold text-[#332A24]">
                  {siteSettings.experienceYears} Years
                </p>
                <p className="mt-0.5 text-xs text-[#62564C]">
                  Residential & Commercial Execution
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#332A24]">
                  {publishedProjects.length} Projects
                </p>
                <p className="mt-0.5 text-xs text-[#62564C]">Documented Across Hyderabad</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#332A24]">
                  {publishedServices.length} Services
                </p>
                <p className="mt-0.5 text-xs text-[#62564C]">
                  Factory Modular & Turnkey Works
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <Link
              to="/projects/$slug"
              params={{ slug: "balapur-independent-house-acrylic-interior" }}
              className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-colors hover:border-[#B79A7A] sm:col-span-2"
            >
              <img
                src={siteSettings.heroImage || "/portfolio/extracted/photo-18.jpg"}
                alt="High-gloss white acrylic island kitchen by Arun Interiors"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="text-xs font-semibold text-[#332A24]">Project #04 · Balapur</p>
                  <p className="text-sm font-medium text-[#62564C]">
                    High-Gloss White Acrylic Island Kitchen & Full Home Interior
                  </p>
                </div>
                <ArrowRight className="size-4 text-[#332A24] group-hover:text-[#B79A7A]" />
              </div>
            </Link>
            <Link
              to="/projects/$slug"
              params={{ slug: "begumbazar-2bhk-full-interior" }}
              className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-colors hover:border-[#B79A7A]"
            >
              <img
                src="/portfolio/extracted/photo-09.jpg"
                alt="Project 03 Vardaman Nivas 2BHK in Begumbazar, Hyderabad"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-3.5">
                <p className="text-xs font-semibold text-[#332A24]">Project #03 · Begumbazar</p>
                <p className="text-xs text-[#62564C]">Vardaman Nivas 2BHK Full Interior</p>
              </div>
            </Link>
            <Link
              to="/projects/$slug"
              params={{ slug: "raj-guru-gold-jewellery-shop" }}
              className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-colors hover:border-[#B79A7A]"
            >
              <img
                src="/portfolio/extracted/photo-38.jpg"
                alt="Project 07 Raj Guru Gold Jewellery Showroom in Begumbazar"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-3.5">
                <p className="text-xs font-semibold text-[#332A24]">Project #07 · Begumbazar</p>
                <p className="text-xs text-[#62564C]">Raj Guru Gold Jewellery Showroom</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* About Studio & Leadership Highlight */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
              <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
              About {siteSettings.brand}
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-balance text-[#332A24] sm:text-4xl">
              Luxury & Space-Saving Interiors Designed for Indian Homes and Businesses
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#62564C]">
              {siteSettings.aboutStory}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {philosophy.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#332A24]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-5 py-2.5 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
              >
                Meet Our Leadership
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
              >
                Inspect {publishedPhotos.length} Site Photos
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                {siteSettings.chairpersonRole}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#332A24]">
                {siteSettings.chairpersonName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#62564C]">
                {siteSettings.chairpersonBio}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                {siteSettings.ceoRole}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#332A24]">
                {siteSettings.ceoName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#62564C]">
                {siteSettings.ceoBio}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-5">
              <Layers className="size-5 text-[#B79A7A]" />
              <h3 className="mt-2 font-display text-xl font-semibold text-[#332A24]">
                Factory-Made Modular Precision
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#62564C]">
                Software-prepared 3D designs and machine-finished modular cabinets with sealed edges
                and minimal site dust.
              </p>
            </div>
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-5">
              <ShieldCheck className="size-5 text-[#B79A7A]" />
              <h3 className="mt-2 font-display text-xl font-semibold text-[#332A24]">
                Deep Cleaning & Chemical Wash
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#62564C]">
                Every completed site undergoes post-execution cleaning and chemical wash before
                handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section (All 16 Core Services) */}
      <section className="border-t border-[#D9CDBE] bg-[#E6D9C8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Interior Services"
              title={`Comprehensive Interior Designing & Execution (${publishedServices.length} Services)`}
              description="Explore our full range of residential, modular woodwork, false ceiling, renovation, and commercial interior services in Hyderabad."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#332A24] transition-colors hover:bg-[#B79A7A]"
            >
              View All Services <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {publishedServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio Projects */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Documented Portfolio"
              title="Executed Projects Across Hyderabad"
              description="Inspect our 7 documented residential and commercial projects across Narsingi, Begumbazar, Balapur, and Maruthi Nagar."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#332A24] transition-colors hover:bg-[#B79A7A]"
            >
              View All {publishedProjects.length} Projects <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview with Lightbox */}
      <GalleryPreview photos={publishedPhotos} />

      {/* Why Choose Us & Factory-Made Modular Advantages */}
      <section className="border-t border-[#D9CDBE] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <SectionTitle
              eyebrow="Why Choose Arun Interiors"
              title="Built Around Practical Function, Factory Precision & Clean Handover"
              description="We combine modern interior design with Indian traditional warmth, transparent material planning, and reliable execution."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {keySellingPoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B79A7A]"
                >
                  <CheckCircle2 className="size-5 text-[#B79A7A]" />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#332A24]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#62564C]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-[#D9CDBE] pt-16">
            <SectionTitle
              eyebrow="Factory-Made Modular Advantage"
              title="How Our Software-Planned Modular Production Works"
              description="Why homeowners choose factory-made modular cabinets over traditional manual on-site carpentry."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {factoryModularAdvantages.map((item) => (
                <div key={item.step} className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
                  <span className="inline-block rounded-xs bg-[#E6D9C8] px-2 py-0.5 font-mono text-xs font-bold tracking-widest text-[#332A24] uppercase">
                    Step {item.step} · {item.stage}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#332A24]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#62564C]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional Pricing Packages Section (Controlled by Admin toggle) */}
      {siteSettings.showPricingSection && publishedPackages.length > 0 && (
        <section className="border-t border-[#D9CDBE] bg-[#E6D9C8] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Indicative Starting Budgets"
              title="Starting Budget Ranges for Hyderabad Homes"
              description="Indicative starting budgets from the Arun Interiors portfolio. Final pricing depends on exact measurements, materials, scope, and site conditions."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {publishedPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                      Indicative Starting Range
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#332A24]">
                      {pkg.propertyType}
                    </h3>
                    <p className="mt-2 text-xl font-bold text-[#332A24]">{pkg.startingBudget}</p>
                    <p className="mt-3 text-xs leading-relaxed text-[#62564C]">
                      {pkg.description}
                    </p>
                  </div>
                  <Link
                    to="/book-consultation"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-4 py-2.5 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
                  >
                    Request Detailed Quote
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Testimonials Section (Controlled by Admin toggle + published testimonials) */}
      {siteSettings.showTestimonialsSection && publishedTestimonials.length > 0 && (
        <section className="border-t border-[#D9CDBE] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Client Feedback"
              title="Verified Client Testimonials"
              description="Feedback from homeowners and business owners across Hyderabad."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedTestimonials.map((t) => (
                <div key={t.id} className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
                  <p className="text-sm leading-relaxed text-[#332A24]">“{t.quote}”</p>
                  <div className="mt-4 border-t border-[#D9CDBE] pt-3">
                    <p className="text-sm font-semibold text-[#332A24]">{t.clientName}</p>
                    <p className="text-xs text-[#62564C]">{t.propertyDetails}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lead Capture & Contact Section */}
      <section className="border-t border-[#D9CDBE] bg-[#E6D9C8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
                <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
                Start Your Project
              </p>
              <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-balance text-[#332A24] sm:text-4xl">
                Planning a 2 BHK, 3 BHK, Villa or Commercial Interior in Hyderabad?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#62564C]">
                Visit us at {siteSettings.address} or share your requirements online. Our team will
                arrange a site discussion and prepare a customized layout and estimate.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-4 py-3.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
                >
                  <span>Call Primary: {siteSettings.phonePrimary}</span>
                  <Phone className="size-4 text-[#B79A7A]" />
                </a>
                <a
                  href={`tel:${siteSettings.phoneSecondary.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-4 py-3.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
                >
                  <span>Call Secondary: {siteSettings.phoneSecondary}</span>
                  <Phone className="size-4 text-[#B79A7A]" />
                </a>
                <div className="rounded-md border border-[#D9CDBE] bg-[#FFFFFF] p-4 text-xs text-[#62564C]">
                  <p className="font-semibold text-[#332A24]">Studio Address:</p>
                  <p className="mt-1">{siteSettings.address}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadEnquirySection compact />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ServiceCard({ service }: { service: ServiceRecord }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-all hover:border-[#B79A7A]"
    >
      <div>
        <div className="aspect-[16/10] overflow-hidden bg-[#F7F3ED]">
          <img
            src={service.mainImage}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-5">
          <h3 className="font-display text-2xl font-semibold text-[#332A24]">{service.title}</h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#62564C]">
            {service.shortDescription}
          </p>
        </div>
      </div>
      <div className="border-t border-[#D9CDBE] px-5 py-3 text-xs font-semibold text-[#332A24] transition-colors group-hover:bg-[#F7F3ED]">
        {service.ctaText || "Explore Service"} →
      </div>
    </Link>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { siteSettings, galleryImages } = useCMS();
  const photoCount =
    galleryImages.filter((p) => p.published && p.projectSlug === project.slug).length ||
    project.galleryImages.length;

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group flex flex-col overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-all hover:border-[#B79A7A]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F3ED]">
        <img
          src={project.coverImage}
          alt={`${project.title} in ${project.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {photoCount > 0 && (
          <span className="absolute right-3 bottom-3 rounded border border-[#B79A7A]/50 bg-[#332A24]/90 px-2.5 py-1 text-xs font-medium text-[#F7F3ED]">
            {photoCount} Photos
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#62564C]">
            <span className="font-semibold text-[#332A24]">Project #{project.number}</span>
            <span>{project.type}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#332A24]">
            {project.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#62564C]">
            <MapPin className="size-3.5 text-[#B79A7A]" />
            {project.location}
          </p>
          {siteSettings.showClientNames && project.privateClientName && (
            <p className="mt-1 text-xs text-[#62564C]">
              Client: <strong className="text-[#332A24]">{project.privateClientName}</strong>
            </p>
          )}
          {siteSettings.showProjectCosts && project.cost && (
            <p className="mt-1 text-xs font-semibold text-[#332A24]">
              Historical Cost: {project.cost}
            </p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-[#62564C]">{project.summary}</p>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#332A24]">
          Inspect Project & Gallery <ArrowRight className="size-3.5 text-[#B79A7A]" />
        </span>
      </div>
    </Link>
  );
}

export function AboutPage() {
  const { siteSettings, projects, galleryImages } = useCMS();
  const publishedProjects = projects.filter((p) => p.published);
  const publishedPhotos = galleryImages.filter((g) => g.published);

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow={`About ${siteSettings.brand}`}
        title={siteSettings.tagline}
        description={siteSettings.description}
        image="/portfolio/extracted/photo-18.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-[#62564C] lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#332A24]">
              {siteSettings.experienceYears} Years of Residential & Commercial Interior Execution
            </h2>
            <p>{siteSettings.aboutStory}</p>

            <div className="mt-8 grid gap-4 pt-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-5">
                <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                  {siteSettings.chairpersonRole}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#332A24]">
                  {siteSettings.chairpersonName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#62564C]">
                  {siteSettings.chairpersonBio}
                </p>
              </div>
              <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-5">
                <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                  {siteSettings.ceoRole}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#332A24]">
                  {siteSettings.ceoName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#62564C]">
                  {siteSettings.ceoBio}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 pt-4 sm:grid-cols-2">
              {keySellingPoints.slice(0, 4).map((pt) => (
                <div key={pt.title} className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-4">
                  <p className="font-semibold text-[#332A24]">{pt.title}</p>
                  <p className="mt-1 text-xs text-[#62564C]">{pt.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-[#332A24]">
              Studio Facts & Contact
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Brand Name</dt>
                <dd className="font-medium text-[#332A24]">{siteSettings.brand}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Tagline</dt>
                <dd className="text-right font-medium text-[#332A24]">{siteSettings.tagline}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Experience</dt>
                <dd className="font-medium text-[#332A24]">
                  {siteSettings.experienceYears} Years
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Documented Projects</dt>
                <dd className="font-medium text-[#332A24]">
                  {publishedProjects.length} Projects ({publishedPhotos.length} Photos)
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Office Address</dt>
                <dd className="text-right font-medium text-[#332A24]">{siteSettings.address}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Phones</dt>
                <dd className="text-right font-medium text-[#332A24]">
                  {siteSettings.phonePrimary}
                  <br />
                  {siteSettings.phoneSecondary}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Email</dt>
                <dd className="font-medium text-[#332A24]">{siteSettings.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#62564C]">Website</dt>
                <dd className="text-right font-medium text-[#332A24]">
                  <a
                    href={siteSettings.website}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#332A24] underline decoration-[#B79A7A] underline-offset-4"
                  >
                    {siteSettings.website.replace("https://", "")}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ServicesPage() {
  const { services, pricingPackages, siteSettings } = useCMS();
  const publishedServices = services.filter((s) => s.published);
  const publishedPackages = pricingPackages.filter((p) => p.published);

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Services"
        title="Residential & Commercial Interior Services in Hyderabad"
        description="Explore all 16 specialized interior design, factory modular woodwork, false ceiling, renovation, deep cleaning, and commercial execution services."
        image="/portfolio/extracted/photo-25.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {publishedServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        {siteSettings.showPricingSection && publishedPackages.length > 0 && (
          <div className="mt-16 border-t border-[#D9CDBE] pt-16">
            <SectionTitle
              eyebrow="Indicative Starting Budgets"
              title="Starting Ranges for Residential Interiors"
              description="Final project costs depend on site measurements, material selection, hardware, and overall scope."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {publishedPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6"
                >
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#332A24]">
                      {pkg.propertyType}
                    </h3>
                    <p className="mt-2 text-xl font-bold text-[#332A24]">{pkg.startingBudget}</p>
                    <p className="mt-2 text-xs text-[#62564C]">{pkg.description}</p>
                  </div>
                  <Link
                    to="/book-consultation"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-4 py-2.5 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
                  >
                    Enquire Now
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const { siteSettings, services, projects, galleryImages } = useCMS();
  const publishedServices = services.filter((s) => s.published);
  const publishedProjects = projects.filter((p) => p.published);
  const publishedPhotos = galleryImages.filter((g) => g.published);

  const service = publishedServices.find((item) => item.slug === slug) ?? publishedServices[0];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!service) return null;

  const servicePhotos = publishedPhotos.filter((photo) =>
    service.galleryImages.includes(photo.src),
  );
  const displayPhotos = servicePhotos.length > 0 ? servicePhotos : publishedPhotos.slice(0, 6);

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Interior Design & Execution Service"
        title={service.title}
        description={service.fullDescription || service.shortDescription}
        image={service.mainImage}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#332A24]">
              Service Overview & Execution Standards
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#62564C]">
              {service.fullDescription}
            </p>

            {displayPhotos.length > 0 && (
              <div className="mt-10">
                <h3 className="font-display text-2xl font-semibold text-[#332A24]">
                  Executed Site Photographs ({displayPhotos.length})
                </h3>
                <p className="mt-1 text-xs text-[#62564C]">
                  Click any photograph to open the full-screen viewer with zoom.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {displayPhotos.map((photo, index) => (
                    <button
                      type="button"
                      key={photo.id}
                      onClick={() => setLightboxIndex(index)}
                      className="group overflow-hidden rounded-md border border-[#D9CDBE] bg-[#FFFFFF] text-left transition-colors hover:border-[#B79A7A]"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#F7F3ED]">
                        <img
                          src={photo.src}
                          alt={photo.altText || photo.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="truncate text-[11px] font-medium text-[#332A24]">
                          {photo.title}
                        </p>
                        <p className="text-[10px] text-[#62564C]">
                          Project #{photo.projectNumber} · {photo.location}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-[#332A24]">
              Discuss {service.title}
            </h3>
            <p className="mt-2 text-sm text-[#62564C]">
              Share your site location and measurements with Arun Interiors for a consultation and
              customized quote.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello Arun Interiors, I want to discuss ${service.title} in Hyderabad.`,
                  siteSettings.whatsappNumber,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-4 py-3 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
              >
                {service.ctaText || "Enquire on WhatsApp"}
                <ArrowRight className="size-4" />
              </a>
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-4 py-3 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
              >
                Book Site Consultation Online
              </Link>
              <a
                href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
              >
                <Phone className="size-4 text-[#B79A7A]" />
                Call {siteSettings.phonePrimary}
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl font-semibold text-[#332A24]">
            Featured Portfolio Projects
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedProjects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <PortfolioLightbox
        photos={displayPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </main>
  );
}

export function ProjectsPage() {
  const { projects, galleryImages } = useCMS();
  const publishedProjects = projects.filter((p) => p.published);
  const publishedPhotos = galleryImages.filter((g) => g.published);
  const [filter, setFilter] = useState<"All" | "Residential" | "Commercial">("All");

  const list =
    filter === "All"
      ? publishedProjects
      : publishedProjects.filter((p) =>
          filter === "Commercial"
            ? p.type.toLowerCase().includes("commercial") || p.category === "Commercial Interiors"
            : !p.type.toLowerCase().includes("commercial") && p.category !== "Commercial Interiors",
        );

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Portfolio Archive"
        title={`Documented Arun Interiors Projects (${publishedProjects.length} Projects · ${publishedPhotos.length} Photos)`}
        description="Residential and commercial projects executed across Narsingi, Begumbazar, Balapur, and Maruthi Nagar in Hyderabad."
        image="/portfolio/extracted/photo-31.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {(["All", "Residential", "Commercial"] as const).map((tab) => (
            <button
              type="button"
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-md border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === tab
                  ? "border-[#B79A7A] bg-[#B79A7A] text-[#332A24]"
                  : "border-[#D9CDBE] bg-[#FFFFFF] text-[#332A24] hover:border-[#B79A7A]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}

export function ProjectDetail({ slug }: { slug: string }) {
  const { siteSettings, projects, galleryImages } = useCMS();
  const publishedProjects = projects.filter((p) => p.published);
  const publishedPhotos = galleryImages.filter((g) => g.published);

  const project = publishedProjects.find((item) => item.slug === slug) ?? publishedProjects[0];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!project) return null;

  const projectPhotos = publishedPhotos.filter((photo) => photo.projectSlug === project.slug);

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow={`Project #${project.number} · ${project.type}`}
        title={project.title}
        description={project.summary}
        image={project.coverImage}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#332A24]">
              Documented Work & Finishes
            </h2>
            <ul className="mt-6 space-y-3">
              {project.details.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] p-4 text-sm text-[#332A24]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#B79A7A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.scope.length > 0 && (
              <div className="mt-8">
                <h3 className="font-display text-2xl font-semibold text-[#332A24]">
                  Scope Covered
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.scope.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-[#D9CDBE] bg-[#E6D9C8] px-3 py-1.5 text-xs font-medium text-[#332A24]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#62564C] uppercase">
              Project Specifications
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Project Number</dt>
                <dd className="font-medium text-[#332A24]">#{project.number}</dd>
              </div>
              <div className="flex justify-between border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Location</dt>
                <dd className="font-medium text-[#332A24]">{project.location}</dd>
              </div>
              <div className="flex justify-between border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Property Type</dt>
                <dd className="font-medium text-[#332A24]">{project.type}</dd>
              </div>
              {siteSettings.showClientNames && project.privateClientName && (
                <div className="flex justify-between border-b border-[#D9CDBE] pb-2">
                  <dt className="text-[#62564C]">Client</dt>
                  <dd className="font-medium text-[#332A24]">{project.privateClientName}</dd>
                </div>
              )}
              {siteSettings.showProjectCosts && project.cost && (
                <div className="flex justify-between border-b border-[#D9CDBE] pb-2">
                  <dt className="text-[#62564C]">Historical Budget</dt>
                  <dd className="font-semibold text-[#332A24]">{project.cost}</dd>
                </div>
              )}
              <div className="flex justify-between border-b border-[#D9CDBE] pb-2">
                <dt className="text-[#62564C]">Documented Photos</dt>
                <dd className="font-medium text-[#332A24]">{projectPhotos.length} Photographs</dd>
              </div>
              {project.completionYear && (
                <div className="flex justify-between">
                  <dt className="text-[#62564C]">Completion</dt>
                  <dd className="font-medium text-[#332A24]">{project.completionYear}</dd>
                </div>
              )}
            </dl>
            <a
              href={buildWhatsAppUrl(
                `Hello Arun Interiors, I want to enquire about a space similar to Project #${project.number} (${project.title}).`,
                siteSettings.whatsappNumber,
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-4 py-3 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
            >
              Enquire About Similar Work
              <ArrowRight className="size-4" />
            </a>
          </aside>
        </div>

        {projectPhotos.length > 0 && (
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
                  <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
                  Project #{project.number} Photography
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#332A24]">
                  All {projectPhotos.length} Photographs from {project.location}
                </h2>
              </div>
              <p className="text-xs text-[#62564C]">
                Click any photograph to open full-screen lightbox with zoom & navigation
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projectPhotos.map((photo, index) => (
                <button
                  type="button"
                  key={photo.id}
                  onClick={() => setLightboxIndex(index)}
                  className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] text-left transition-all hover:border-[#B79A7A]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F3ED]">
                    <img
                      src={photo.src}
                      alt={photo.altText || photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 bottom-2.5 rounded border border-[#B79A7A]/50 bg-[#332A24]/90 px-2 py-1 text-[11px] font-medium text-[#F7F3ED] opacity-0 transition-opacity group-hover:opacity-100">
                      Zoom View
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#62564C]">
                      Project #{photo.projectNumber} · {photo.category} · {photo.location}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#332A24]">{photo.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#62564C]">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <PortfolioLightbox
        photos={projectPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </main>
  );
}

export function GalleryPage() {
  const { galleryImages, projects } = useCMS();
  const publishedPhotos = galleryImages.filter((g) => g.published);
  const publishedProjects = projects.filter((p) => p.published);

  const [selectedCategory, setSelectedCategory] = useState<"All" | PortfolioCategory>("All");
  const [selectedProject, setSelectedProject] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allCategories: Array<"All" | PortfolioCategory> = ["All", ...portfolioCategories];

  const filteredPhotos = useMemo(() => {
    return publishedPhotos.filter((photo) => {
      const matchesCategory = selectedCategory === "All" || photo.category === selectedCategory;
      const matchesProject = selectedProject === "all" || photo.projectSlug === selectedProject;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        photo.title.toLowerCase().includes(q) ||
        photo.caption.toLowerCase().includes(q) ||
        photo.category.toLowerCase().includes(q) ||
        photo.projectTitle.toLowerCase().includes(q) ||
        photo.location.toLowerCase().includes(q) ||
        photo.projectNumber.toLowerCase().includes(q);
      return matchesCategory && matchesProject && matchesSearch;
    });
  }, [publishedPhotos, selectedCategory, selectedProject, searchQuery]);

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Complete Portfolio Gallery"
        title={`All ${publishedPhotos.length} Executed Interior & Commercial Photographs`}
        description="Browse every real site photograph extracted from the Arun Interiors portfolio across Hyderabad. Filter by room category or project and inspect in full-screen zoom."
        image="/portfolio/extracted/photo-12.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-4 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                Filter by Room Category
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {allCategories.map((category) => {
                  const count =
                    category === "All"
                      ? publishedPhotos.length
                      : publishedPhotos.filter((p) => p.category === category).length;
                  return (
                    <button
                      type="button"
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        selectedCategory === category
                          ? "border-[#B79A7A] bg-[#B79A7A] text-[#332A24]"
                          : "border-[#D9CDBE] bg-[#F7F3ED] text-[#332A24] hover:border-[#B79A7A]"
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <label className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                Filter by Project
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="mt-1.5 block w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2 text-xs font-medium text-[#332A24] sm:w-64"
                >
                  <option value="all">All {publishedProjects.length} Projects</option>
                  {publishedProjects.map((proj) => (
                    <option key={proj.slug} value={proj.slug}>
                      Project #{proj.number} — {proj.location}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                Search Gallery
                <div className="relative mt-1.5">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-[#62564C]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Kitchen, wardrobe, Narsingi..."
                    className="w-full rounded-md border border-[#D9CDBE] bg-[#F7F3ED] py-2 pr-3 pl-8 text-xs font-medium text-[#332A24] sm:w-56"
                  />
                </div>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#D9CDBE] pt-3 text-xs text-[#62564C]">
            <span>
              Showing <strong className="text-[#332A24]">{filteredPhotos.length}</strong> of{" "}
              {publishedPhotos.length} portfolio photographs
            </span>
            {(selectedCategory !== "All" || selectedProject !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedProject("all");
                  setSearchQuery("");
                }}
                className="font-semibold text-[#332A24] underline decoration-[#B79A7A] underline-offset-4"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-all hover:border-[#B79A7A]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="relative aspect-[4/3] overflow-hidden bg-[#F7F3ED] text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.altText || photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded border border-[#B79A7A]/50 bg-[#332A24]/90 px-2.5 py-1 text-xs font-medium text-[#F7F3ED] opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="size-3.5 text-[#B79A7A]" />
                  Inspect
                </span>
              </button>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-xs text-[#62564C]">
                    Project #{photo.projectNumber} · {photo.category} · {photo.location}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#332A24]">{photo.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#62564C]">{photo.caption}</p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#D9CDBE] pt-2.5 text-xs">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: photo.projectSlug }}
                    className="font-medium text-[#62564C] hover:text-[#332A24]"
                  >
                    {photo.projectTitle}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="font-semibold text-[#332A24] underline decoration-[#B79A7A] underline-offset-4"
                  >
                    Full Screen
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PortfolioLightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </main>
  );
}

export function TestimonialsPage() {
  const { siteSettings, testimonials } = useCMS();
  const publishedTestimonials = testimonials.filter((t) => t.published);

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Testimonials"
        title="Client Feedback & Reviews"
        description="We publish verified client testimonials from our completed Hyderabad residential and commercial projects."
      />
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        {publishedTestimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {publishedTestimonials.map((t) => (
              <div key={t.id} className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
                <p className="text-sm leading-relaxed text-[#332A24]">“{t.quote}”</p>
                <div className="mt-4 border-t border-[#D9CDBE] pt-3">
                  <p className="text-sm font-semibold text-[#332A24]">{t.clientName}</p>
                  <p className="text-xs text-[#62564C]">{t.propertyDetails}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-[#332A24]">
              Explore Our Documented Work While Client Reviews Are Verified
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#62564C]">
              Rather than displaying unverified quotes, we invite you to inspect our 7 documented
              Hyderabad projects and 40 site photographs or speak directly with our team.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/projects"
                className="rounded-md border border-[#B79A7A] bg-[#B79A7A] px-5 py-2.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
              >
                Explore Documented Projects
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Arun Interiors, I would like to share feedback or request project references.",
                  siteSettings.whatsappNumber,
                )}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-5 py-2.5 text-sm font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
              >
                Share Your Review on WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export function ReviewsPage() {
  return <TestimonialsPage />;
}

export function FAQPage() {
  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Straightforward answers about how Arun Interiors plans, prices, and executes residential and commercial interiors in Hyderabad."
      />
      <section className="mx-auto max-w-4xl space-y-4 px-4 py-16 sm:px-6 lg:px-8">
        {faqs.map(([q, a]) => (
          <div key={q} className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#332A24]">{q}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#62564C]">{a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

export function BlogPage() {
  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Interior Guides"
        title="Practical Notes from Our Hyderabad Portfolio"
        description="Useful interior planning guides based on our modular kitchen, bedroom, ceiling, and commercial store work."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B79A7A]"
          >
            <p className="text-xs font-semibold text-[#62564C]">{post.category}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#332A24]">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-[#62564C]">{post.excerpt}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#332A24]">
              Read Guide <ArrowRight className="size-3.5 text-[#B79A7A]" />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}

export function BlogDetail({ slug }: { slug: string }) {
  const post = blogPosts.find((item) => item.slug === slug) ?? blogPosts[0];
  return (
    <main className="bg-[#F7F3ED]">
      <PageHero eyebrow={post.category} title={post.title} description={post.excerpt} />
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-16 text-base leading-relaxed text-[#62564C] sm:px-6">
        <p>{post.excerpt}</p>
        <p>
          At Arun Interiors, every design is planned around practical storage, clean factory-made
          modular execution, and durable finishes suited for daily use in Hyderabad homes and
          commercial spaces.
        </p>
      </article>
    </main>
  );
}

export function ContactPage() {
  const { siteSettings } = useCMS();

  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Contact Arun Interiors"
        title="Let's Discuss Your Residential or Commercial Space in Hyderabad"
        description="Visit our Manikonda office, call us directly, message us on WhatsApp, or submit your project requirements below for a site visit and consultation."
        image="/portfolio/extracted/photo-35.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
              <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                Phone & WhatsApp
              </p>
              <a
                href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
                className="mt-2 block font-display text-2xl font-semibold text-[#332A24] hover:text-[#62564C]"
              >
                {siteSettings.phonePrimary}
              </a>
              <a
                href={`tel:${siteSettings.phoneSecondary.replace(/\s+/g, "")}`}
                className="mt-1 block font-display text-2xl font-semibold text-[#332A24] hover:text-[#62564C]"
              >
                {siteSettings.phoneSecondary}
              </a>
            </div>
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
              <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                Email & Website
              </p>
              <a
                href={`mailto:${siteSettings.email}`}
                className="mt-2 block text-base font-medium text-[#332A24] hover:text-[#62564C]"
              >
                {siteSettings.email}
              </a>
              <a
                href={siteSettings.website}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm text-[#62564C] hover:text-[#332A24]"
              >
                {siteSettings.website.replace("https://", "")}
                <ExternalLink className="size-3.5 text-[#B79A7A]" />
              </a>
            </div>
            <div className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6">
              <p className="text-xs font-semibold tracking-wider text-[#62564C] uppercase">
                Office Address & Social Profiles
              </p>
              <p className="mt-2 text-sm text-[#332A24]">{siteSettings.address}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={siteSettings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
                >
                  <Instagram className="size-3.5 text-[#B79A7A]" />
                  Instagram
                </a>
                <a
                  href={siteSettings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D9CDBE] bg-[#F7F3ED] px-3 py-2 text-xs font-semibold text-[#332A24] transition-colors hover:border-[#B79A7A]"
                >
                  <Facebook className="size-3.5 text-[#B79A7A]" />
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadEnquirySection />
          </div>
        </div>
      </section>
    </main>
  );
}

export function AIStudioPage() {
  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow="Interactive Planning Tools"
        title="Explore Your Interior Project Scope & Portfolio References"
        description="Use our interactive tools to explore documented Hyderabad projects, estimate your scope, or book a direct site consultation."
        image="/portfolio/extracted/photo-19.jpg"
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        <Link
          to="/budget-estimator"
          className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B79A7A]"
        >
          <p className="text-xs font-semibold text-[#62564C] uppercase">Budget & Scope</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#332A24]">
            Indicative Budget Estimator
          </h2>
          <p className="mt-2 text-sm text-[#62564C]">
            Review starting ranges for 2 BHK, 3 BHK, and villas and build a service checklist.
          </p>
        </Link>
        <Link
          to="/ai-interior-designer"
          className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B79A7A]"
        >
          <p className="text-xs font-semibold text-[#62564C] uppercase">Project Explorer</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#332A24]">
            Interactive Portfolio Visualizer
          </h2>
          <p className="mt-2 text-sm text-[#62564C]">
            Compare real executed rooms and specifications across our 7 documented projects.
          </p>
        </Link>
        <Link
          to="/book-consultation"
          className="rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B79A7A]"
        >
          <p className="text-xs font-semibold text-[#62564C] uppercase">Site Visit</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#332A24]">
            Book Studio Consultation
          </h2>
          <p className="mt-2 text-sm text-[#62564C]">
            Schedule a site measurement and consultation with our Manikonda, Hyderabad team.
          </p>
        </Link>
      </section>
    </main>
  );
}

export function PlaceholderPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <main className="bg-[#F7F3ED]">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description="Arun Interiors website policy and legal information."
      />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-16 text-sm leading-relaxed text-[#62564C] sm:px-6">
        {children}
      </section>
    </main>
  );
}

export function LegalPage({ title, content }: { title: string; content: string[] }) {
  return (
    <PlaceholderPage eyebrow="Legal" title={title}>
      {content.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </PlaceholderPage>
  );
}
