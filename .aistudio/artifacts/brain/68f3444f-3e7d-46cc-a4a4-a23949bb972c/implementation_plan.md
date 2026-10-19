# Portfolio Photography Extraction & Interactive Gallery Integration

Extract the original interior and commercial execution photographs from the uploaded Arun Interiors portfolio document and integrate them across all website hero banners, project cards, multi-image project detail galleries, and a categorized full-screen lightbox gallery.

### User Review & Critical Decisions

> [!IMPORTANT]
> Please review the confirmed integration scope and organization strategy below. Click **Proceed** to extract the portfolio images and update the website.

- **Confirmed Decision 1 (Site-Wide Placement)**: Original portfolio photographs will be integrated across all website surfaces—including homepage and service page heroes, project archive cards, multi-photo project detail pages, the main gallery page, and footer/preview showcases—replacing any broken external proxy links.
- **Confirmed Decision 2 (Project & Room Category Organization)**: Photographs will be mapped to their corresponding documented projects (Projects 01–07) and tagged by room/execution category (_All_, _Modular Kitchens_, _Wardrobes & Storage_, _Bedrooms_, _Living, TV & Partitions_, _False Ceiling & Lighting_, and _Commercial Interiors_) with interactive filter tabs.
- **Confirmed Decision 3 (Full-Screen Lightbox Viewer)**: Clicking any photograph in the gallery or on a project detail page will open an unobstructed full-screen lightbox modal featuring zoom toggle, keyboard/button next & previous navigation, image counter, project attribution link, and caption metadata.

---

### 1. Overview & Core Concept

- **What It Does**: Transforms the Arun Interiors website into a complete, self-contained visual archive powered by the studio's real site photography. Visitors can explore completed work in Hyderabad across residential 2BHK flats, independent houses, and commercial retail spaces without encountering missing or broken images.
- **Target Audience / Persona**: Homeowners, apartment buyers, and commercial shop owners in Hyderabad evaluating Arun Interiors' craftsmanship, material finishes (acrylic, marble-finish laminate, walnut veneer, CNC jali, backlit glass), and execution quality before booking a consultation.
- **Key Value**: Establishes immediate visual trust by pairing every documented project specification and cost benchmark with authentic, multi-angle photographs of the executed kitchens, wardrobes, false ceilings, puja units, TV units, and commercial counters.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Homepage & Service Exploration**: Visitors land on a high-impact hero banner showcasing real executed work, browse featured projects with authentic cover photography, and preview a curated selection of gallery highlights.
  2. **Categorized Gallery Filtering**: On the Gallery page, visitors switch between clean single-line category filter tabs (_All Work_, _Modular Kitchens_, _Wardrobes & Storage_, _Bedrooms_, _Living & Partitions_, _False Ceilings_, _Commercial_) to dynamically filter the photography grid and see item counts per category.
  3. **Multi-Angle Project Inspection**: On any Project Detail page, visitors view the primary hero photograph alongside a complete multi-photo project gallery showing every documented room, cabinet detail, and finish from that site.
  4. **Full-Screen Lightbox & Zoom**: Clicking any photo tile opens a high-contrast full-screen lightbox (`#050505` backdrop) where users can cycle through images via on-screen controls or arrow keys (`←` / `→`), toggle magnification zoom, view the associated project title and room category, or jump directly to the full project specification page.

- **Visual Identity & Theme**:
  - _Aesthetic Direction_: Warm architectural monograph and editorial photography showcase. Media-first presentation lets the woodwork, warm cove lighting, and stone textures stand as the primary visual focal points.
  - _Color Palette & Mood_: Disciplined 60-30-10 warm editorial palette using the existing design tokens:
    - **60% Dominant Neutral Canvas**: Warm alabaster paper (`--background: oklch(0.985 0.004 80)`) and soft stone secondary sections (`--secondary: oklch(0.945 0.013 72)`).
    - **30% Structural Surfaces & Framing**: Deep espresso charcoal (`--foreground: oklch(0.20 0.014 48)`) for high-contrast media sections and lightbox framing, paired with subtle warm hairline borders (`--border: oklch(0.84 0.022 67)`).
    - **10% Focal Accent**: Burnished terracotta-bronze (`--accent: oklch(0.52 0.105 39)`) and warm antique gold reserved for active filter states, primary CTAs, and interactive focus rings.
  - _Typography & Hierarchy_:
    - **Display Face**: `Cormorant Garamond` for editorial headlines, project titles, and section headers with `text-wrap: balance` to prevent orphan words.
    - **Body & UI Controls**: `Manrope` for crisp body copy (65ch–75ch measure), single-line interactive filter buttons (`whitespace-nowrap shrink-0`), and tabular numerals (`tabular-nums`) for image counters and project indices.
    - **Zero-Pill Metadata Discipline**: Room categories, project numbers, and locations on photo cards are rendered as quiet, unboxed inline text separated by typographic middle dots (`Project 05 · Modular Kitchens · Maruthi Nagar`), never wrapped in static pill badges.
  - _Component Styling & Layout_:
    - **Bento & Aspect-Ratio Grid**: Featured project cards use a balanced 2-column layout with `aspect-[16/10]` and `aspect-[4/3]` containers, generous `24px` (`gap-6`) grid spacing, and single-level elevation.
    - **Measured Scrims**: All hero banners use a calibrated gradient overlay (`from-foreground/90 via-foreground/45 to-foreground/10`) to guarantee WCAG AA 4.5:1 text contrast over bright interior photography.

