import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/components/site";
export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Interior Design Blog & Guides — The Arun Interiors" },
      {
        name: "description",
        content: "Practical interior planning, material and renovation guides for Hyderabad homes.",
      },
      { property: "og:title", content: "Journal — The Arun Interiors" },
      { property: "og:description", content: "Useful ideas for better interiors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});
