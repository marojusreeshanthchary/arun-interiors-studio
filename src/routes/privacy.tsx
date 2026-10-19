import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Arun Interiors" },
      {
        name: "description",
        content: "Privacy information for the Arun Interiors website and enquiries.",
      },
      { property: "og:title", content: "Privacy Policy — Arun Interiors" },
      {
        property: "og:description",
        content: "How Arun Interiors handles website and enquiry information.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => (
    <PlaceholderPage eyebrow="Legal" title="Privacy policy">
      <div className="prose-copy">
        <p>Last updated: 21 September 2026</p>
        <h2>Information we collect</h2>
        <p>
          When you send an enquiry, we may collect the details you choose to provide, such as your
          name, contact details and project information.
        </p>
        <h2>How information is used</h2>
        <p>
          Information is used to respond to enquiries, understand project requirements and improve
          our services. This policy should be reviewed when contact, analytics and AI services are
          connected.
        </p>
        <h2>Contact</h2>
        <p>For privacy questions, call +91 8919917347 or +91 9666133370.</p>
      </div>
    </PlaceholderPage>
  ),
});
