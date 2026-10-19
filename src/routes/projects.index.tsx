import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/site";
export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Interior Projects in Hyderabad — Arun Interiors" },
      {
        name: "description",
        content:
          "Explore documented residential and commercial work from the Arun Interiors portfolio.",
      },
      { property: "og:title", content: "Projects — Arun Interiors" },
      {
        property: "og:description",
        content: "Portfolio-based interior project work across Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});
