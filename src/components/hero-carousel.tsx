import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, MessageSquare, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, type SiteSettingsData } from "@/lib/site-data";

export interface HeroSlideCTA {
  label: string;
  type: "route" | "whatsapp";
  to?: "/" | "/about" | "/services" | "/projects" | "/gallery" | "/contact" | "/book-consultation";
  search?: Record<string, string>;
  whatsappMessage?: string;
  variant: "primary" | "secondary" | "tertiary";
}

export interface HeroSlideImage {
  src: string;
  alt: string;
  projectSlug: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctas: HeroSlideCTA[];
  mainImage: HeroSlideImage;
  supportingImages: [HeroSlideImage, HeroSlideImage];
}

export function buildHeroSlides(siteSettings: SiteSettingsData): HeroSlide[] {
  const years = siteSettings.experienceYears || 12;

  return [
    {
      id: "dream-home",
      eyebrow: `${years} YEARS OF INTERIOR EXECUTION EXPERIENCE · HYDERABAD`,
      headline: "WE MAKE YOUR HOUSE INTO A DREAM HOME",
      description:
        "Thoughtfully designed interiors, intelligent space planning, and professional execution for homes and commercial spaces in Hyderabad.",
      ctas: [
        {
          label: "Book Free Consultation",
          type: "route",
          to: "/book-consultation",
          variant: "primary",
        },
        {
          label: "Chat on WhatsApp",
          type: "whatsapp",
          whatsappMessage:
            "Hello Arun Interiors, I would like a consultation and estimate for my interior project in Hyderabad.",
          variant: "secondary",
        },
        {
          label: "Explore Our Projects",
          type: "route",
          to: "/gallery",
          variant: "tertiary",
        },
      ],
      mainImage: {
        src: siteSettings.heroImage || "/portfolio/extracted/photo-18.jpg",
        alt: "High-gloss white acrylic island kitchen and full home interior in Balapur by Arun Interiors",
        projectSlug: "balapur-independent-house-acrylic-interior",
      },
      supportingImages: [
        {
          src: "/portfolio/extracted/photo-09.jpg",
          alt: "Modular TV unit with charcoal stone backing in Begumbazar 2BHK by Arun Interiors",
          projectSlug: "begumbazar-2bhk-full-interior",
        },
        {
          src: "/portfolio/extracted/photo-38.jpg",
          alt: "Raj Guru Gold jewellery showroom interior in Begumbazar by Arun Interiors",
          projectSlug: "raj-guru-gold-jewellery-shop",
        },
      ],
    },
    {
      id: "modular-excellence",
      eyebrow: "MODULAR DESIGN · PRECISION · FUNCTIONALITY",
      headline: "BEAUTIFUL KITCHENS. SMARTER LIVING.",
      description:
        "Discover thoughtfully planned modular kitchens, wardrobes, and storage solutions designed around your space, needs, and style.",
      ctas: [
        {
          label: "Explore Our Services",
          type: "route",
          to: "/services",
          variant: "primary",
        },
        {
          label: "Discuss Your Kitchen",
          type: "route",
          to: "/contact",
          search: { service: "Modular Kitchen" },
          variant: "secondary",
        },
      ],
      mainImage: {
        src: "/portfolio/extracted/photo-01.jpg",
        alt: "Narsingi 2BHK modular kitchen and breakfast island counter by Arun Interiors",
        projectSlug: "narsingi-2bhk-modular-interior",
      },
      supportingImages: [
        {
          src: "/portfolio/extracted/photo-24.jpg",
          alt: "Maruthi Nagar dual-tone glossy modular kitchen with profile glass overheads by Arun Interiors",
          projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
        },
        {
          src: "/portfolio/extracted/photo-23.jpg",
          alt: "Floor-to-ceiling walnut laminate wardrobe and study corner in Balapur by Arun Interiors",
          projectSlug: "balapur-independent-house-acrylic-interior",
        },
      ],
    },
    {
      id: "personalized-interiors",
      eyebrow: "DESIGNED AROUND YOUR LIFESTYLE",
      headline: "EVERY SPACE, DESIGNED AROUND YOU.",
      description:
        "From inviting living rooms to restful bedrooms, create functional, elegant interiors with carefully considered layouts, materials, colours, and storage.",
      ctas: [
        {
          label: "View Our Gallery",
          type: "route",
          to: "/gallery",
          variant: "primary",
        },
        {
          label: "Start Your Project",
          type: "route",
          to: "/contact",
          variant: "secondary",
        },
      ],
      mainImage: {
        src: "/portfolio/extracted/photo-14.jpg",
        alt: "Designer hydraulic king bed with fluted headboard in Begumbazar by Arun Interiors",
        projectSlug: "begumbazar-2bhk-full-interior",
      },
      supportingImages: [
        {
          src: "/portfolio/extracted/photo-29.jpg",
          alt: "Open-plan living room with recessed false ceiling and arch niche in Maruthi Nagar by Arun Interiors",
          projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
        },
        {
          src: "/portfolio/extracted/photo-10.jpg",
          alt: "Vertical fluted teak slat panel and backlit display unit in Begumbazar by Arun Interiors",
          projectSlug: "begumbazar-2bhk-full-interior",
        },
      ],
    },
    {
      id: "design-to-delivery",
      eyebrow: "RESIDENTIAL & COMMERCIAL INTERIOR EXECUTION",
      headline: "FROM FIRST SKETCH TO FINAL FINISH.",
      description:
        "Bring your vision to life with coordinated interior design and execution, thoughtful detailing, and careful preparation of your space before handover.",
      ctas: [
        {
          label: "Book Free Consultation",
          type: "route",
          to: "/book-consultation",
          variant: "primary",
        },
        {
          label: "Contact Our Team",
          type: "route",
          to: "/contact",
          variant: "secondary",
        },
      ],
      mainImage: {
        src: "/portfolio/extracted/photo-38.jpg",
        alt: "Completed Raj Guru Gold showroom interior and false ceiling beams in Begumbazar by Arun Interiors",
        projectSlug: "raj-guru-gold-jewellery-shop",
      },
      supportingImages: [
        {
          src: "/portfolio/extracted/photo-31.jpg",
          alt: "Balapur grey marble-finish laminate L-shaped modular kitchen by Arun Interiors",
          projectSlug: "balapur-2bhk-full-interior",
        },
        {
          src: "/portfolio/extracted/photo-21.jpg",
          alt: "Quartz breakfast island with seamless acrylic base storage in Balapur by Arun Interiors",
          projectSlug: "balapur-independent-house-acrylic-interior",
        },
      ],
    },
  ];
}

