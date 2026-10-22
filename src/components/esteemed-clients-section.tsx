import { useEffect, useState } from "react";

export interface ClientOrganisation {
  id: string;
  name: string;
  logoSrc: string;
  alt: string;
  logoClassName?: string;
}

const esteemedClientOrganisations: ClientOrganisation[] = [
  {
    id: "my-home-group",
    name: "My Home Group",
    logoSrc: "/logos/my-home-group-logo.svg",
    alt: "My Home Group logo",
    logoClassName: "max-h-12 max-w-[150px]",
  },
  {
    id: "aparna",
    name: "Aparna",
    logoSrc: "/logos/aparna-logo.svg",
    alt: "Aparna logo",
    logoClassName: "max-h-14 max-w-[140px] rounded-xs",
  },
  {
    id: "phoenix-group",
    name: "Phoenix Group",
    logoSrc: "/logos/phoenix-group-logo.png",
    alt: "Phoenix Group logo",
    logoClassName: "max-h-11 max-w-[155px]",
  },
  {
    id: "prestige-group",
    name: "Prestige Group",
    logoSrc: "/logos/prestige-group-logo.png",
    alt: "Prestige Group logo",
    logoClassName: "max-h-14 max-w-[150px]",
  },
  {
    id: "asbl",
    name: "ASBL",
    logoSrc: "/logos/asbl-logo.svg",
    alt: "ASBL logo",
    logoClassName: "max-h-9 max-w-[135px]",
  },
  {
    id: "poulomi",
    name: "Poulomi",
    logoSrc: "/logos/poulomi-logo.svg",
    alt: "Poulomi logo",
    logoClassName: "max-h-8 max-w-[155px]",
  },
  {
    id: "ramky",
    name: "Ramky",
    logoSrc: "/logos/ramky-logo.svg",
    alt: "Ramky logo",
    logoClassName: "max-h-14 max-w-[155px]",
  },
];

function ClientLogoCard({
  organisation,
  isDuplicate = false,
}: {
  organisation: ClientOrganisation;
  isDuplicate?: boolean;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      tabIndex={isDuplicate ? -1 : 0}
      aria-label={isDuplicate ? undefined : organisation.name}
      className="group relative flex h-[116px] w-[220px] shrink-0 flex-col items-center justify-center rounded-lg border border-[#D9CDBE] bg-[#FFFFFF] px-6 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B79A7A] focus-visible:border-[#B79A7A] focus-visible:ring-2 focus-visible:ring-[#B79A7A]/40 focus-visible:outline-none sm:h-[124px] sm:w-[244px]"
    >
      <div className="flex h-16 w-full items-center justify-center">
        {!imageError && organisation.logoSrc ? (
          <img
            src={organisation.logoSrc}
            alt={isDuplicate ? "" : organisation.alt}
            width={160}
            height={56}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className={`h-auto w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
              organisation.logoClassName ?? "max-h-12 max-w-[150px]"
            }`}
          />
        ) : (
          <span className="text-center font-display text-xl font-semibold tracking-wide text-[#332A24]">
            {organisation.name}
          </span>
        )}
      </div>
      <span className="mt-2 block text-[11px] font-semibold tracking-[0.14em] text-[#62564C] uppercase transition-colors group-hover:text-[#332A24]">
        {organisation.name}
      </span>
    </div>
  );
}

export function EsteemedClientsSection() {
  const [touchPaused, setTouchPaused] = useState(false);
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
      aria-labelledby="esteemed-clients-heading"
      className="border-t border-[#D9CDBE] bg-[#F7F3ED] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            id="esteemed-clients-heading"
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#332A24] uppercase"
          >
            <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
            OUR ESTEEMED CLIENTS
            <span className="inline-block h-2 w-2 rounded-xs bg-[#B79A7A]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight font-semibold text-balance text-[#332A24] sm:text-4xl">
            Trusted Connections. Thoughtful Spaces. Lasting Impressions.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#62564C] sm:text-base">
            Explore the names associated with our project and industry references.
          </p>
        </div>
      </div>

      {prefersReducedMotion ? (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="list"
            aria-label="Organisations associated with our project and industry references"
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-5"
          >
            {esteemedClientOrganisations.map((org) => (
              <div key={org.id} role="listitem">
                <ClientLogoCard organisation={org} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          data-paused={touchPaused ? "true" : "false"}
          onTouchStart={() => setTouchPaused(true)}
          onTouchEnd={() => setTouchPaused(false)}
          onTouchCancel={() => setTouchPaused(false)}
          className="arun-marquee-container relative mx-auto mt-10 max-w-[1440px] overflow-hidden py-2"
        >
          {/* Left and Right Warm Ivory Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F7F3ED] via-[#F7F3ED]/85 to-transparent sm:w-24 lg:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F7F3ED] via-[#F7F3ED]/85 to-transparent sm:w-24 lg:w-32"
          />

          <div className="arun-marquee-track">
            {/* Primary Track */}
            <div
              role="list"
              aria-label="Organisations associated with our project and industry references"
              className="flex items-center gap-5 pr-5 sm:gap-6 sm:pr-6"
            >
              {esteemedClientOrganisations.map((org) => (
                <div key={org.id} role="listitem">
                  <ClientLogoCard organisation={org} />
                </div>
              ))}
            </div>

            {/* Duplicated Track for Seamless Infinite Loop */}
            <div aria-hidden="true" className="flex items-center gap-5 pr-5 sm:gap-6 sm:pr-6">
              {esteemedClientOrganisations.map((org) => (
                <div key={`${org.id}-duplicate`}>
                  <ClientLogoCard organisation={org} isDuplicate />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
