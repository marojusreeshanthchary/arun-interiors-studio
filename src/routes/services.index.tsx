import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site";
export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Interior Design Services in Hyderabad — The Arun Interiors" },
      {
        name: "description",
        content:
          "Explore home interiors, kitchens, bedrooms, renovation, furniture and commercial interior services.",
      },
      { property: "og:title", content: "Interior Design Services — The Arun Interiors" },
      {
        property: "og:description",
        content: "Complete interior design and execution services across Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});
