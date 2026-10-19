import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calculator,
  Calendar,
  CheckCircle2,
  Compass,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import { useCMS } from "@/lib/cms-store";
import { buildWhatsAppUrl } from "@/lib/site-data";
import { PageHero } from "@/components/site";

export function Consultation() {
  const { siteSettings, services, projects, submitPublicEnquiry } = useCMS();
  const publishedServices = services.filter((s) => s.published);
  const publishedProjects = projects.filter((p) => p.published);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("Hyderabad");
  const [propertyType, setPropertyType] = useState("2 BHK Flat");
  const [serviceRequired, setServiceRequired] = useState("Complete Home Interiors");
  const [budgetRange, setBudgetRange] = useState("₹7–7.5 lakh (2 BHK Range)");
  const [preferredContactMethod, setPreferredContactMethod] = useState<
    "Phone Call" | "WhatsApp" | "Email"
  >("WhatsApp");
  const [projectMessage, setProjectMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const whatsappSummary = `Hello Arun Interiors,\n\nI would like to book a consultation:\n- Name: ${name || "Not entered"}\n- Phone: ${phone || "Not entered"}\n- Location: ${location}\n- Property Type: ${propertyType}\n- Service: ${serviceRequired}\n- Budget Range: ${budgetRange}\n- Preferred Contact: ${preferredContactMethod}\n- Notes: ${projectMessage || "Please schedule a site discussion."}`;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMessage("Please enter your full name and phone number.");
      return;
    }
    if (!consentAccepted) {
      setErrorMessage("Please confirm consent to be contacted by Arun Interiors.");
      return;
    }
    setSubmitting(true);
    setErrorMessage(null);
    try {
      await submitPublicEnquiry({
        fullName: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        projectLocation: location.trim() || "Hyderabad",
        propertyType,
        requiredServices: [serviceRequired],
        approxBudget: budgetRange,
        preferredContactMethod,
        message:
          projectMessage.trim() ||
          `Consultation request for ${propertyType} (${serviceRequired}) in ${location}.`,
        consentAccepted: true,
      });
      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Could not save online right now. Please use the WhatsApp or Call buttons below to connect immediately.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <PageHero
        eyebrow="Consultation & Site Visit"
        title="Book a Consultation with Arun Interiors"
        description="Submit your project details directly to our Manikonda, Hyderabad studio or send your brief on WhatsApp for a prompt discussion."
        image="/portfolio/extracted/photo-23.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
                    Direct Studio Booking
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-foreground">
                    Share your space & requirements
                  </h2>
                </div>
                <span className="rounded-md bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  {siteSettings.experienceYears} Years Experience
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="size-6 text-[#332A24]" />
                    <h3 className="font-display text-2xl font-semibold text-foreground">
                      Consultation Request Received
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Thank you, <strong className="text-foreground">{name}</strong>. Your enquiry has
                    been recorded in our studio system. Our team will reach out to you on{" "}
                    <strong className="text-foreground">{phone}</strong> via{" "}
                    {preferredContactMethod}.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappSummary, siteSettings.whatsappNumber)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-[#332A24] hover:bg-primary/90"
                    >
                      Also Send via WhatsApp
                      <ArrowRight className="size-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setProjectMessage("");
                      }}
                      className="rounded-md border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground hover:border-primary"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {errorMessage && (
                    <div className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-xs font-medium text-destructive">
                      {errorMessage}
                    </div>
                  )}

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-medium text-foreground">
                      Full Name *
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      />
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Phone / WhatsApp Number *
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      />
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Email Address
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      />
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Location / Area in Hyderabad *
                      <input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                        placeholder="e.g. Narsingi, Manikonda, Begumbazar, Balapur"
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      />
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Property Type *
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      >
                        <option>2 BHK Flat</option>
                        <option>3 BHK Flat</option>
                        <option>Independent 3 BHK Home</option>
                        <option>Villa</option>
                        <option>Commercial Showroom / Retail Shop</option>
                        <option>Office / Interior Renovation</option>
                      </select>
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Service Required *
                      <select
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      >
                        {publishedServices.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Approximate Budget Range
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      >
                        <option>₹7–7.5 lakh (2 BHK Flat Range)</option>
                        <option>₹9–10 lakh (3 BHK Flat Range)</option>
                        <option>₹10–12 lakh (Independent 3 BHK Range)</option>
                        <option>₹18–50 lakh (Villa Range)</option>
                        <option>Custom / Single Room / Commercial</option>
                      </select>
                    </label>
                    <label className="text-sm font-medium text-foreground">
                      Preferred Contact Method
                      <select
                        value={preferredContactMethod}
                        onChange={(e) =>
                          setPreferredContactMethod(
                            e.target.value as "Phone Call" | "WhatsApp" | "Email",
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Phone Call">Phone Call</option>
                        <option value="Email">Email</option>
                      </select>
                    </label>
                  </div>

                  <label className="mt-4 block text-sm font-medium text-foreground">
                    Project Message / Requirements
                    <textarea
                      value={projectMessage}
                      onChange={(e) => setProjectMessage(e.target.value)}
                      rows={4}
                      placeholder="Mention rooms to cover, modular kitchen layout, wardrobes, false ceiling, timeline, or floor plan availability..."
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm"
                    />
                  </label>

                  <label className="mt-4 flex items-start gap-2.5 text-xs text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="mt-0.5"
                    />
                    <span>
                      I agree to be contacted by Arun Interiors via phone, WhatsApp, or email
                      regarding my interior enquiry.
                    </span>
                  </label>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-[#332A24] hover:bg-primary/90 disabled:opacity-50"
                    >
                      <Calendar className="size-4" />
                      {submitting ? "Submitting Consultation..." : "Book Consultation Online"}
                    </button>
                    <a
                      href={buildWhatsAppUrl(whatsappSummary, siteSettings.whatsappNumber)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:border-primary"
                    >
                      <MessageSquare className="size-4" />
                      Send via WhatsApp
                    </a>
                  </div>
                </>
              )}
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-border bg-card p-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
                Direct Contact
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                Speak with {siteSettings.brand}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Prefer an immediate conversation? Call our Manikonda, Hyderabad office directly for
                residential and commercial execution enquiries.
              </p>
              <div className="mt-5 space-y-2.5 text-sm">
                <a
                  href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between rounded-md border border-border bg-background px-4 py-3 font-semibold text-foreground hover:border-primary"
                >
                  <span>Primary: {siteSettings.phonePrimary}</span>
                  <Phone className="size-4 text-[#332A24]" />
                </a>
                <a
                  href={`tel:${siteSettings.phoneSecondary.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between rounded-md border border-border bg-background px-4 py-3 font-semibold text-foreground hover:border-primary"
                >
                  <span>Secondary: {siteSettings.phoneSecondary}</span>
                  <Phone className="size-4 text-[#332A24]" />
                </a>
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="block rounded-md border border-border bg-background px-4 py-3 font-medium text-muted-foreground hover:border-primary hover:text-foreground"
                >
                  {siteSettings.email}
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-display text-2xl font-semibold text-foreground">
                Documented Portfolio References
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Mention any project number below if you want similar finishes or carpentry details:
              </p>
              <div className="mt-4 space-y-2.5">
                {publishedProjects.map((p) => (
                  <Link
                    key={p.slug}
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="block rounded-md border border-border bg-background p-3 transition-colors hover:border-primary"
                  >
                    <p className="text-xs font-semibold text-[#332A24]">
                      Project #{p.number} · {p.location}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">{p.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export function Estimator() {
  const { siteSettings, services, pricingPackages } = useCMS();
  const publishedServices = services.filter((s) => s.published);
  const publishedPackages = pricingPackages.filter((p) => p.published);

  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Modular Kitchens",
    "Wardrobes",
    "False Ceiling",
  ]);
  const [spaceType, setSpaceType] = useState("2 BHK flat/apartment interiors");
  const [location, setLocation] = useState("Hyderabad");
  const [notes, setNotes] = useState("");

  function toggleService(title: string) {
    setSelectedServices((current) =>
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
    );
  }

  const summary = `Hello Arun Interiors,\n\nI would like a project estimate:\n- Space Type: ${spaceType}\n- Location: ${location}\n- Selected Scope: ${selectedServices.join(", ") || "To be discussed"}\n- Notes: ${notes || "Please share consultation availability."}`;

  return (
    <main>
      <PageHero
        eyebrow="Scope & Budget Planner"
        title="Plan Your Interior Scope & Indicative Budget"
        description="Review Arun Interiors' indicative starting ranges for 2 BHK, 3 BHK, independent houses, and villas, then build your custom service checklist."
        image="/portfolio/extracted/photo-08.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {publishedPackages.length > 0 && (
          <div className="mb-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
              Indicative Starting Budgets
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">
              Transparent Starting Ranges by Property Type
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Final pricing depends on site measurements, material selection (laminate, acrylic,
              profile glass), hardware, and scope.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {publishedPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#332A24] uppercase">
                      Indicative Starting Range
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">
                      {pkg.propertyType}
                    </h3>
                    <p className="mt-2 text-xl font-bold text-[#332A24]">{pkg.startingBudget}</p>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Arun Interiors, I am interested in the ${pkg.propertyType} package (${pkg.startingBudget}).`,
                        siteSettings.whatsappNumber,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-xs font-semibold text-[#332A24] hover:bg-primary/90"
                    >
                      Enquire About Range
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 rounded-lg border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
              <Calculator className="size-4" /> Custom Scope Builder
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-foreground">
                Space Type
                <select
                  value={spaceType}
                  onChange={(e) => setSpaceType(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                >
                  <option>2 BHK flat/apartment interiors</option>
                  <option>3 BHK flat/apartment interiors</option>
                  <option>Independent 3 BHK home</option>
                  <option>Villas</option>
                  <option>Commercial Showroom / Jewellery Shop</option>
                  <option>Single Room / Kitchen Upgrade</option>
                </select>
              </label>
              <label className="text-sm font-medium text-foreground">
                Location in Hyderabad
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                />
              </label>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">
                Select Services to Include ({selectedServices.length} selected)
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {publishedServices.map((service) => {
                  const active = selectedServices.includes(service.title);
                  return (
                    <button
                      type="button"
                      key={service.slug}
                      onClick={() => toggleService(service.title)}
                      className={`rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        active
                          ? "border-primary bg-primary text-[#332A24]"
                          : "border-border bg-background text-foreground hover:border-primary"
                      }`}
                    >
                      {service.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block text-sm font-medium text-foreground">
              Additional Site Details
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Dimensions, preferred finishes, timeline, or floor plan notes"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </label>
          </div>

          <aside className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
              Scope Summary
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">
              Request Itemized Quote
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Interior budgets depend on site measurements, board/laminate selection, hardware, and
              scope. Send this checklist to Arun Interiors to schedule a measurement and itemized
              quote.
            </p>
            <div className="mt-6 rounded-md bg-background p-4 text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground">
              {summary}
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(summary, siteSettings.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-[#332A24] hover:bg-primary/90"
              >
                Send Scope via WhatsApp
                <ArrowRight className="size-4" />
              </a>
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:border-primary"
              >
                Book Full Consultation Online
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export function Visualizer() {
  const { siteSettings, projects } = useCMS();
  const publishedProjects = projects.filter((p) => p.published);
  const [selectedSlug, setSelectedSlug] = useState(
    publishedProjects[0]?.slug ?? "narsingi-2bhk-modular-interior",
  );
  const project =
    publishedProjects.find((item) => item.slug === selectedSlug) ?? publishedProjects[0];

  if (!project) return null;

  return (
    <main>
      <PageHero
        eyebrow="Portfolio Explorer"
        title="Explore Real Executed Spaces by Project"
        description="Compare documented kitchen, bedroom, ceiling, storage, and commercial work from the Arun Interiors Hyderabad portfolio."
        image={project.coverImage}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            {publishedProjects.map((item) => (
              <button
                type="button"
                key={item.slug}
                onClick={() => setSelectedSlug(item.slug)}
                className={`w-full rounded-md border p-4 text-left transition-colors ${
                  item.slug === project.slug
                    ? "border-primary bg-primary text-[#332A24]"
                    : "border-border bg-card text-foreground hover:border-primary"
                }`}
              >
                <p className="text-xs opacity-80">
                  Project #{item.number} · {item.location}
                </p>
                <p className="mt-1 font-display text-xl font-semibold">{item.title}</p>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
                Project #{project.number} · {project.type}
              </span>
              <span className="text-xs text-muted-foreground">{project.location}</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {project.details.map((item) => (
                <div
                  key={item}
                  className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-[#332A24]"
              >
                Open Project Detail
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hello Arun Interiors, I want to discuss a space similar to Project #${project.number} (${project.title}).`,
                  siteSettings.whatsappNumber,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
              >
                Discuss Similar Work
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function Studio() {
  const { projects, services } = useCMS();
  const publishedProjects = projects.filter((p) => p.published);
  const publishedServices = services.filter((s) => s.published);

  return (
    <main>
      <PageHero
        eyebrow="Design & Execution Studio"
        title="How Arun Interiors Plans and Executes Your Space"
        description="A practical overview of our software-planned factory modular production and turnkey interior execution across Hyderabad."
        image="/portfolio/extracted/photo-19.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
              <Compass className="size-4" /> Core Capabilities ({publishedServices.length})
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
              End-to-End Interior Works
            </h2>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {publishedServices.map((service) => (
                <Link
                  key={service.slug}
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="rounded-md border border-border bg-background p-3.5 transition-colors hover:border-primary"
                >
                  <p className="font-semibold text-foreground">{service.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {service.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
              <Sparkles className="size-4" /> Executed Portfolio ({publishedProjects.length})
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
              Documented Hyderabad Sites
            </h2>
            <div className="mt-6 space-y-3">
              {publishedProjects.map((project) => (
                <Link
                  key={project.slug}
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="block rounded-md border border-border bg-background p-4 transition-colors hover:border-primary"
                >
                  <p className="text-xs font-semibold text-[#332A24]">
                    Project #{project.number} · {project.location}
                  </p>
                  <p className="mt-1 font-semibold text-foreground">{project.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{project.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function Assistant() {
  const { siteSettings, projects, services } = useCMS();
  const publishedProjects = projects.filter((p) => p.published);
  const publishedServices = services.filter((s) => s.published);

  return (
    <main>
      <PageHero
        eyebrow="Quick Enquiry Guide"
        title="Find the Right Arun Interiors Service or Reference"
        description="Browse direct links to our Hyderabad project references, core services, and studio contact channels."
        image="/portfolio/extracted/photo-35.jpg"
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#332A24] uppercase">
            <MessageSquare className="size-4" /> Studio Contact & Quick Links
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a
              href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, "")}`}
              className="rounded-md border border-border bg-background p-4 hover:border-primary"
            >
              <p className="text-xs text-muted-foreground">Call Primary</p>
              <p className="mt-1 font-semibold text-foreground">{siteSettings.phonePrimary}</p>
            </a>
            <a
              href={`tel:${siteSettings.phoneSecondary.replace(/\s+/g, "")}`}
              className="rounded-md border border-border bg-background p-4 hover:border-primary"
            >
              <p className="text-xs text-muted-foreground">Call Secondary</p>
              <p className="mt-1 font-semibold text-foreground">{siteSettings.phoneSecondary}</p>
            </a>
          </div>

          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">
            Services ({publishedServices.length})
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {publishedServices.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="rounded-md border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground hover:border-primary"
              >
                {s.title}
              </Link>
            ))}
          </div>

          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">
            Projects ({publishedProjects.length})
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {publishedProjects.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="rounded-md border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground hover:border-primary"
              >
                Project #{p.number}: {p.location}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
