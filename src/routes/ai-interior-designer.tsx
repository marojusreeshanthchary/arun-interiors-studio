import { createFileRoute } from "@tanstack/react-router";
import { Visualizer } from "@/components/tools";
export const Route = createFileRoute("/ai-interior-designer")({
  head: () => ({
    meta: [
      { title: "AI Interior Designer — The Arun Interiors" },
      {
        name: "description",
        content: "Create an early room concept brief for your Hyderabad interior consultation.",
      },
      { property: "og:title", content: "AI Interior Designer" },
      { property: "og:description", content: "Explore your room’s next chapter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/ai-interior-designer" }],
  }),
  component: Visualizer,
});
