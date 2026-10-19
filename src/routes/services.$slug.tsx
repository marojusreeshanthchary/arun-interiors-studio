import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/site";
import { services } from "@/lib/site-data";

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  return <ServiceDetail slug={slug} />;
}

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const s = services.find((x) => x.slug === params.slug);
    const title = `${s?.title ?? "Interior Design Service"} in Hyderabad — Arun Interiors`;
    const description =
      s?.short ?? "Residential and commercial interior designing and execution in Hyderabad.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/services/${params.slug}` }],
    };
  },
  component: ServiceDetailPage,
});
