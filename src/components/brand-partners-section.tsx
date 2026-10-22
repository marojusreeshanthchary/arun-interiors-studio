import { useEffect, useState } from "react";

interface BrandPartnerItem {
  id: string;
  name: string;
  logoSrc: string;
  alt: string;
  logoClassName?: string;
}

const rowOneBrands: BrandPartnerItem[] = [
  {
    id: "hettich",
    name: "Hettich",
    logoSrc: "/brands/hettich-logo.svg",
    alt: "Hettich logo",
    logoClassName: "max-h-12 sm:max-h-14 max-w-[155px] sm:max-w-[175px]",
  },
  {
    id: "hafele",
    name: "Häfele",
    logoSrc: "/brands/hafele-logo.svg",
    alt: "Häfele logo",
    logoClassName: "max-h-8 sm:max-h-9 max-w-[165px] sm:max-w-[190px]",
  },
  {
    id: "ebco",
    name: "Ebco",
    logoSrc: "/brands/ebco-logo.webp",
    alt: "Ebco logo",
    logoClassName: "max-h-11 sm:max-h-13 max-w-[145px] sm:max-w-[165px]",
  },
  {
    id: "nimmi",
    name: "Nimmi",
    logoSrc: "/brands/nimmi-logo.svg",
    alt: "Nimmi logo",
    logoClassName: "max-h-11 sm:max-h-12 max-w-[170px] sm:max-w-[195px]",
  },
  {
    id: "aristo",
    name: "Aristo",
    logoSrc: "/brands/aristo-logo.png",
    alt: "Aristo logo",
    logoClassName: "max-h-9 sm:max-h-10 max-w-[160px] sm:max-w-[185px]",
  },
];

const rowTwoBrands: BrandPartnerItem[] = [
  {
    id: "saint-gobain",
    name: "Saint-Gobain",
    logoSrc: "/brands/saint-gobain-logo.png",
    alt: "Saint-Gobain logo",
    logoClassName: "max-h-13 sm:max-h-15 max-w-[170px] sm:max-w-[195px]",
  },
  {
    id: "centuryply",
    name: "CenturyPly",
    logoSrc: "/brands/centuryply-logo.png",
    alt: "CenturyPly logo",
    logoClassName: "max-h-12 sm:max-h-14 max-w-[165px] sm:max-w-[190px]",
  },
  {
    id: "austin-plywood",
    name: "Austin Plywood",
    logoSrc: "/brands/austin-plywood-logo.png",
    alt: "Austin Plywood logo",
    logoClassName: "max-h-12 sm:max-h-14 max-w-[155px] sm:max-w-[180px]",
  },
  {
    id: "greenply",
    name: "Greenply",
    logoSrc: "/brands/greenply-logo.svg",
    alt: "Greenply logo",
    logoClassName: "max-h-13 sm:max-h-15 max-w-[160px] sm:max-w-[185px]",
  },
];

function BrandLogoSlot({
  brand,
  isDuplicate = false,
}: {
  brand: BrandPartnerItem;
  isDuplicate?: boolean;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      tabIndex={isDuplicate ? -1 : 0}
      aria-label={isDuplicate ? undefined : brand.name}
      className="group flex h-[88px] w-[200px] shrink-0 items-center justify-center rounded-md bg-[#FFFFFF] px-6 py-3 transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-[#B79A7A]/50 focus-visible:outline-none sm:h-[96px] sm:w-[240px] lg:w-[260px]"
    >
      {!imageError && brand.logoSrc ? (
        <img
          src={brand.logoSrc}
          alt={isDuplicate ? "" : brand.alt}
          width={180}
          height={60}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className={`h-auto w-auto object-contain select-none ${
            brand.logoClassName ?? "max-h-12 max-w-[165px]"
          }`}
        />
      ) : (
        <span className="text-center font-display text-2xl font-semibold tracking-wide text-[#332A24]">
          {brand.name}
        </span>
      )}
    </div>
  );
}

