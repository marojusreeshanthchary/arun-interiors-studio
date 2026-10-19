import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Project Gallery — Arun Interiors" },
      {
        name: "description",
        content:
          "View real residential and commercial interior photographs from the Arun Interiors portfolio.",
      },
      { property: "og:title", content: "Project Gallery — Arun Interiors" },
      {
        property: "og:description",
        content: "Portfolio photography from documented Arun Interiors projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});
