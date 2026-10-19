import { createFileRoute } from "@tanstack/react-router";
import { Consultation } from "@/components/tools";
export const Route = createFileRoute("/book-consultation")({
  head: () => ({
    meta: [
      { title: "Book an Interior Design Consultation — The Arun Interiors" },
      {
        name: "description",
        content: "Share your Hyderabad interior project and prepare for a design consultation.",
      },
      { property: "og:title", content: "Book a Consultation — The Arun Interiors" },
      { property: "og:description", content: "Tell us what you’re planning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/book-consultation" }],
  }),
  component: Consultation,
});