function BrandMarqueeRow({
  brands,
  direction,
  ariaLabel,
}: {
  brands: BrandPartnerItem[];
  direction: "ltr" | "rtl";
  ariaLabel: string;
}) {
  const [touchPaused, setTouchPaused] = useState(false);
  const trackClass = direction === "ltr" ? "arun-brands-track-ltr" : "arun-brands-track-rtl";

  return (
    <div
      data-paused={touchPaused ? "true" : "false"}
      onTouchStart={() => setTouchPaused(true)}
      onTouchEnd={() => setTouchPaused(false)}
      onTouchCancel={() => setTouchPaused(false)}
      className="arun-brands-row relative overflow-hidden rounded-lg border border-[#D9CDBE]/70 bg-[#FFFFFF] py-3 sm:py-4"
    >
      {/* Subtle White Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent sm:w-20 lg:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent sm:w-20 lg:w-28"
      />

      <div className={trackClass}>
        {/* First Half of Track (Primary + 1 Buffer Copy to guarantee >100vw width) */}
        <div className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
          <div role="list" aria-label={ariaLabel} className="flex items-center gap-6 sm:gap-10">
            {brands.map((brand) => (
              <div key={brand.id} role="listitem">
                <BrandLogoSlot brand={brand} />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-6 sm:gap-10">
            {brands.map((brand) => (
              <div key={`${brand.id}-copy-1`}>
                <BrandLogoSlot brand={brand} isDuplicate />
              </div>
            ))}
          </div>
        </div>

        {/* Second Identical Half of Track for Seamless -50% / 0% Loop */}
        <div aria-hidden="true" className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
          <div className="flex items-center gap-6 sm:gap-10">
            {brands.map((brand) => (
              <div key={`${brand.id}-copy-2`}>
                <BrandLogoSlot brand={brand} isDuplicate />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 sm:gap-10">
            {brands.map((brand) => (
              <div key={`${brand.id}-copy-3`}>
                <BrandLogoSlot brand={brand} isDuplicate />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandPartners() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <section
      aria-labelledby="brand-partners-heading"
      className="border-t border-[#D9CDBE] bg-[#F7F3ED] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#332A24] uppercase">
            <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
            MATERIAL & HARDWARE EXCELLENCE
            <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
          </p>
          <h2
            id="brand-partners-heading"
            className="mt-3 font-display text-3xl leading-tight font-semibold text-balance text-[#332A24] sm:text-4xl"
          >
            OUR BRAND PARTNERS
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-14 bg-[#B79A7A]" aria-hidden="true" />
          <p className="mt-3 text-sm leading-relaxed text-[#62564C] sm:text-base">
            Quality materials. Trusted brands. Thoughtful interiors.
          </p>
        </div>

        {prefersReducedMotion ? (
          <div className="mt-10 space-y-5">
            <div className="rounded-lg border border-[#D9CDBE]/70 bg-[#FFFFFF] p-4 sm:p-6">
              <div
                role="list"
                aria-label="Hardware and modular system brand partners"
                className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
              >
                {rowOneBrands.map((brand) => (
                  <div key={brand.id} role="listitem">
                    <BrandLogoSlot brand={brand} />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-[#D9CDBE]/70 bg-[#FFFFFF] p-4 sm:p-6">
              <div
                role="list"
                aria-label="Glass and engineered plywood brand partners"
                className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
              >
                {rowTwoBrands.map((brand) => (
                  <div key={brand.id} role="listitem">
                    <BrandLogoSlot brand={brand} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 space-y-5">
            {/* Row 1: Scrolls Left to Right (Hettich, Häfele, Ebco, Nimmi, Aristo) */}
            <BrandMarqueeRow
              brands={rowOneBrands}
              direction="ltr"
              ariaLabel="Hardware and modular system brand partners"
            />

            {/* Row 2: Scrolls Right to Left (Saint-Gobain, CenturyPly, Austin Plywood, Greenply) */}
            <BrandMarqueeRow
              brands={rowTwoBrands}
              direction="rtl"
              ariaLabel="Glass and engineered plywood brand partners"
            />
          </div>
        )}
      </div>
    </section>
  );
}
