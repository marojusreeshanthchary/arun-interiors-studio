import { createFileRoute } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/site";
import { projects } from "@/lib/site-data";

function ProjectDetailPage() {
  const { slug } = Route.useParams();
  return <ProjectDetail slug={slug} />;
}

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const p = projects.find((x) => x.slug === params.slug);
    const title = `${p?.title ?? "Interior Project"} — Arun Interiors Hyderabad`;
    const description =
      p?.summary ?? "A documented Arun Interiors residential or commercial project in Hyderabad.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
    };
  },
  component: ProjectDetailPage,
});
