import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogDetail } from "@/components/site";
import { blogPosts } from "@/lib/site-data";
function BlogPostPage() {
  const { slug } = Route.useParams();
  return <BlogDetail slug={slug} />;
}

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    if (!blogPosts.some((p) => p.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const p = blogPosts.find((x) => x.slug === params.slug);
    const title = `${p?.title ?? "Interior Guide"} — The Arun Interiors`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: p?.excerpt ?? "Interior design guidance for Hyderabad homes.",
        },
        { property: "og:title", content: title },
        { property: "og:description", content: p?.excerpt ?? "Interior design guidance." },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: BlogPostPage,
});
