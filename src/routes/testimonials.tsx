import { createFileRoute } from "@tanstack/react-router";
import { TestimonialsPage } from "@/components/site";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Arun Interiors" },
      {
        name: "description",
        content:
          "Verified Arun Interiors client testimonials will be published here when approved.",
      },
      { property: "og:title", content: "Testimonials — Arun Interiors" },
      {
        property: "og:description",
        content: "Real client stories only, published after verification.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});
