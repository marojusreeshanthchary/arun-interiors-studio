import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arun Interiors — Interior Designing & Execution in Hyderabad" },
      {
        name: "description",
        content:
          "Arun Interiors provides interior designing and execution for residential and commercial spaces in Hyderabad.",
      },
      { property: "og:title", content: "Arun Interiors — Hyderabad" },
      {
        property: "og:description",
        content:
          "We make your house into a dream home. Interior designing and execution in Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Arun Interiors",
          description: "Interior designing and execution in Hyderabad.",
          telephone: ["+91 8919917347", "+91 9666133370"],
          areaServed: { "@type": "City", name: "Hyderabad" },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            addressCountry: "IN",
          },
          url: "https://www.aruninteriors.co.in",
        }),
      },
    ],
  }),
  component: HomePage,
});
