import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/components/admin-dashboard";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Studio Admin & CMS — Arun Interiors" },
      {
        name: "description",
        content: "Protected studio operations, CRM, and content management dashboard.",
      },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Studio Admin — Arun Interiors" },
      {
        property: "og:description",
        content: "Private studio operations and content management dashboard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});
