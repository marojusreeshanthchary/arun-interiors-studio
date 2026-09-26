import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Globe2, ImagePlus, Menu, MessageCircle, Phone, Search, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts, contact, faqs, philosophy, projects, services, type Project } from "@/lib/site-data";
import logoAsset from "@/assets/arun/logo.asset.json";
import project01Asset from "@/assets/arun/project-01-kitchen.asset.json";
import project03Asset from "@/assets/arun/project-03-bedroom.asset.json";
import project04Asset from "@/assets/arun/project-04-kitchen.asset.json";
import project05Asset from "@/assets/arun/project-05-kitchen.asset.json";
import project06Asset from "@/assets/arun/project-06-kitchen.asset.json";
import project07ShopAsset from "@/assets/arun/project-07-shop.asset.json";
import project07CounterAsset from "@/assets/arun/project-07-counter.asset.json";

const projectImages = {
  project01: project01Asset.url,
  project03: project03Asset.url,
  project04: project04Asset.url,
  project05: project05Asset.url,
  project06: project06Asset.url,
  project07: project07ShopAsset.url,
};

const gallery = [
  { src: project01Asset.url, title: "Narsingi modular kitchen", route: "/projects/$slug", slug: "narsingi-2bhk-modular-interior" },
  { src: project04Asset.url, title: "Balapur acrylic kitchen", route: "/projects/$slug", slug: "balapur-independent-house-acrylic-interior" },
  { src: project05Asset.url, title: "Maruthi Nagar kitchen", route: "/projects/$slug", slug: "maruthi-nagar-2bhk-false-ceiling-interior" },
  { src: project06Asset.url, title: "Balapur marble-finish kitchen", route: "/projects/$slug", slug: "balapur-2bhk-full-interior" },
  { src: project07ShopAsset.url, title: "Raj Guru Gold shop interior", route: "/projects/$slug", slug: "raj-guru-gold-jewellery-shop" },
  { src: project07CounterAsset.url, title: "Raj Guru Gold cash counter", route: "/projects/$slug", slug: "raj-guru-gold-jewellery-shop" },
] as const;

const navLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Gallery", "/gallery"],
  ["Testimonials", "/testimonials"],
  ["Reviews", "/reviews"],
  ["AI Studio", "/ai-studio"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:flex sm:justify-between lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3 leading-none">
          <img src={logoAsset.url} alt="Arun Interiors logo" className="size-12 shrink-0 object-contain" />
          <span className="hidden min-w-0 min-[380px]:block"><span className="block truncate font-display text-lg uppercase tracking-[0.08em] sm:text-xl">Arun Interiors</span><span className="mt-1 block truncate text-[8px] uppercase tracking-[0.2em] text-muted-foreground sm:text-[9px] sm:tracking-[0.28em]">Interior Designing & Execution</span></span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex">
          {navLinks.map(([label, to]) => <Link key={to} to={to} activeProps={{ className: "text-accent" }} className="text-[11px] font-semibold uppercase tracking-[0.12em]">{label}</Link>)}
        </nav>
        <div className="hidden lg:block xl:ml-2"><Button asChild size="lg"><Link to="/contact">Start your project <ArrowRight /></Link></Button></div>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="min-h-11 min-w-11 xl:hidden" onClick={() => setOpen(true)}><Menu /></Button>
      </div>
    </header>
    {open && <div className="fixed inset-0 z-[70] overflow-y-auto bg-foreground text-background xl:hidden">
      <div className="grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-background/20 px-5">
        <span className="truncate font-display text-xl uppercase tracking-[0.08em]">Arun Interiors</span>
        <Button variant="ghost" size="icon" className="min-h-11 min-w-11 text-background hover:bg-background/10" onClick={() => setOpen(false)} aria-label="Close menu"><X /></Button>
      </div>
      <nav className="flex flex-col px-6 py-8">
        {navLinks.map(([label, to], i) => <Link key={to} to={to} onClick={() => setOpen(false)} className="border-b border-background/15 py-3 font-display text-2xl sm:text-3xl"><span className="mr-4 font-sans text-xs text-background/50">{String(i + 1).padStart(2, "0")}</span>{label}</Link>)}
        <Button asChild className="mt-8 bg-background text-foreground hover:bg-background/90"><Link to="/contact" onClick={() => setOpen(false)}>Start your project</Link></Button>
      </nav>
    </div>}
  </>;
}