- **Interactive Feedback & Motion**:
  - Smooth `cubic-bezier(0.16, 1, 0.3, 1)` image hover scale (`group-hover:scale-[1.02]`) using compositor-only `transform` and `opacity` properties.
  - Instant (<150ms) category tab filtering and keyboard-accessible lightbox controls (`Escape` to close, `ArrowLeft`/`ArrowRight` to navigate, click or button to toggle `1x` / `1.75x` zoom).
  - Resilient image fallback handling so every media slot degrades gracefully if an asset is ever unavailable.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Self-Contained Local Portfolio Assets vs. External Proxy URLs**
  - _Chosen Approach_: Store all extracted portfolio photographs locally as static assets served directly by the application and mapped through a central portfolio catalog.
  - _Why_: Eliminates the broken `/__l5e/assets-v1/...` external proxy dependency so every image loads reliably in development, preview, and production builds.
  - _Alternatives Considered_: Keeping proxy references with fallback placeholders was rejected because visitors need to see the real executed work from the uploaded PDF.

- **Decision 2: Structured Project-and-Room Mapping**
  - _Chosen Approach_: Curate and map the extracted PDF photographs to both their specific Hyderabad project (Projects 01–07) and their functional room category (Kitchens, Wardrobes, Bedrooms, Living/TV Units, False Ceilings, Commercial).
  - _Why_: Allows visitors browsing a specific project (e.g., _Maruthi Nagar 2BHK_ or _Balapur 2BHK_) to see all related angles of that home, while visitors on the Gallery page can filter across all projects by room type (e.g., comparing all _Modular Kitchens_ or _Wardrobes_).
  - _Alternatives Considered_: Dumping all photos into an unlabeled grid was rejected because it loses project context and makes navigation overwhelming.

- **Decision 3: Unified Full-Screen Lightbox Component**
  - _Chosen Approach_: Build a reusable, accessible `PortfolioLightbox` component shared between the main Gallery page, the Homepage gallery preview, and individual Project Detail galleries.
  - _Why_: Provides a consistent, high-resolution inspection experience with zoom and next/previous cycling wherever a visitor clicks a photograph.

---

### 4. Technical Architecture & Data Strategy _(Technical Reference)_

- **Architecture & Component Diagram**:

```
┌───────────────────────────────────────────────────────────────────────────┐
│                   Central Portfolio Image Catalog & Data                  │
│  ┌───────────────────────────────┐     ┌───────────────────────────────┐  │
│  │  Extracted Portfolio Assets   │────▶│  Typed Gallery & Project Map  │  │
│  │  (Kitchens, Wardrobes, Beds,  │     │  (ID, Title, Category,        │  │
│  │   TV Units, Ceilings, Shop)   │     │   Project Slug, Description)  │  │
│  └───────────────────────────────┘     └───────────────┬───────────────┘  │
└────────────────────────────────────────────────────────┼──────────────────┘
                                                         │
           ┌─────────────────────────────────────────────┼───────────────────────────────────────────┐
           ▼                                             ▼                                           ▼
┌──────────────────────────────┐          ┌──────────────────────────────┐            ┌──────────────────────────────┐
│     Hero & Service Views     │          │    Project Archive & View    │            │    Categorized Gallery View  │
│  - HomePage Hero & Preview   │          │  - ProjectsPage Filter Grid  │            │  - Category Filter Tabs      │
│  - ServicesPage & Detail     │          │  - ProjectDetail Multi-Photo │            │  - Search & Count Header     │
│  - About & AI Studio Heroes  │          │    Site Gallery Grid         │            │  - Responsive Photo Grid     │
└──────────────────────────────┘          └──────────────┬───────────────┘            └──────────────┬───────────────┘
                                                         │                                           │
                                                         └─────────────────────┬─────────────────────┘
                                                                               ▼
                                                                ┌──────────────────────────────┐
                                                                │      PortfolioLightbox       │
                                                                │  - Fullscreen Modal Overlay  │
                                                                │  - Next / Prev & Key Nav     │
                                                                │  - 1x / 1.75x Zoom Toggle    │
                                                                │  - Project Deep-Link & Meta  │
                                                                └──────────────────────────────┘
```

- **Data Model & State**:
  - `PortfolioPhoto`: `{ id: string; src: string; title: string; category: RoomCategory; projectSlug: string; projectNumber: string; location: string; caption: string; }`
  - `Project`: Extended with `coverImage: string` and `galleryImages: PortfolioPhoto[]` so each of the 7 documented projects displays its authentic cover image on cards/heroes and a full multi-angle photo grid on its detail page.
  - `RoomCategory`: `"All" | "Modular Kitchens" | "Wardrobes & Storage" | "Bedrooms" | "Living & Partitions" | "False Ceilings" | "Commercial"`

- **Interactive Component & State Mapping**:
  - **Gallery Filter Bar**: Manages `activeCategory` (`RoomCategory`) and optional `searchQuery` state, dynamically filtering the displayed `PortfolioPhoto[]` list and updating the visible count (`tabular-nums`).
  - **Project Detail Gallery**: Renders all `PortfolioPhoto` items linked to that project's slug; clicking any image opens `PortfolioLightbox` initialized at that image's index within the project set.
  - **Lightbox State Machine**: Tracks `activeIndex: number | null` and `isZoomed: boolean`. Handles `ArrowRight` (next photo with wrap-around), `ArrowLeft` (previous photo with wrap-around), `Escape` (close modal and reset zoom), and zoom toggle button.