const AUTOPLAY_INTERVAL_MS = 6500;
const SWIPE_THRESHOLD_PX = 45;

export function HeroCarousel({
  siteSettings,
  publishedProjectsCount,
  publishedServicesCount,
}: {
  siteSettings: SiteSettingsData;
  publishedProjectsCount: number;
  publishedServicesCount: number;
}) {
  const slides = buildHeroSlides(siteSettings);
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const goToSlide = useCallback(
    (index: number, dir?: "next" | "prev") => {
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setDirection(dir ?? (normalized > activeIndex ? "next" : "prev"));
      setActiveIndex(normalized);
    },
    [activeIndex, totalSlides],
  );

  const goToNext = useCallback(() => {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setDirection("prev");
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    function handleMotionChange(event: MediaQueryListEvent) {
      setPrefersReducedMotion(event.matches);
    }

    mediaQuery.addEventListener("change", handleMotionChange);
    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  // Detect tab visibility changes
  useEffect(() => {
    if (typeof document === "undefined") return;
    setIsTabHidden(document.hidden);

    function handleVisibilityChange() {
      setIsTabHidden(document.hidden);
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Preload next slide's images
  useEffect(() => {
    if (typeof window === "undefined") return;
    const nextSlide = slides[(activeIndex + 1) % totalSlides];
    if (!nextSlide) return;

    const preloadSources = [
      nextSlide.mainImage.src,
      nextSlide.supportingImages[0].src,
      nextSlide.supportingImages[1].src,
    ];

    preloadSources.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [activeIndex, slides, totalSlides]);

  // Autoplay progression every 6.5s unless paused or reduced motion is preferred
  const isPaused = isHovered || isFocusWithin || isTabHidden || prefersReducedMotion;

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      goToNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrev();
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.targetTouches[0]?.clientX ?? null;
    touchEndXRef.current = null;
  }

  function handleTouchMove(event: TouchEvent<HTMLElement>) {
    touchEndXRef.current = event.targetTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd() {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const deltaX = touchStartXRef.current - touchEndXRef.current;

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }

    touchStartXRef.current = null;
    touchEndXRef.current = null;
  }

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Arun Interiors Featured Highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden border-b border-[#D9CDBE] bg-[#E6D9C8]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        {/* Overlapping single-cell grid prevents layout shifts and vertical stacking */}
        <div className="grid grid-cols-1 grid-rows-1">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const motionClass = prefersReducedMotion
              ? isActive
                ? "opacity-100 visible pointer-events-auto z-10"
                : "opacity-0 invisible pointer-events-none z-0"
              : isActive
                ? "opacity-100 translate-x-0 visible pointer-events-auto z-10 transition-all duration-500 ease-out"
                : direction === "next"
                  ? "opacity-0 -translate-x-4 invisible pointer-events-none z-0 transition-all duration-500 ease-out"
                  : "opacity-0 translate-x-4 invisible pointer-events-none z-0 transition-all duration-500 ease-out";

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${totalSlides}: ${slide.headline}`}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 grid items-center gap-10 lg:grid-cols-12 ${motionClass}`}
              >
                {/* LEFT COLUMN: Editorial Copy, CTAs, Divider & Trust Indicators */}
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold tracking-wider text-[#332A24] uppercase">
                    <Sparkles className="size-3.5 shrink-0 text-[#B79A7A]" />
                    <span>{slide.eyebrow}</span>
                  </div>

                  <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold text-balance text-[#332A24] sm:text-6xl">
                    {slide.headline}
                  </h1>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#62564C]">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {slide.ctas.map((cta) => {
                      const buttonClasses =
                        cta.variant === "primary"
                          ? "inline-flex items-center gap-2 rounded-md border border-[#B79A7A] bg-[#B79A7A] px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-[#332A24] transition-colors hover:border-[#332A24] hover:bg-[#332A24] hover:text-[#FFFFFF]"
                          : "inline-flex items-center gap-2 rounded-md border border-[#D9CDBE] bg-[#FFFFFF] px-5 py-3.5 text-sm font-semibold whitespace-nowrap text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#F7F3ED]";

                      if (cta.type === "whatsapp") {
                        return (
                          <a
                            key={cta.label}
                            href={buildWhatsAppUrl(
                              cta.whatsappMessage ||
                                "Hello Arun Interiors, I would like a consultation and estimate for my interior project in Hyderabad.",
                              siteSettings.whatsappNumber,
                            )}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={isActive ? 0 : -1}
                            className={buttonClasses}
                          >
                            <MessageSquare className="size-4 text-[#B79A7A]" />
                            {cta.label}
                          </a>
                        );
                      }

                      const destinationUrl = cta.search?.service
                        ? `${cta.to ?? "/contact"}?service=${encodeURIComponent(cta.search.service)}`
                        : (cta.to ?? "/contact");

                      return (
                        <Link
                          key={cta.label}
                          to={destinationUrl}
                          tabIndex={isActive ? 0 : -1}
                          className={buttonClasses}
                        >
                          {cta.label}
                          {cta.variant === "primary" && <ArrowRight className="size-4" />}
                        </Link>
                      );
                    })}
                  </div>

                  {/* Thin divider + Consistent business statistics */}
                  <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#D9CDBE] pt-6">
                    <div>
                      <p className="font-display text-3xl font-semibold tabular-nums text-[#332A24]">
                        {siteSettings.experienceYears} Years
                      </p>
                      <p className="mt-0.5 text-xs text-[#62564C]">
                        Residential & Commercial Execution
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-3xl font-semibold tabular-nums text-[#332A24]">
                        {publishedProjectsCount} Projects
                      </p>
                      <p className="mt-0.5 text-xs text-[#62564C]">Documented Across Hyderabad</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl font-semibold tabular-nums text-[#332A24]">
                        {publishedServicesCount} Services
                      </p>
                      <p className="mt-0.5 text-xs text-[#62564C]">
                        Factory Modular & Turnkey Works
                      </p>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: 1 Featured Image + 2 Supporting Images */}
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: slide.mainImage.projectSlug }}
                    tabIndex={isActive ? 0 : -1}
                    className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-colors hover:border-[#B79A7A] sm:col-span-2"
                  >
                    <img
                      src={slide.mainImage.src}
                      alt={slide.mainImage.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {slide.supportingImages.map((img) => (
                    <Link
                      key={img.src}
                      to="/projects/$slug"
                      params={{ slug: img.projectSlug }}
                      tabIndex={isActive ? 0 : -1}
                      className="group overflow-hidden rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] transition-colors hover:border-[#B79A7A]"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading={index === 0 ? "eager" : "lazy"}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Navigation Bar: 4 Pagination Indicators + Prev/Next Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-[#D9CDBE] pt-5">
          <div
            role="tablist"
            aria-label="Hero slide pagination"
            className="flex items-center gap-2.5"
          >
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${index + 1}: ${slide.headline}`}
                  onClick={() => goToSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332A24] ${
                    isActive ? "w-9 bg-[#332A24]" : "w-2.5 bg-[#B79A7A]/60 hover:bg-[#B79A7A]"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="inline-flex size-10 items-center justify-center rounded-md border border-[#D9CDBE] bg-[#FFFFFF] text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#B79A7A] hover:text-[#332A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332A24]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="inline-flex size-10 items-center justify-center rounded-md border border-[#D9CDBE] bg-[#FFFFFF] text-[#332A24] transition-colors hover:border-[#B79A7A] hover:bg-[#B79A7A] hover:text-[#332A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332A24]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