export function SiteFooter() {
  return <footer className="bg-foreground pb-24 pt-16 text-background md:pb-10">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
      <div><img src={logoAsset.url} alt="Arun Interiors" className="h-24 w-24 object-contain invert" /><p className="mt-5 font-display text-3xl uppercase">Arun Interiors</p><p className="mt-4 max-w-sm text-sm leading-7 text-background/65">{contact.tagline}. Interior designing and execution in Hyderabad, Telangana.</p></div>
      <div><p className="eyebrow text-background/50">Contact</p><p className="mt-4 text-sm leading-7">{contact.location}<br/>{contact.phonePrimary}<br/>{contact.phoneSecondary}<br/>{contact.website}</p></div>
      <div><p className="eyebrow text-background/50">Explore</p><div className="mt-4 grid gap-2 text-sm"><Link to="/services">Services</Link><Link to="/projects">Projects</Link><Link to="/gallery">Gallery</Link><Link to="/ai-studio">AI Studio</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div></div>
    </div>
    <div className="mx-auto mt-12 max-w-7xl border-t border-background/15 px-5 pt-6 text-xs text-background/50 lg:px-8">© 2026 Arun Interiors. All rights reserved.</div>
  </footer>;
}

export function MobileActions() {
  return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background p-2 md:hidden"><Button asChild variant="outline" className="min-h-11"><a href="tel:+918919917347"><Phone /> Call</a></Button><Button asChild className="min-h-11"><a href="https://wa.me/918919917347"><MessageCircle /> WhatsApp</a></Button></div>;
}

export function PageHero({ eyebrow, title, text, image = project01Asset.url }: { eyebrow: string; title: string; text: string; image?: string }) {
  return <section className="relative min-h-[66vh] overflow-hidden bg-foreground text-background"><img src={image} alt="Arun Interiors portfolio work" className="absolute inset-0 h-full w-full object-cover opacity-55"/><div className="absolute inset-0 bg-linear-to-r from-foreground/90 via-foreground/45 to-foreground/10"/><div className="relative mx-auto flex min-h-[66vh] max-w-7xl items-end px-5 pb-16 pt-32 lg:px-8"><div className="max-w-3xl"><p className="eyebrow text-background/70">{eyebrow}</p><h1 className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl">{title}</h1><p className="mt-6 max-w-xl text-base leading-8 text-background/80 md:text-lg">{text}</p></div></div></section>;
}

export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="max-w-2xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{title}</h2>{text && <p className="mt-5 leading-7 text-muted-foreground">{text}</p>}</div>;
}

export function CTA() {
  return <section className="bg-accent px-5 py-20 text-accent-foreground"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow opacity-70">Start your project</p><h2 className="mt-4 max-w-2xl font-display text-4xl md:text-6xl">Let’s make your house into a dream home.</h2></div><Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90"><Link to="/contact">Discuss your project <ArrowRight/></Link></Button></div></section>;
}

