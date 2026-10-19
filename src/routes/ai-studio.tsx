import { createFileRoute } from "@tanstack/react-router";
import { AIStudioPage } from "@/components/site";

export const Route = createFileRoute("/ai-studio")({
  head: () => ({
    meta: [
      { title: "AI Studio — Arun Interiors" },
      {
        name: "description",
        content:
          "Explore the Arun Interiors AI room visualizer, budget estimator and design assistant.",
      },
      { property: "og:title", content: "AI Studio — Arun Interiors" },
      { property: "og:description", content: "AI-generated concepts for visualization only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/ai-studio" }],
  }),
  component: AIStudioPage,
});
