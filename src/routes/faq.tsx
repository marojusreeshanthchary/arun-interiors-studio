import { createFileRoute } from "@tanstack/react-router";
import { FAQPage } from "@/components/site";
export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Interior Design FAQs — The Arun Interiors" },
      {
        name: "description",
        content:
          "Answers about interior design budgets, timelines, services and projects in Hyderabad.",
      },
      { property: "og:title", content: "FAQs — The Arun Interiors" },
      { property: "og:description", content: "Clear answers for your Hyderabad interior project." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FAQPage,
});