export function HomePage() {
  return <main>
    <section className="relative min-h-[88vh] overflow-hidden bg-foreground text-background"><img src={project07ShopAsset.url} alt="Raj Guru Gold interior by Arun Interiors" width={2048} height={1152} className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-linear-to-r from-foreground/90 via-foreground/35 to-foreground/20"/><div className="relative mx-auto flex min-h-[88vh] max-w-7xl items-end px-5 pb-16 lg:px-8 lg:pb-24"><div className="min-w-0 max-w-4xl"><p className="eyebrow text-background/70">{contact.business} · Hyderabad</p><h1 className="mt-5 font-display text-5xl uppercase leading-[0.96] sm:text-6xl md:text-8xl">Arun Interiors</h1><p className="mt-6 max-w-2xl text-xl font-semibold uppercase leading-8 text-background/90 sm:text-2xl sm:leading-9">{contact.tagline}</p><p className="mt-3 max-w-xl text-base leading-7 text-background/75 sm:text-lg sm:leading-8">Interior Designing & Execution in Hyderabad, Telangana.</p><div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90"><Link to="/contact">Start your project <ArrowRight/></Link></Button><Button asChild variant="outline" size="lg" className="border-background/50 bg-transparent text-background hover:bg-background/10"><Link to="/projects">View our projects</Link></Button></div></div></div></section>
    <div className="border-b border-border bg-secondary"><div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-5 md:grid-cols-4 lg:px-8">{["Modern interiors","Traditional touch","Turnkey execution","Factory made interiors"].map(x=><div key={x} className="px-4 py-5 text-center text-xs font-semibold uppercase tracking-[0.12em]">{x}</div>)}</div></div>
    <section className="section"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-end lg:px-8"><SectionTitle eyebrow="About Arun Interiors" title="Interior designing and execution for Hyderabad homes and commercial spaces."/><div><p className="leading-8 text-muted-foreground">The Arun Interiors portfolio documents residential and commercial interiors across Hyderabad, including modular kitchens, wardrobes, TV units, false ceilings, jewellery-shop work and factory-made interior elements.</p><Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Meet Arun Interiors <ArrowRight className="size-4"/></Link></div></div></section>
    <section className="section bg-secondary"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Services" title="Modern interiors with useful execution details." text="Services reflect the documented portfolio scope: home interiors, kitchens, wardrobes, commercial interiors, turnkey execution and factory-made work."/><ServicesGrid /></div></section>
    <ProjectsSection />
    <GalleryPreview />
    <DesignPhilosophy />
    <ProcessSection />
    <AIStudioPreview />
    <EmptyStateSection eyebrow="Testimonials" title="Testimonials will be published after verification." text="No testimonials are being displayed yet because verified client quotes have not been provided." action="View testimonials" to="/testimonials" />
    <EmptyStateSection eyebrow="Reviews" title="Reviews will be added only when real reviews are available." text="The site does not show ratings, review counts or client praise without documented source material." action="View reviews" to="/reviews" />
    <section className="section"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8"><SectionTitle eyebrow="FAQ" title="Clear answers before the first conversation." text="Portfolio-backed information about Arun Interiors, services, costs and AI concept labelling."/><FAQList limit={4}/></div></section><CTA />
  </main>;
}

function ServicesGrid() {
  return <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-5">{services.map((s,i)=><Link key={s.slug} to="/services/$slug" params={{slug:s.slug}} className="group bg-background p-6 transition-colors hover:bg-accent hover:text-accent-foreground"><span className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-8 font-display text-2xl">{s.title}</h3><p className="mt-3 text-sm leading-6 opacity-75">{s.short}</p><ArrowRight className="mt-8 size-4 transition-transform group-hover:translate-x-1"/></Link>)}</div>;
}

function GalleryPreview() {
  return <section className="section bg-secondary"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex items-end justify-between gap-6"><SectionTitle eyebrow="Gallery preview" title="Real project photographs from the portfolio."/><Link to="/gallery" className="hidden items-center gap-2 text-sm font-semibold md:flex">Open gallery <ArrowRight className="size-4"/></Link></div><GalleryGrid limit={4}/></div></section>;
}

function DesignPhilosophy() {
  return <section className="section"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8"><SectionTitle eyebrow="Design philosophy" title="Modern interiors with a traditional touch." text="The portfolio positions Arun Interiors around peaceful home environments, modern interior design, space-saving planning and Indian architecture."/><div className="grid gap-px bg-border sm:grid-cols-2">{philosophy.map((x,i)=><div key={x} className="bg-secondary p-6"><span className="text-xs text-accent">{String(i + 1).padStart(2, "0")}</span><p className="mt-8 font-display text-2xl">{x}</p></div>)}</div></div></section>;
}

