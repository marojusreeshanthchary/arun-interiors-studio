import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/components/site";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Arun Interiors" },
      {
        name: "description",
        content: "Verified Arun Interiors reviews will be published here when available.",
      },
      { property: "og:title", content: "Reviews — Arun Interiors" },
      {
        property: "og:description",
        content: "Real reviews only, with no invented ratings or quotes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});
