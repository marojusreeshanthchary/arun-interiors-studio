import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Arun Interiors — Hyderabad" },
      {
        name: "description",
        content:
          "Learn about Arun Interiors, its Hyderabad portfolio, design philosophy and leadership.",
      },
      { property: "og:title", content: "About Arun Interiors" },
      { property: "og:description", content: "Interior designing and execution in Hyderabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});