function ProcessSection() {
  return <section className="section bg-secondary"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Process" title="A public foundation for design, execution and handover." text="This process is intentionally kept high-level until the next credits add controlled enquiry handling and project management."/><div className="mt-12 grid gap-8 md:grid-cols-3 lg:grid-cols-6">{["Discuss","Measure","Plan","Design","Execute","Handover"].map((x,i)=><div key={x} className="border-t border-accent pt-4"><span className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><p className="mt-8 font-display text-xl">{x}</p></div>)}</div></div></section>;
}

function AIStudioPreview() {
  return <section className="section bg-foreground text-background"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8"><div><p className="eyebrow text-background/50">AI Studio</p><h2 className="mt-4 font-display text-5xl">Concept tools, clearly separated from completed work.</h2><p className="mt-5 max-w-lg leading-7 text-background/65">Use the visualizer, estimator and assistant for early planning only. Any generated result is labelled: AI-generated concept — for visualization only.</p><Button asChild className="mt-8 bg-background text-foreground hover:bg-background/90"><Link to="/ai-studio"><Sparkles/> Open AI Studio</Link></Button></div><img src={project04Asset.url} alt="Portfolio kitchen by Arun Interiors" loading="lazy" width={2048} height={1152} className="aspect-[4/3] w-full object-cover"/></div></section>;
}

function EmptyStateSection({ eyebrow, title, text, action, to }: { eyebrow: string; title: string; text: string; action: string; to: "/testimonials" | "/reviews" }) {
  return <section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="border border-dashed border-border bg-secondary p-8 md:p-12"><SectionTitle eyebrow={eyebrow} title={title} text={text}/><Button asChild variant="outline" className="mt-8"><Link to={to}>{action} <ArrowRight/></Link></Button></div></div></section>;
}

export function ProjectsSection() {
  return <section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex items-end justify-between gap-6"><SectionTitle eyebrow="Featured projects" title="Portfolio-documented project work."/><Link to="/projects" className="hidden items-center gap-2 text-sm font-semibold md:flex">All projects <ArrowRight className="size-4"/></Link></div><div className="mt-12 grid gap-6 md:grid-cols-2">{projects.slice(0,4).map((p,i)=><ProjectCard key={p.slug} project={p} featured={i===0}/>)}</div></div></section>;
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <Link to="/projects/$slug" params={{slug: project.slug}} className={featured ? "group md:row-span-2" : "group"}><div className="overflow-hidden"><img src={projectImages[project.image]} alt={`${project.publicName} by Arun Interiors`} loading="lazy" width={2048} height={1152} className={featured ? "h-full min-h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" : "aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"}/></div><div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-4"><div className="min-w-0"><p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Project {project.number} · {project.type}</p><h3 className="mt-1 truncate font-display text-2xl">{project.title}</h3><p className="mt-1 text-sm text-muted-foreground">{project.location}</p></div><ArrowRight className="size-5 shrink-0"/></div></Link>;
}

