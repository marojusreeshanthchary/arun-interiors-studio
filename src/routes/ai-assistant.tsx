import { createFileRoute } from "@tanstack/react-router";
import { Assistant } from "@/components/tools";
export const Route = createFileRoute("/ai-assistant")({
  head: () => ({
    meta: [
      { title: "AI Interior Design Assistant — The Arun Interiors" },
      {
        name: "description",
        content: "Ask early interior planning questions with Hyderabad-specific context.",
      },
      { property: "og:title", content: "AI Interior Design Assistant" },
      { property: "og:description", content: "Ask better questions and plan with more clarity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/ai-assistant" }],
  }),
  component: Assistant,
});
