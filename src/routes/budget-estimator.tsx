import { createFileRoute } from "@tanstack/react-router";
import { Estimator } from "@/components/tools";
export const Route = createFileRoute("/budget-estimator")({
  head: () => ({
    meta: [
      { title: "Hyderabad Interior Cost Estimator — The Arun Interiors" },
      {
        name: "description",
        content:
          "Estimate an indicative interior design budget for your Hyderabad apartment, villa or office.",
      },
      { property: "og:title", content: "Hyderabad Interior Budget Estimator" },
      { property: "og:description", content: "Start with a sensible interior planning range." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/budget-estimator" }],
  }),
  component: Estimator,
});