export function FAQList({ limit }: { limit?: number }) {
  return <div className="divide-y divide-border border-y border-border">{faqs.slice(0,limit).map(([q,a])=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">{q}<ChevronDown className="size-4 transition-transform group-open:rotate-180"/></summary><p className="max-w-xl pt-4 text-sm leading-7 text-muted-foreground">{a}</p></details>)}</div>;
}

export function ServicesPage() {
  return <main><PageHero eyebrow="Services" title="Interior designing and execution." text="A public service foundation based on Arun Interiors’ documented portfolio directions." image={project05Asset.url}/><section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><ServicesGrid /></div></section><CTA/></main>;
}

export function ServiceDetail({ slug }: { slug: string }) {
  const s=services.find(x=>x.slug===slug) ?? services[0];
  if (!s) return null;
  return <main><PageHero eyebrow="Service" title={s.title} text={s.short} image={slug.includes("commercial")?project07ShopAsset.url:slug.includes("kitchen")?project04Asset.url:project05Asset.url}/><section className="section"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.2fr_.8fr] lg:px-8"><div><SectionTitle eyebrow="Portfolio direction" title="Modern interiors, space-saving planning and execution detail."/><p className="mt-6 leading-8 text-muted-foreground">This service page reflects the current public foundation. Future credits can connect detailed CMS-controlled service copy, project visibility and enquiry flows without changing the public architecture.</p></div><div className="border-t border-accent pt-6"><h3 className="font-display text-2xl">Typical documented scope</h3><ul className="mt-6 grid gap-3 text-sm text-muted-foreground">{["Requirement discussion", "Site measurement", "Space planning", "Material and finish direction", "Factory-made elements where suitable", "Interior execution"].map(x=><li key={x}>— {x}</li>)}</ul><Button asChild className="mt-8"><Link to="/contact">Discuss your project <ArrowRight/></Link></Button></div></div></section><CTA/></main>;
}

export function ProjectsPage() {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All"); const categories=["All","2BHK flat","2BHK full interior","Commercial"];
  const shown=projects.filter(p=>(category==="All" || (category==="Commercial" ? p.type.toLowerCase().includes("jewellery") : p.type===category)) && (p.title+p.type+p.location+p.scope.join(" ")).toLowerCase().includes(query.toLowerCase()));
  return <main><PageHero eyebrow="Projects" title="Portfolio-based project archive." text="Initial public architecture for documented Arun Interiors work, with client-sensitive information kept out of the public view." image={project01Asset.url}/><section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="mb-10 flex flex-col justify-between gap-5 md:flex-row"><div className="flex flex-wrap gap-2">{categories.map(x=><Button key={x} size="sm" variant={category===x?"default":"outline"} onClick={()=>setCategory(x)}>{x}</Button>)}</div><label className="flex w-full max-w-md items-center gap-3 border-b border-foreground py-3"><Search className="size-4"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects, scope or areas" className="w-full bg-transparent text-sm outline-hidden"/></label></div><div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">{shown.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section></main>;
}

export function ProjectDetail({ slug }: { slug: string }) {
  const p=projects.find(x=>x.slug===slug) ?? projects[0];
  if (!p) return null;
  const related = projects.filter(project => project.slug !== p.slug).slice(0,3);
  return <main><PageHero eyebrow={`Project ${p.number} · ${p.type}`} title={p.title} text={p.summary} image={projectImages[p.image]}/><section className="section"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-3 lg:px-8"><aside><p className="eyebrow">Specifications</p><dl className="mt-6 grid gap-4 text-sm"><div><dt className="text-muted-foreground">Public name</dt><dd>{p.publicName}</dd></div><div><dt className="text-muted-foreground">Location</dt><dd>{p.location}</dd></div><div><dt className="text-muted-foreground">Project type</dt><dd>{p.type}</dd></div><div><dt className="text-muted-foreground">Portfolio cost</dt><dd>{p.cost}</dd></div><div><dt className="text-muted-foreground">Client identity</dt><dd>Held for CMS-controlled visibility</dd></div></dl></aside><div className="lg:col-span-2"><h2 className="font-display text-4xl">Project overview</h2><p className="mt-5 leading-8 text-muted-foreground">{p.summary}</p><h3 className="mt-10 font-display text-3xl">Scope</h3><div className="mt-5 flex flex-wrap gap-2">{p.scope.map(item=><span key={item} className="border border-border bg-secondary px-3 py-2 text-sm">{item}</span>)}</div><h3 className="mt-10 font-display text-3xl">Design details</h3><ul className="mt-5 grid gap-3 text-muted-foreground">{p.details.map(item=><li key={item}>— {item}</li>)}</ul></div></div></section><section className="bg-secondary py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Gallery" title="Portfolio images for this project." text="Images are taken from the uploaded Arun Interiors portfolio. Some source images were captured on phone and may show limited clarity."/><div className="mt-10 grid gap-6 md:grid-cols-2"><img src={projectImages[p.image]} alt={`${p.title} portfolio image`} className="aspect-[16/10] w-full object-cover"/>{p.slug==="raj-guru-gold-jewellery-shop" && <img src={project07CounterAsset.url} alt="Raj Guru Gold cash counter" className="aspect-[16/10] w-full object-cover"/>}</div></div></section><section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Related projects" title="More documented work."/><div className="mt-10 grid gap-8 md:grid-cols-3">{related.map(project=><ProjectCard key={project.slug} project={project}/>)}</div></div></section><CTA/></main>;
}

export function GalleryPage() {
  return <main><PageHero eyebrow="Gallery" title="Portfolio photography from Arun Interiors." text="A visual archive of documented work from the uploaded design portfolio." image={project05Asset.url}/><section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><GalleryGrid /></div></section><CTA/></main>;
}

function GalleryGrid({ limit }: { limit?: number }) {
  return <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{gallery.slice(0,limit).map(item=><Link key={`${item.title}-${item.src}`} to="/projects/$slug" params={{slug:item.slug}} className="group"><div className="overflow-hidden bg-secondary"><img src={item.src} alt={item.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"/></div><p className="mt-4 font-display text-2xl">{item.title}</p></Link>)}</div>;
}

export function AboutPage() {
  return <main><PageHero eyebrow="About" title="Arun Interiors, Hyderabad." text="Interior Designing & Execution, presented by Arun Interiors." image={project07CounterAsset.url}/><section className="section"><div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-2 lg:px-8"><SectionTitle eyebrow="Company background" title="We make your house into a dream home."/><div className="space-y-6 leading-8 text-muted-foreground"><p>Arun Interiors is documented in the portfolio as a Hyderabad-based interior designing and execution company. The portfolio presents design concepts and works from 2021–2023, alongside earlier portfolio positioning from 2010–2023.</p><p>The documented design concept is a mix of modern interiors with a traditional touch, improving the aesthetic of the home and creating a peaceful, calm environment through colour palette and space planning.</p></div></div></section><section className="bg-secondary py-20"><div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:px-8">{contact.leaders.map(person=><div key={person.name} className="border border-border bg-background p-8"><p className="eyebrow text-accent">Leadership</p><h2 className="mt-4 font-display text-4xl">{person.name}</h2><p className="mt-2 text-muted-foreground">{person.role}</p></div>)}</div></section><section className="section"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3 lg:px-8">{["Experience", "Residential Work", "Commercial Work", "Execution Capability"].map(title=><div key={title} className="border-t border-accent pt-5"><h2 className="font-display text-3xl">{title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Documented in the uploaded portfolio through 2BHK interiors, modular kitchens, wardrobes, TV units, false ceiling work, a jewellery shop interior and factory-made interior examples.</p></div>)}</div></section><DesignPhilosophy/><CTA/></main>;
}

export function TestimonialsPage() {
  return <main><PageHero eyebrow="Testimonials" title="Verified client stories will appear here." text="Arun Interiors will publish testimonials only after real approved content is available."/><section className="section"><div className="mx-auto max-w-4xl px-5"><EmptyPanel icon={<MessageCircle className="size-8"/>} title="No testimonials published yet" text="No placeholder testimonials, client quotes or invented names are shown on this website."/></div></section><CTA/></main>;
}

export function ReviewsPage() {
  return <main><PageHero eyebrow="Reviews" title="Real reviews only." text="Ratings and reviews will be added only when verified source material is provided."/><section className="section"><div className="mx-auto max-w-4xl px-5"><EmptyPanel icon={<Globe2 className="size-8"/>} title="No public reviews published yet" text="This page intentionally avoids fake ratings, review counts and review snippets."/></div></section><CTA/></main>;
}

function EmptyPanel({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <div className="border border-dashed border-border bg-secondary p-10 text-center"><div className="mx-auto grid size-16 place-items-center border border-border bg-background text-accent">{icon}</div><h2 className="mt-6 font-display text-4xl">{title}</h2><p className="mx-auto mt-4 max-w-xl leading-7 text-muted-foreground">{text}</p></div>;
}

export function AIStudioPage() {
  return <main><PageHero eyebrow="AI Studio" title="Plan with AI, then verify with a designer." text="Room visualizer, budget estimator and design assistant tools for early exploration only." image={project04Asset.url}/><section className="section"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Concept tools" title="AI-generated concept — for visualization only." text="AI outputs are not completed Arun Interiors projects and do not replace measurement, material selection or execution review."/><div className="mt-12 grid gap-6 md:grid-cols-3">{[["AI Room Visualizer","Upload a room photo and build an early concept brief.","/ai-interior-designer"],["AI Budget Estimator","Estimate an indicative planning range before a consultation.","/budget-estimator"],["AI Design Assistant","Ask planning questions with Hyderabad interior context.","/ai-assistant"]].map(([title,text,to])=><Link key={title} to={to as "/ai-interior-designer" | "/budget-estimator" | "/ai-assistant"} className="group border border-border bg-secondary p-8"><Sparkles className="size-8 text-accent"/><h2 className="mt-8 font-display text-3xl">{title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p><span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">Open tool <ArrowRight className="size-4 transition-transform group-hover:translate-x-1"/></span></Link>)}</div></div></section></main>;
}

export function FAQPage() {
  return <main><PageHero eyebrow="FAQ" title="Questions, answered." text="Source-aware answers for the public Arun Interiors foundation."/><section className="section"><div className="mx-auto max-w-3xl px-5"><FAQList/></div></section><CTA/></main>;
}

export function BlogPage() {
  return <main><PageHero eyebrow="Blog" title="Design notes from the Arun Interiors positioning." text="General educational articles based on documented design directions, not fabricated claims." image={project05Asset.url}/><section className="section"><div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3 lg:px-8">{blogPosts.map(p=><Link key={p.slug} to="/blog/$slug" params={{slug:p.slug}} className="border-t border-accent pt-5"><span className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{p.category}</span><h2 className="mt-8 font-display text-3xl">{p.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{p.excerpt}</p><ArrowRight className="mt-8 size-4"/></Link>)}</div></section></main>;
}

export function BlogDetail({ slug }: { slug: string }) {
  const p=blogPosts.find(x=>x.slug===slug) ?? blogPosts[0];
  if (!p) return null;
  return <main><PageHero eyebrow={p.category} title={p.title} text={p.excerpt} image={slug.includes("factory")?project01Asset.url:project05Asset.url}/><article className="mx-auto max-w-3xl px-5 py-20"><p className="font-display text-2xl leading-relaxed">Arun Interiors’ documented design direction combines modern interiors with a traditional touch.</p><div className="mt-10 space-y-8 leading-8 text-muted-foreground"><p>Good interiors begin with space use, storage, calm colour planning and execution detail. The portfolio highlights minimalist, Scandinavian, space-saving, Indian architecture and contemporary interior design influences.</p><h2 className="font-display text-3xl text-foreground">Plan before finishes</h2><p>For any home or commercial space, a clear scope keeps modular kitchen, wardrobe, TV unit, false ceiling and execution decisions aligned. This article is general information, not a project quote or completed-project claim.</p></div></article></main>;
}

export function PlaceholderPage({ title, eyebrow, children }: {title:string; eyebrow:string; children:ReactNode}) {
  return <main><PageHero eyebrow={eyebrow} title={title} text="Public information for Arun Interiors, Hyderabad."/><section className="section"><div className="mx-auto max-w-4xl px-5">{children}</div></section></main>;
}
