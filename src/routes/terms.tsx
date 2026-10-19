import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — The Arun Interiors" },
      { name: "description", content: "Website terms for The Arun Interiors." },
      { property: "og:title", content: "Terms & Conditions" },
      { property: "og:description", content: "Website terms for The Arun Interiors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <PlaceholderPage eyebrow="Legal" title="Terms & conditions">
      <div className="prose-copy">
        <p>Last updated: 20 September 2026</p>
        <h2>Website information</h2>
        <p>
          Website content is general information and does not constitute a binding design proposal,
          quotation or project commitment.
        </p>
        <h2>Estimates and AI concepts</h2>
        <p>
          Budget ranges and generated concepts are indicative. Final scope, pricing, timelines and
          feasibility require consultation, measurement and written agreement.
        </p>
        <h2>Intellectual property</h2>
        <p>Published designs, images and text may not be reproduced without permission.</p>
      </div>
    </PlaceholderPage>
  ),
});
