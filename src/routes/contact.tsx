import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe2, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site";
import { contact } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Arun Interiors — Hyderabad" },
      {
        name: "description",
        content: "Contact Arun Interiors for interior designing and execution in Hyderabad.",
      },
      { property: "og:title", content: "Contact Arun Interiors" },
      { property: "og:description", content: "Start your interior project in Hyderabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Start your project with Arun Interiors."
        text="Interior Designing & Execution in Hyderabad, Telangana."
      />
      <section className="section">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Contact Arun Interiors</p>
            <h2 className="mt-4 font-display text-4xl">Hyderabad, Telangana, India</h2>
            <div className="mt-6 grid gap-3 text-muted-foreground">
              <a href="tel:+918919917347" className="inline-flex items-center gap-3">
                <Phone className="size-4" />
                {contact.phonePrimary}
              </a>
              <a href="tel:+919666133370" className="inline-flex items-center gap-3">
                <Phone className="size-4" />
                {contact.phoneSecondary}
              </a>
              <a href="https://www.aruninteriors.co.in" className="inline-flex items-center gap-3">
                <Globe2 className="size-4" />
                {contact.website}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="https://wa.me/918919917347">
                  <MessageCircle /> WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="tel:+918919917347">
                  <Phone /> Call
                </a>
              </Button>
            </div>
          </div>
          <div className="border border-border bg-secondary p-8">
            <h2 className="font-display text-3xl">Tell us about your space</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Share your property type, Hyderabad location and interior requirements through the
              existing project brief.
            </p>
            <Button asChild className="mt-8">
              <Link to="/book-consultation">
                Start your project <ArrowRight />
              </Link>
            </Button>
            <div className="mt-10 flex aspect-video items-center justify-center border border-dashed border-border bg-background px-6 text-center text-sm text-muted-foreground">
              Hyderabad studio location — map address to be provided
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
