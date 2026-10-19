export interface SiteSettingsData {
  brand: string;
  tagline: string;
  description: string;
  experienceYears: number;
  email: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  address: string;
  website: string;
  instagramUrl: string;
  facebookUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutStory: string;
  chairpersonName: string;
  chairpersonRole: string;
  chairpersonBio: string;
  ceoName: string;
  ceoRole: string;
  ceoBio: string;
  showPricingSection: boolean;
  showTestimonialsSection: boolean;
  showClientNames: boolean;
  showProjectCosts: boolean;
  published: boolean;
}

export const defaultSiteSettings: SiteSettingsData = {
  brand: "Arun Interiors",
  tagline: "WE MAKE YOUR HOUSE INTO A DREAM HOME",
  description: "Interior Designing & Execution in Hyderabad, Telangana.",
  experienceYears: 12,
  email: "thearuninteriors@gmail.com",
  phonePrimary: "+91 8919917347",
  phoneSecondary: "+91 9666133370",
  whatsappNumber: "918919917347",
  address: "#8-1-68/A/97, Vinayak Nagar, Manikonda, Hyderabad-08.",
  website: "https://www.aruninteriors.co.in",
  instagramUrl: "https://www.instagram.com/arun_interiors__/",
  facebookUrl: "https://www.facebook.com/share/1N5N7dZouA/",
  heroTitle: "WE MAKE YOUR HOUSE INTO A DREAM HOME",
  heroSubtitle:
    "Thoughtfully designed interiors, intelligent space planning, and professional execution for homes and commercial spaces in Hyderabad.",
  heroImage: "/portfolio/extracted/photo-18.jpg",
  aboutStory:
    "Arun Interiors helps homeowners and businesses across Hyderabad with complete interior design and execution. We specialize in luxury and space-saving, user-friendly designs. Through our adaptive work method and skilled team, we deliver practical, well-finished interior solutions with a primary focus on timely delivery. Our colour combinations create contemporary, welcoming themes, and we continuously explore new materials and design concepts so every client has a versatile range of options.",
  chairpersonName: "Arun Kumar",
  chairpersonRole: "Chair Person",
  chairpersonBio:
    "Graduated in interior designing from Lakotia Institute of Designing and has been working in the interior design industry for approximately a decade.",
  ceoName: "Sampath Kumar",
  ceoRole: "CEO",
  ceoBio:
    "Graduated in civil engineering from CMRTC, Hyderabad, and has been involved in residential and commercial interior execution work since 2018.",
  showPricingSection: true,
  showTestimonialsSection: false,
  showClientNames: false,
  showProjectCosts: false,
  published: true,
};

export const contact = {
  brand: defaultSiteSettings.brand,
  legalBrand: "ARUN INTERIORS",
  tagline: defaultSiteSettings.tagline,
  business: "Interior Designing & Execution",
  location: "Hyderabad, Telangana, India",
  address: defaultSiteSettings.address,
  email: defaultSiteSettings.email,
  website: "www.aruninteriors.co.in",
  websiteUrl: defaultSiteSettings.website,
  existingWebsiteUrl: "https://arun-interiors-studio.lovable.app/",
  phonePrimary: defaultSiteSettings.phonePrimary,
  phoneSecondary: defaultSiteSettings.phoneSecondary,
  whatsappNumber: defaultSiteSettings.whatsappNumber,
  instagramUrl: defaultSiteSettings.instagramUrl,
  facebookUrl: defaultSiteSettings.facebookUrl,
  experienceYears: defaultSiteSettings.experienceYears,
  leaders: [
    {
      name: defaultSiteSettings.chairpersonName,
      role: defaultSiteSettings.chairpersonRole,
      bio: defaultSiteSettings.chairpersonBio,
    },
    {
      name: defaultSiteSettings.ceoName,
      role: defaultSiteSettings.ceoRole,
      bio: defaultSiteSettings.ceoBio,
    },
  ],
};

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  galleryImages: string[];
  displayOrder: number;
  ctaText: string;
  published: boolean;
}

export const defaultServices: ServiceRecord[] = [
  {
    id: "complete-home-interiors",
    slug: "complete-home-interiors",
    title: "Complete Home Interiors",
    shortDescription:
      "End-to-end residential interior design and execution for 2 BHK, 3 BHK flats, independent homes, and villas in Hyderabad.",
    fullDescription:
      "Comprehensive room-by-room planning, material selection, modular woodwork, false ceiling, lighting, and coordinated execution tailored around family comfort and daily routines.",
    mainImage: "/portfolio/extracted/photo-18.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-18.jpg",
      "/portfolio/extracted/photo-01.jpg",
      "/portfolio/extracted/photo-24.jpg",
    ],
    displayOrder: 1,
    ctaText: "Enquire About Home Interiors",
    published: true,
  },
  {
    id: "3d-interior-designing-planning",
    slug: "3d-interior-designing-planning",
    title: "3D Interior Designing and Planning",
    shortDescription:
      "Detailed space planning, furniture layouts, and software-prepared 3D visualizations prior to production.",
    fullDescription:
      "Designs are prepared using professional design software to align dimensions, colour combinations, storage zones, and machine-based modular production before site work begins.",
    mainImage: "/portfolio/extracted/photo-29.jpg",
    galleryImages: ["/portfolio/extracted/photo-29.jpg", "/portfolio/extracted/photo-09.jpg"],
    displayOrder: 2,
    ctaText: "Plan Your Layout",
    published: true,
  },
  {
    id: "false-ceiling",
    slug: "false-ceiling",
    title: "False Ceiling",
    shortDescription:
      "Recessed gypsum ceilings, cove lighting profiles, wooden rafters, and metal-glass ceiling accents.",
    fullDescription:
      "Architectural ceiling designs executed with warm cove lighting, recessed spotlights, and material combinations including gypsum, laminate rafters, wallpaper, and profile glass.",
    mainImage: "/portfolio/extracted/photo-20.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-20.jpg",
      "/portfolio/extracted/photo-29.jpg",
      "/portfolio/extracted/photo-38.jpg",
    ],
    displayOrder: 3,
    ctaText: "Discuss Ceiling Design",
    published: true,
  },
  {
    id: "electrical-lighting-work",
    slug: "electrical-lighting-work",
    title: "Electrical and Lighting Work",
    shortDescription:
      "Coordinated electrical point planning, ambient cove lighting, profile cabinet lights, and pendant fixtures.",
    fullDescription:
      "Thoughtful lighting layouts for living rooms, kitchens, mandir niches, backlit mirrors, and commercial display counters that highlight woodwork and create a calm home atmosphere.",
    mainImage: "/portfolio/extracted/photo-13.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-13.jpg",
      "/portfolio/extracted/photo-20.jpg",
      "/portfolio/extracted/photo-39.jpg",
    ],
    displayOrder: 4,
    ctaText: "Enquire About Lighting",
    published: true,
  },
  {
    id: "painting-textured-painting",
    slug: "painting-textured-painting",
    title: "Painting and Textured Painting",
    shortDescription:
      "Contemporary colour combinations, smooth wall finishes, and accent wall textures for residential and commercial interiors.",
    fullDescription:
      "Curated colour palettes and textured finishes that complement wood grains, laminate tones, and room lighting to create welcoming, harmonious interiors.",
    mainImage: "/portfolio/extracted/photo-16.jpg",
    galleryImages: ["/portfolio/extracted/photo-16.jpg", "/portfolio/extracted/photo-30.jpg"],
    displayOrder: 5,
    ctaText: "Explore Wall Finishes",
    published: true,
  },
  {
    id: "modular-kitchen",
    slug: "modular-kitchen",
    title: "Modular Kitchen",
    shortDescription:
      "Ergonomic modular, traditional, and factory-made kitchens planned around an efficient kitchen work triangle.",
    fullDescription:
      "Planned around a functional kitchen work triangle for effortless movement between cooking, washing, and storage zones. Available in high-gloss acrylic, marble-finish laminate, dual-tone finishes, tandem baskets, tall appliance units, and profile glass shutters.",
    mainImage: "/portfolio/extracted/photo-17.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-17.jpg",
      "/portfolio/extracted/photo-01.jpg",
      "/portfolio/extracted/photo-24.jpg",
      "/portfolio/extracted/photo-31.jpg",
    ],
    displayOrder: 6,
    ctaText: "Plan Your Modular Kitchen",
    published: true,
  },
  {
    id: "wardrobes",
    slug: "wardrobes",
    title: "Wardrobes",
    shortDescription:
      "Floor-to-ceiling sliding and openable wardrobes with loft storage, dressing mirrors, and internal organizers.",
    fullDescription:
      "Space-saving bedroom wardrobes crafted with sliding or hinged shutters, integrated dressing storage, study corners, and durable laminate or acrylic finishes.",
    mainImage: "/portfolio/extracted/photo-23.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-23.jpg",
      "/portfolio/extracted/photo-22.jpg",
      "/portfolio/extracted/photo-06.jpg",
    ],
    displayOrder: 7,
    ctaText: "Design Your Wardrobe",
    published: true,
  },
  {
    id: "tv-units",
    slug: "tv-units",
    title: "TV Units",
    shortDescription:
      "Floating entertainment consoles, fluted wall panels, charcoal stone backing, and backlit display shelves.",
    fullDescription:
      "Clean, functional living room TV units combining concealed wire management, drawer storage, fluted slat panelling, and warm display lighting.",
    mainImage: "/portfolio/extracted/photo-09.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-09.jpg",
      "/portfolio/extracted/photo-10.jpg",
      "/portfolio/extracted/photo-11.jpg",
      "/portfolio/extracted/photo-12.jpg",
    ],
    displayOrder: 8,
    ctaText: "Enquire About TV Units",
    published: true,
  },
  {
    id: "crockery-units",
    slug: "crockery-units",
    title: "Crockery Units",
    shortDescription:
      "Dining sideboards and tall crockery cabinets with black or rose-gold aluminium profile glass doors.",
    fullDescription:
      "Custom dining and kitchen crockery units featuring tinted or fluted glass profile shutters, internal spotlighting, and lower cutlery drawers.",
    mainImage: "/portfolio/extracted/photo-07.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-07.jpg",
      "/portfolio/extracted/photo-27.jpg",
      "/portfolio/extracted/photo-35.jpg",
    ],
    displayOrder: 9,
    ctaText: "Enquire About Crockery Units",
    published: true,
  },
  {
    id: "partitions",
    slug: "partitions",
    title: "Partitions",
    shortDescription:
      "Living-dining dividers, breakfast counter partitions, and display shelving that define zones without blocking light.",
    fullDescription:
      "Architectural room dividers, island counters, and open-shelf partitions that separate foyers, living areas, and dining spaces while maintaining openness.",
    mainImage: "/portfolio/extracted/photo-28.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-28.jpg",
      "/portfolio/extracted/photo-03.jpg",
      "/portfolio/extracted/photo-21.jpg",
    ],
    displayOrder: 10,
    ctaText: "Discuss Room Partitions",
    published: true,
  },
  {
    id: "curtains-window-blinds",
    slug: "curtains-window-blinds",
    title: "Curtains and Window Blinds",
    shortDescription:
      "Drapery tracks, pelmets, and window blind solutions coordinated with room upholstery and wall palettes.",
    fullDescription:
      "Window treatments selected to complement bedroom headboards, living room seating, and natural daylight control across apartments and independent homes.",
    mainImage: "/portfolio/extracted/photo-15.jpg",
    galleryImages: ["/portfolio/extracted/photo-15.jpg", "/portfolio/extracted/photo-33.jpg"],
    displayOrder: 11,
    ctaText: "Enquire About Window Styling",
    published: true,
  },
  {
    id: "modern-sofas",
    slug: "modern-sofas",
    title: "Modern Sofas",
    shortDescription:
      "Custom living room seating, lounge sofas, and bedroom low-seating tailored to your room proportions.",
    fullDescription:
      "Comfortable, space-conscious seating and upholstered furniture designed to match the room layout, circulation flow, and colour theme.",
    mainImage: "/portfolio/extracted/photo-30.jpg",
    galleryImages: ["/portfolio/extracted/photo-30.jpg", "/portfolio/extracted/photo-14.jpg"],
    displayOrder: 12,
    ctaText: "Enquire About Custom Seating",
    published: true,
  },
  {
    id: "wallpaper-wall-decorative-items",
    slug: "wallpaper-wall-decorative-items",
    title: "Wallpaper and Wall Decorative Items",
    shortDescription:
      "Feature wallpapers, charcoal sheets, fluted panels, backlit mandir glass, and decorative wall niches.",
    fullDescription:
      "Accent wall treatments combining textured panels, wallpaper, stone-finish laminates, and recessed lighting niches for living rooms, bedrooms, and puja spaces.",
    mainImage: "/portfolio/extracted/photo-05.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-05.jpg",
      "/portfolio/extracted/photo-10.jpg",
      "/portfolio/extracted/photo-14.jpg",
    ],
    displayOrder: 13,
    ctaText: "Explore Wall Treatments",
    published: true,
  },
  {
    id: "deep-cleaning-handover",
    slug: "deep-cleaning-handover",
    title: "Deep Cleaning and Handover",
    shortDescription:
      "Thorough post-execution site cleaning and chemical wash before final handover so your home is move-in ready.",
    fullDescription:
      "Every completed interior project undergoes careful post-installation cleaning and chemical wash prior to handover, removing site dust and leaving cabinets, counters, and floors ready for occupancy.",
    mainImage: "/portfolio/extracted/photo-21.jpg",
    galleryImages: ["/portfolio/extracted/photo-21.jpg", "/portfolio/extracted/photo-18.jpg"],
    displayOrder: 14,
    ctaText: "Ask About Turnkey Handover",
    published: true,
  },
  {
    id: "interior-renovations",
    slug: "interior-renovations",
    title: "Interior Renovations",
    shortDescription:
      "Kitchen upgrades, wardrobe replacements, ceiling modernization, and full-home interior makeovers.",
    fullDescription:
      "Structured renovation planning and execution for existing apartments, independent houses, and retail spaces looking to modernize storage, lighting, and finishes.",
    mainImage: "/portfolio/extracted/photo-32.jpg",
    galleryImages: ["/portfolio/extracted/photo-32.jpg", "/portfolio/extracted/photo-25.jpg"],
    displayOrder: 15,
    ctaText: "Discuss a Renovation",
    published: true,
  },
  {
    id: "commercial-interiors",
    slug: "commercial-interiors",
    title: "Commercial Interiors",
    shortDescription:
      "Retail showrooms, jewellery shops, cash counters, backlit display niches, ACP frontage, and signage.",
    fullDescription:
      "Complete commercial interior design and execution including customer-facing display counters, spotlit showcase niches, false ceiling beams, exterior ACP cladding, and backlit signage boards.",
    mainImage: "/portfolio/extracted/photo-38.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-38.jpg",
      "/portfolio/extracted/photo-36.jpg",
      "/portfolio/extracted/photo-37.jpg",
      "/portfolio/extracted/photo-39.jpg",
      "/portfolio/extracted/photo-40.jpg",
    ],
    displayOrder: 16,
    ctaText: "Enquire About Commercial Work",
    published: true,
  },
];

export const services = defaultServices.map((s) => ({
  slug: s.slug,
  title: s.title,
  short: s.shortDescription,
}));

export type PortfolioCategory =
  | "Modular Kitchens"
  | "Living Rooms"
  | "Bedrooms"
  | "Wardrobes"
  | "TV Units"
  | "Dining Areas"
  | "False Ceilings"
  | "Commercial Interiors"
  | "Factory-Made Furniture";

export const portfolioCategories: PortfolioCategory[] = [
  "Modular Kitchens",
  "Living Rooms",
  "Bedrooms",
  "Wardrobes",
  "TV Units",
  "Dining Areas",
  "False Ceilings",
  "Commercial Interiors",
  "Factory-Made Furniture",
];

export type PortfolioPhoto = {
  id: string;
  pageNumber: number;
  src: string;
  title: string;
  caption: string;
  altText: string;
  category: PortfolioCategory;
  projectSlug: string;
  projectNumber: string;
  projectTitle: string;
  location: string;
  featured: boolean;
  displayOrder: number;
  published: boolean;
};

export const portfolioPhotos: PortfolioPhoto[] = [
  {
    id: "photo-01",
    pageNumber: 1,
    src: "/portfolio/extracted/photo-01.jpg",
    title: "Narsingi 2BHK Modular Kitchen & Island Partition",
    caption: "Modular kitchen using tandem baskets and island counter with profile glass door.",
    altText: "Narsingi 2BHK modular kitchen and breakfast island by Arun Interiors",
    category: "Modular Kitchens",
    projectSlug: "narsingi-2bhk-modular-interior",
    projectNumber: "01",
    projectTitle: "Shri Dhanvi Enclave 2BHK Interior",
    location: "Narsingi, Hyderabad",
    featured: true,
    displayOrder: 1,
    published: true,
  },
  {
    id: "photo-02",
    pageNumber: 2,
    src: "/portfolio/extracted/photo-02.jpg",
    title: "Dual-Tone Kitchen Sink & Marble Dado Zone",
    caption: "Factory-finished overhead and base cabinets paired with a marble-textured dado wall.",
    altText: "Dual-tone modular kitchen sink counter in Narsingi 2BHK",
    category: "Modular Kitchens",
    projectSlug: "narsingi-2bhk-modular-interior",
    projectNumber: "01",
    projectTitle: "Shri Dhanvi Enclave 2BHK Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 2,
    published: true,
  },
  {
    id: "photo-03",
    pageNumber: 3,
    src: "/portfolio/extracted/photo-03.jpg",
    title: "Breakfast Counter & Profile Glass Corner Shelving",
    caption: "Space-saving island counter with illuminated profile glass shelving.",
    altText: "Breakfast counter and profile glass corner unit",
    category: "Dining Areas",
    projectSlug: "narsingi-2bhk-modular-interior",
    projectNumber: "01",
    projectTitle: "Shri Dhanvi Enclave 2BHK Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 3,
    published: true,
  },
  {
    id: "photo-04",
    pageNumber: 4,
    src: "/portfolio/extracted/photo-04.jpg",
    title: "Tandem Basket Base Cabinetry in Textured Slate Finish",
    caption: "Machine-finished handleless base drawers with smooth edge banding.",
    altText: "Tandem basket modular kitchen base cabinetry",
    category: "Factory-Made Furniture",
    projectSlug: "narsingi-2bhk-modular-interior",
    projectNumber: "01",
    projectTitle: "Shri Dhanvi Enclave 2BHK Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 4,
    published: true,
  },
  {
    id: "photo-05",
    pageNumber: 5,
    src: "/portfolio/extracted/photo-05.jpg",
    title: "Integrated Puja Mandir Niche & Profile Glass Crockery Unit",
    caption: "Custom puja unit with clear glass door alongside tall crockery storage.",
    altText: "Puja unit with glass door and crockery cabinet",
    category: "Dining Areas",
    projectSlug: "narsingi-2bhk-modular-interior",
    projectNumber: "01",
    projectTitle: "Shri Dhanvi Enclave 2BHK Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 5,
    published: true,
  },
  {
    id: "photo-06",
    pageNumber: 6,
    src: "/portfolio/extracted/photo-06.jpg",
    title: "Illuminated Puja Cabinet & Overhead Loft Storage",
    caption: "Full-height storage wall integrating a warm-lit puja cabinet and overhead lofts.",
    altText: "Illuminated puja cabinet and loft storage in Narsingi",
    category: "Wardrobes",
    projectSlug: "narsingi-2bhk-replica-interior",
    projectNumber: "02",
    projectTitle: "Narsingi 2BHK Replica Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 6,
    published: true,
  },
  {
    id: "photo-07",
    pageNumber: 7,
    src: "/portfolio/extracted/photo-07.jpg",
    title: "Black Aluminium Profile Glass Crockery Display",
    caption: "Tinted glass profile shutters with warm interior display lighting.",
    altText: "Black aluminium profile glass crockery unit",
    category: "Dining Areas",
    projectSlug: "narsingi-2bhk-replica-interior",
    projectNumber: "02",
    projectTitle: "Narsingi 2BHK Replica Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 7,
    published: true,
  },
  {
    id: "photo-08",
    pageNumber: 8,
    src: "/portfolio/extracted/photo-08.jpg",
    title: "Handleless Slate Crockery Console & Puja Storage",
    caption: "Precision factory-edged lower console cabinets with upper glass showcase.",
    altText: "Slate crockery console and puja storage",
    category: "Factory-Made Furniture",
    projectSlug: "narsingi-2bhk-replica-interior",
    projectNumber: "02",
    projectTitle: "Narsingi 2BHK Replica Interior",
    location: "Narsingi, Hyderabad",
    featured: false,
    displayOrder: 8,
    published: true,
  },
  {
    id: "photo-09",
    pageNumber: 9,
    src: "/portfolio/extracted/photo-09.jpg",
    title: "Begumbazar Modular TV Unit with Charcoal Stone Backing",
    caption:
      "Living room entertainment wall combining charcoal sheet backing and fluted panelling.",
    altText: "Modular TV unit with charcoal stone backing in Begumbazar",
    category: "TV Units",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: true,
    displayOrder: 9,
    published: true,
  },
  {
    id: "photo-10",
    pageNumber: 10,
    src: "/portfolio/extracted/photo-10.jpg",
    title: "Vertical Fluted Teak Slat Panel & Backlit Display Tall Unit",
    caption: "Warm vertical wood slats paired with spotlit glass display shelves.",
    altText: "Fluted wooden panel and backlit display unit",
    category: "TV Units",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 10,
    published: true,
  },
  {
    id: "photo-11",
    pageNumber: 11,
    src: "/portfolio/extracted/photo-11.jpg",
    title: "Floating White & Walnut Entertainment Console Drawers",
    caption: "Wall-mounted media console keeping floor space clean and uncluttered.",
    altText: "Floating white and walnut TV console drawers",
    category: "TV Units",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 11,
    published: true,
  },
  {
    id: "photo-12",
    pageNumber: 12,
    src: "/portfolio/extracted/photo-12.jpg",
    title: "Overhead Gloss Wall Cabinet & Charcoal Textured Panel",
    caption: "High-gloss overhead storage integrated into the living room TV wall.",
    altText: "Overhead gloss cabinet and charcoal TV panel",
    category: "Living Rooms",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 12,
    published: true,
  },
  {
    id: "photo-13",
    pageNumber: 13,
    src: "/portfolio/extracted/photo-13.jpg",
    title: "Hallway Vanity Basin & Backlit LED Mirror Detail",
    caption: "Custom wash basin vanity counter with warm circular backlit mirror.",
    altText: "Hallway vanity unit with backlit LED mirror",
    category: "Dining Areas",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 13,
    published: true,
  },
  {
    id: "photo-14",
    pageNumber: 14,
    src: "/portfolio/extracted/photo-14.jpg",
    title: "Designer Hydraulic King Bed with Fluted Bronze Headboard",
    caption: "Custom plywood hydraulic bed with full-width upholstered and fluted headboard.",
    altText: "Designer hydraulic king bed with fluted headboard",
    category: "Bedrooms",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 14,
    published: true,
  },
  {
    id: "photo-15",
    pageNumber: 15,
    src: "/portfolio/extracted/photo-15.jpg",
    title: "Upholstered Vertical Channel Headboard & Stone Window Frame",
    caption: "Detailed bedroom headboard wall with integrated bedside switches and reading lights.",
    altText: "Upholstered channel headboard in Begumbazar bedroom",
    category: "Bedrooms",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 15,
    published: true,
  },
  {
    id: "photo-16",
    pageNumber: 16,
    src: "/portfolio/extracted/photo-16.jpg",
    title: "Plywood Hydraulic Box Bed Construction & Accent Wall",
    caption: "Heavy-duty hydraulic storage bed engineered for long-term durability.",
    altText: "Plywood hydraulic storage bed in Begumbazar 2BHK",
    category: "Bedrooms",
    projectSlug: "begumbazar-2bhk-full-interior",
    projectNumber: "03",
    projectTitle: "Vardaman Nivas 2BHK Full Interior",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 16,
    published: true,
  },
  {
    id: "photo-17",
    pageNumber: 17,
    src: "/portfolio/extracted/photo-17.jpg",
    title: "Balapur High-Gloss White Acrylic Modular Kitchen & Island",
    caption: "Independent house modular kitchen finished in seamless high-gloss acrylic.",
    altText: "High-gloss white acrylic modular kitchen in Balapur",
    category: "Modular Kitchens",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: true,
    displayOrder: 17,
    published: true,
  },
  {
    id: "photo-18",
    pageNumber: 18,
    src: "/portfolio/extracted/photo-18.jpg",
    title: "Panoramic View of Acrylic Kitchen & Quartz Island Counter",
    caption:
      "Spacious kitchen work triangle connecting island counter, hob, and tall appliance tower.",
    altText: "Panoramic view of acrylic kitchen and quartz island by Arun Interiors",
    category: "Modular Kitchens",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 18,
    published: true,
  },
  {
    id: "photo-19",
    pageNumber: 19,
    src: "/portfolio/extracted/photo-19.jpg",
    title: "Built-In Microwave & Oven Tall Appliance Tower",
    caption:
      "Factory-precision tall unit housing built-in appliances with handleless acrylic shutters.",
    altText: "Built-in appliance tower in acrylic modular kitchen",
    category: "Factory-Made Furniture",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 19,
    published: true,
  },
  {
    id: "photo-20",
    pageNumber: 20,
    src: "/portfolio/extracted/photo-20.jpg",
    title: "Acrylic Overhead Cabinetry, Chimney & Pendant Lighting",
    caption: "Wooden ceiling rafters and warm hanging pendants above the kitchen island.",
    altText: "Kitchen ceiling rafters and pendant lighting in Balapur",
    category: "False Ceilings",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 20,
    published: true,
  },
  {
    id: "photo-21",
    pageNumber: 21,
    src: "/portfolio/extracted/photo-21.jpg",
    title: "Quartz Breakfast Island with Seamless Acrylic Base Storage",
    caption: "Deep pot-and-pan drawers integrated beneath a cantilevered quartz island top.",
    altText: "Quartz breakfast island with acrylic base storage",
    category: "Factory-Made Furniture",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 21,
    published: true,
  },
  {
    id: "photo-22",
    pageNumber: 22,
    src: "/portfolio/extracted/photo-22.jpg",
    title: "Master Bedroom Suite with Full-Height Walnut Wardrobe",
    caption: "Warm white and walnut bedroom interior with king-size bed and overhead lofts.",
    altText: "Master bedroom suite with walnut wardrobe in Balapur",
    category: "Bedrooms",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 22,
    published: true,
  },
  {
    id: "photo-23",
    pageNumber: 23,
    src: "/portfolio/extracted/photo-23.jpg",
    title: "Floor-to-Ceiling Walnut Laminate Wardrobe & Study Corner",
    caption: "Long sliding wardrobe paired with a compact window-side study and dressing desk.",
    altText: "Floor-to-ceiling walnut wardrobe and study space",
    category: "Wardrobes",
    projectSlug: "balapur-independent-house-acrylic-interior",
    projectNumber: "04",
    projectTitle: "Balapur Independent House Acrylic Interior",
    location: "Balapur, Hyderabad",
    featured: true,
    displayOrder: 23,
    published: true,
  },
  {
    id: "photo-24",
    pageNumber: 24,
    src: "/portfolio/extracted/photo-24.jpg",
    title: "Maruthi Nagar Dual-Tone Glossy Modular Kitchen",
    caption:
      "U-shaped modular kitchen with tandem baskets, black granite counter, and profile glass overheads.",
    altText: "Maruthi Nagar dual-tone modular kitchen",
    category: "Modular Kitchens",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: true,
    displayOrder: 24,
    published: true,
  },
  {
    id: "photo-25",
    pageNumber: 25,
    src: "/portfolio/extracted/photo-25.jpg",
    title: "Dual-Tone Base Drawers with Rose-Gold Edge Profile Handles",
    caption: "Soft-close tandem drawer bank with continuous rose-gold G-profile pulls.",
    altText: "Dual-tone kitchen drawers with rose-gold profile handles",
    category: "Factory-Made Furniture",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: false,
    displayOrder: 25,
    published: true,
  },
  {
    id: "photo-26",
    pageNumber: 26,
    src: "/portfolio/extracted/photo-26.jpg",
    title: "Frosted Profile Glass Overhead Cabinets & Black Granite Counter",
    caption: "Upper cabinets with aluminium profile frames and easy-clean dado tiling.",
    altText: "Frosted profile glass overhead kitchen cabinets",
    category: "Modular Kitchens",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: false,
    displayOrder: 26,
    published: true,
  },
  {
    id: "photo-27",
    pageNumber: 27,
    src: "/portfolio/extracted/photo-27.jpg",
    title: "Maruthi Nagar Dining Crockery Sideboard & Dado Wall",
    caption: "Dedicated dining crockery unit with upper display cabinets and serving counter.",
    altText: "Dining crockery sideboard in Maruthi Nagar 2BHK",
    category: "Dining Areas",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: false,
    displayOrder: 27,
    published: true,
  },
  {
    id: "photo-28",
    pageNumber: 28,
    src: "/portfolio/extracted/photo-28.jpg",
    title: "Glossy Taupe Crockery Storage & Living Room Partition View",
    caption: "Coordinated colour palette linking the dining storage and living room partition.",
    altText: "Glossy taupe crockery storage and living partition",
    category: "Living Rooms",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: false,
    displayOrder: 28,
    published: true,
  },
  {
    id: "photo-29",
    pageNumber: 29,
    src: "/portfolio/extracted/photo-29.jpg",
    title: "Open-Plan Living Area with Recessed Ceiling & Arch Niche",
    caption: "False ceiling with warm cove lighting, metal-glass detail, and custom wall niches.",
    altText: "Open-plan living room false ceiling in Maruthi Nagar",
    category: "False Ceilings",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: false,
    displayOrder: 29,
    published: true,
  },
  {
    id: "photo-30",
    pageNumber: 30,
    src: "/portfolio/extracted/photo-30.jpg",
    title: "Custom Living Room Seating & Warm Architectural Niche",
    caption: "Minimalist living room layout designed around natural circulation and warm lighting.",
    altText: "Living room seating and architectural wall niche",
    category: "Living Rooms",
    projectSlug: "maruthi-nagar-2bhk-false-ceiling-interior",
    projectNumber: "05",
    projectTitle: "Maruthi Nagar 2BHK Interior",
    location: "Maruthi Nagar, Hyderabad",
    featured: false,
    displayOrder: 30,
    published: true,
  },
  {
    id: "photo-31",
    pageNumber: 31,
    src: "/portfolio/extracted/photo-31.jpg",
    title: "Balapur Grey Marble-Finish Laminate L-Shaped Kitchen",
    caption: "Marble-finish laminate kitchen with client-selected tandem baskets and loft storage.",
    altText: "Marble-finish laminate modular kitchen in Balapur",
    category: "Modular Kitchens",
    projectSlug: "balapur-2bhk-full-interior",
    projectNumber: "06",
    projectTitle: "Balapur 2BHK Full Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 31,
    published: true,
  },
  {
    id: "photo-32",
    pageNumber: 32,
    src: "/portfolio/extracted/photo-32.jpg",
    title: "Wide View of Marble-Finish Laminate Kitchen & Tandem Baskets",
    caption: "Full-height loft cabinets maximizing vertical storage in a 2 BHK independent home.",
    altText: "Wide view of marble-finish laminate kitchen in Balapur",
    category: "Modular Kitchens",
    projectSlug: "balapur-2bhk-full-interior",
    projectNumber: "06",
    projectTitle: "Balapur 2BHK Full Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 32,
    published: true,
  },
  {
    id: "photo-33",
    pageNumber: 33,
    src: "/portfolio/extracted/photo-33.jpg",
    title: "Teak-Framed Kitchen Window & Black Granite Sink Counter",
    caption: "Traditional teak window trim integrated with modern modular base cabinets.",
    altText: "Teak window and granite sink counter in Balapur kitchen",
    category: "Modular Kitchens",
    projectSlug: "balapur-2bhk-full-interior",
    projectNumber: "06",
    projectTitle: "Balapur 2BHK Full Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 33,
    published: true,
  },
  {
    id: "photo-34",
    pageNumber: 34,
    src: "/portfolio/extracted/photo-34.jpg",
    title: "Overhead Marble-Laminate Cabinets & Chimney Installation",
    caption: "Clean ducted chimney integration with continuous marble-pattern laminate shutters.",
    altText: "Overhead marble-laminate kitchen cabinets",
    category: "Modular Kitchens",
    projectSlug: "balapur-2bhk-full-interior",
    projectNumber: "06",
    projectTitle: "Balapur 2BHK Full Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 34,
    published: true,
  },
  {
    id: "photo-35",
    pageNumber: 35,
    src: "/portfolio/extracted/photo-35.jpg",
    title: "Fluted Glass Tall Crockery Unit & Warm Wood Kitchen Island",
    caption: "Warm wood-grain island and tall crockery unit with black profile fluted glass doors.",
    altText: "Fluted glass tall crockery unit and wood kitchen island",
    category: "Wardrobes",
    projectSlug: "balapur-2bhk-full-interior",
    projectNumber: "06",
    projectTitle: "Balapur 2BHK Full Interior",
    location: "Balapur, Hyderabad",
    featured: false,
    displayOrder: 35,
    published: true,
  },
  {
    id: "photo-36",
    pageNumber: 36,
    src: "/portfolio/extracted/photo-36.jpg",
    title: "Raj Guru Gold White Cash Counter & Illuminated Wall Niches",
    caption:
      "Custom commercial cash counter with backlit acrylic front and spotlit wall display boxes.",
    altText: "Raj Guru Gold jewellery shop cash counter by Arun Interiors",
    category: "Commercial Interiors",
    projectSlug: "raj-guru-gold-jewellery-shop",
    projectNumber: "07",
    projectTitle: "Raj Guru Gold Jewellery Shop",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 36,
    published: true,
  },
  {
    id: "photo-37",
    pageNumber: 37,
    src: "/portfolio/extracted/photo-37.jpg",
    title: "Raj Guru Gold Storefront ACP Cladding & Backlit Gold Signage",
    caption:
      "Commercial storefront execution with ACP cladding, shutter framing, and signage board.",
    altText: "Raj Guru Gold storefront ACP cladding and signage",
    category: "Commercial Interiors",
    projectSlug: "raj-guru-gold-jewellery-shop",
    projectNumber: "07",
    projectTitle: "Raj Guru Gold Jewellery Shop",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 37,
    published: true,
  },
  {
    id: "photo-38",
    pageNumber: 38,
    src: "/portfolio/extracted/photo-38.jpg",
    title: "Raj Guru Gold Full Showroom Interior & False Ceiling Beams",
    caption:
      "Complete jewellery showroom execution featuring linear ceiling beams and display counters.",
    altText: "Raj Guru Gold jewellery showroom interior in Begumbazar",
    category: "Commercial Interiors",
    projectSlug: "raj-guru-gold-jewellery-shop",
    projectNumber: "07",
    projectTitle: "Raj Guru Gold Jewellery Shop",
    location: "Begumbazar, Hyderabad",
    featured: true,
    displayOrder: 38,
    published: true,
  },
  {
    id: "photo-39",
    pageNumber: 39,
    src: "/portfolio/extracted/photo-39.jpg",
    title: "Backlit Jewellery Display Boxes & Showroom Counter Line",
    caption: "Symmetrical wall showcase niches with warm LED spotlights and customer seating.",
    altText: "Backlit jewellery display niches and counter line",
    category: "Commercial Interiors",
    projectSlug: "raj-guru-gold-jewellery-shop",
    projectNumber: "07",
    projectTitle: "Raj Guru Gold Jewellery Shop",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 39,
    published: true,
  },
  {
    id: "photo-40",
    pageNumber: 40,
    src: "/portfolio/extracted/photo-40.jpg",
    title: "Detail of Spotlit Jewellery Showcase Niches & Wall Panelling",
    caption: "Fine joinery and lighting detail inside the Raj Guru Gold retail showroom.",
    altText: "Spotlit jewellery showcase niches detail",
    category: "Commercial Interiors",
    projectSlug: "raj-guru-gold-jewellery-shop",
    projectNumber: "07",
    projectTitle: "Raj Guru Gold Jewellery Shop",
    location: "Begumbazar, Hyderabad",
    featured: false,
    displayOrder: 40,
    published: true,
  },
];

export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  publicName: string;
  privateClientName?: string;
  location: string;
  type: string;
  category: PortfolioCategory;
  scope: string[];
  cost: string;
  completionYear: string;
  image:
    "project01" | "project02" | "project03" | "project04" | "project05" | "project06" | "project07";
  coverImage: string;
  galleryImages: string[];
  summary: string;
  details: string[];
  featured: boolean;
  displayOrder: number;
  published: boolean;
  status: "public" | "ready-for-review";
};

export const projects: Project[] = [
  {
    id: "narsingi-2bhk-modular-interior",
    slug: "narsingi-2bhk-modular-interior",
    number: "01",
    title: "Shri Dhanvi Enclave 2BHK Interior",
    publicName: "Shri Dhanvi Enclave 2BHK",
    privateClientName: "Dr. Mallikarjun",
    location: "Narsingi, Hyderabad",
    type: "2 BHK flat",
    category: "Modular Kitchens",
    scope: [
      "Modular kitchen",
      "Wardrobe",
      "TV unit",
      "Crockery unit with profile door",
      "Puja unit with glass door",
    ],
    cost: "₹5,00,000",
    completionYear: "2022",
    image: "project01",
    coverImage: "/portfolio/extracted/photo-01.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-01.jpg",
      "/portfolio/extracted/photo-02.jpg",
      "/portfolio/extracted/photo-03.jpg",
      "/portfolio/extracted/photo-04.jpg",
      "/portfolio/extracted/photo-05.jpg",
    ],
    summary:
      "A 2 BHK flat interior in Narsingi featuring a modular kitchen with tandem baskets, breakfast island with crockery profile door, sliding wardrobe, TV unit, and glass-door puja unit.",
    details: [
      "Modular kitchen using tandem baskets",
      "Island with crockery and aluminium profile glass door",
      "Puja cabinet with clear glass door",
      "Sliding wardrobe with dressing table storage",
      "Clean, functional living room TV unit",
    ],
    featured: true,
    displayOrder: 1,
    published: true,
    status: "public",
  },
  {
    id: "narsingi-2bhk-replica-interior",
    slug: "narsingi-2bhk-replica-interior",
    number: "02",
    title: "Narsingi 2BHK Custom Storage & Puja Interior",
    publicName: "Shri Dhanvi Enclave 2BHK (Unit II)",
    privateClientName: "Dr. Mallikarjun",
    location: "Narsingi, Hyderabad",
    type: "2 BHK flat",
    category: "Wardrobes",
    scope: [
      "Full 2 BHK modular woodwork",
      "Illuminated puja unit",
      "Profile glass crockery unit",
      "Guest bedroom laminate variation",
    ],
    cost: "₹5,00,000",
    completionYear: "2022",
    image: "project02",
    coverImage: "/portfolio/extracted/photo-06.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-06.jpg",
      "/portfolio/extracted/photo-07.jpg",
      "/portfolio/extracted/photo-08.jpg",
    ],
    summary:
      "A companion 2 BHK flat execution in Narsingi replicating the modular layout of Project 01 with customized guest bedroom laminate finishes and full-height crockery and puja storage.",
    details: [
      "Companion execution to Project 01 layout",
      "Custom laminate palette in guest bedroom",
      "Black aluminium profile glass crockery showcase",
      "Handleless slate console and overhead loft cabinets",
    ],
    featured: false,
    displayOrder: 2,
    published: true,
    status: "public",
  },
  {
    id: "begumbazar-2bhk-full-interior",
    slug: "begumbazar-2bhk-full-interior",
    number: "03",
    title: "Vardaman Nivas 2BHK Full Interior",
    publicName: "Vardaman Nivas 2BHK",
    privateClientName: "Mr. Umesh Jain",
    location: "Begumbazar, Hyderabad",
    type: "2 BHK flat",
    category: "TV Units",
    scope: [
      "Full 2 BHK interior work",
      "Modular TV unit with charcoal backing",
      "Designer hydraulic king bed",
      "Upholstered & fluted headboards",
      "Vanity counter with LED mirror",
    ],
    cost: "₹7,50,000",
    completionYear: "2022",
    image: "project03",
    coverImage: "/portfolio/extracted/photo-09.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-09.jpg",
      "/portfolio/extracted/photo-10.jpg",
      "/portfolio/extracted/photo-11.jpg",
      "/portfolio/extracted/photo-12.jpg",
      "/portfolio/extracted/photo-13.jpg",
      "/portfolio/extracted/photo-14.jpg",
      "/portfolio/extracted/photo-15.jpg",
      "/portfolio/extracted/photo-16.jpg",
    ],
    summary:
      "A complete 2 BHK residential interior in Begumbazar showcasing a charcoal-backed modular TV unit, vertical fluted teak slat panels, backlit hallway vanity, and custom hydraulic bedroom suites.",
    details: [
      "Modular TV unit with charcoal sheet backing and fluted slat detail",
      "Designer hydraulic king bed with bronze-accented headboard",
      "Plywood box bed construction with full-width upholstered headboard",
      "Hallway vanity basin with backlit circular LED mirror",
    ],
    featured: true,
    displayOrder: 3,
    published: true,
    status: "public",
  },
  {
    id: "balapur-independent-house-acrylic-interior",
    slug: "balapur-independent-house-acrylic-interior",
    number: "04",
    title: "Balapur Independent House Acrylic Interior",
    publicName: "Independent 2BHK Home, Balapur",
    privateClientName: "Mr. Ram",
    location: "Balapur, Hyderabad",
    type: "Independent 2 BHK home",
    category: "Modular Kitchens",
    scope: [
      "Full interiors with acrylic finishes",
      "High-gloss white acrylic island kitchen",
      "Built-in appliance tall unit",
      "Master bedroom walnut wardrobe & study",
      "False ceiling rafters & pendant lighting",
    ],
    cost: "₹8,00,000",
    completionYear: "2023",
    image: "project04",
    coverImage: "/portfolio/extracted/photo-18.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-17.jpg",
      "/portfolio/extracted/photo-18.jpg",
      "/portfolio/extracted/photo-19.jpg",
      "/portfolio/extracted/photo-20.jpg",
      "/portfolio/extracted/photo-21.jpg",
      "/portfolio/extracted/photo-22.jpg",
      "/portfolio/extracted/photo-23.jpg",
    ],
    summary:
      "An independent 2 BHK home in Balapur executed with a high-gloss white acrylic island kitchen, built-in appliance tower, ceiling rafters, and floor-to-ceiling walnut bedroom wardrobes.",
    details: [
      "Modular kitchen with high-gloss acrylic finish and quartz breakfast island",
      "Built-in microwave and oven tall appliance unit",
      "Bedroom in warm white and walnut combination",
      "Floor-to-ceiling sliding wardrobe with integrated study desk",
      "King-size bed with custom headboard and loft storage",
    ],
    featured: true,
    displayOrder: 4,
    published: true,
    status: "public",
  },
  {
    id: "maruthi-nagar-2bhk-false-ceiling-interior",
    slug: "maruthi-nagar-2bhk-false-ceiling-interior",
    number: "05",
    title: "Maruthi Nagar 2BHK Full Interior",
    publicName: "Maruthi Nagar 2BHK Flat",
    privateClientName: "Mr. M. Reddy",
    location: "Maruthi Nagar, Hyderabad",
    type: "2 BHK flat",
    category: "False Ceilings",
    scope: [
      "Dual-tone modular kitchen",
      "Dining crockery unit",
      "Sliding wardrobe with mirror",
      "TV unit & room partition",
      "Wallpaper & false ceiling",
    ],
    cost: "₹8,00,000",
    completionYear: "2023",
    image: "project05",
    coverImage: "/portfolio/extracted/photo-24.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-24.jpg",
      "/portfolio/extracted/photo-25.jpg",
      "/portfolio/extracted/photo-26.jpg",
      "/portfolio/extracted/photo-27.jpg",
      "/portfolio/extracted/photo-28.jpg",
      "/portfolio/extracted/photo-29.jpg",
      "/portfolio/extracted/photo-30.jpg",
    ],
    summary:
      "A 2 BHK flat interior in Maruthi Nagar combining a dual-tone glossy modular kitchen, dining crockery sideboard, living room partition, custom seating, and multi-layered false ceiling work.",
    details: [
      "Dual-tone modular kitchen with rose-gold profile handles and tandem baskets",
      "Frosted profile glass overhead kitchen cabinets",
      "Dedicated dining crockery sideboard",
      "Sliding shutter wardrobe with mirror and hydraulic opening bed",
      "False ceiling with metal, wallpaper, and glass combination",
    ],
    featured: false,
    displayOrder: 5,
    published: true,
    status: "public",
  },
  {
    id: "balapur-2bhk-full-interior",
    slug: "balapur-2bhk-full-interior",
    number: "06",
    title: "Balapur Marble-Laminate 2BHK Interior",
    publicName: "Independent 2BHK Residence, Balapur",
    privateClientName: "Mr. Sharath Kumar",
    location: "Balapur, Hyderabad",
    type: "Independent 2 BHK home",
    category: "Modular Kitchens",
    scope: [
      "Marble-finish laminate modular kitchen",
      "Fluted glass tall crockery unit",
      "Children bedroom wardrobe",
      "Master bedroom wardrobe & low seating",
    ],
    cost: "₹3,60,000",
    completionYear: "2023",
    image: "project06",
    coverImage: "/portfolio/extracted/photo-31.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-31.jpg",
      "/portfolio/extracted/photo-32.jpg",
      "/portfolio/extracted/photo-33.jpg",
      "/portfolio/extracted/photo-34.jpg",
      "/portfolio/extracted/photo-35.jpg",
    ],
    summary:
      "A budget-conscious independent 2 BHK home interior in Balapur featuring a grey marble-finish laminate kitchen, tandem baskets, fluted glass crockery unit, and customized bedroom storage.",
    details: [
      "Marble-finish laminate L-shaped modular kitchen",
      "Tandem baskets selected as per client preference",
      "Children bedroom wardrobe with drawer and hanger compartments",
      "Master bedroom planned with low seating and dressing mirror",
    ],
    featured: false,
    displayOrder: 6,
    published: true,
    status: "public",
  },
  {
    id: "raj-guru-gold-jewellery-shop",
    slug: "raj-guru-gold-jewellery-shop",
    number: "07",
    title: "Raj Guru Gold Jewellery Showroom",
    publicName: "Raj Guru Gold Jewellery Shop",
    privateClientName: "Mr. Amith Jain",
    location: "Old Phelkana, Begumbazar, Hyderabad",
    type: "Commercial Jewellery Shop",
    category: "Commercial Interiors",
    scope: [
      "Jewellery shop interior execution",
      "Cash counter with backlit acrylic",
      "Spotlit wall display niches",
      "ACP storefront cladding",
      "Backlit signage board",
    ],
    cost: "₹5,00,000",
    completionYear: "2023",
    image: "project07",
    coverImage: "/portfolio/extracted/photo-38.jpg",
    galleryImages: [
      "/portfolio/extracted/photo-36.jpg",
      "/portfolio/extracted/photo-37.jpg",
      "/portfolio/extracted/photo-38.jpg",
      "/portfolio/extracted/photo-39.jpg",
      "/portfolio/extracted/photo-40.jpg",
    ],
    summary:
      "A complete commercial jewellery showroom interior in Begumbazar designed and executed with illuminated wall display niches, backlit acrylic cash counter, linear ceiling beams, and exterior ACP frontage.",
    details: [
      "Full jewellery showroom design and site execution",
      "Custom cash counter with backlit acrylic fascia",
      "Recessed spotlit jewellery showcase niches along showroom walls",
      "Exterior front ACP cladding and backlit brand signage board",
    ],
    featured: true,
    displayOrder: 7,
    published: true,
    status: "public",
  },
];

export interface PricingPackageRecord {
  id: string;
  propertyType: string;
  startingBudget: string;
  description: string;
  displayOrder: number;
  published: boolean;
}

export const defaultPricingPackages: PricingPackageRecord[] = [
  {
    id: "pricing-2bhk-flat",
    propertyType: "2 BHK flat/apartment interiors",
    startingBudget: "₹7–7.5 lakh",
    description:
      "Indicative starting range for modular kitchen, wardrobes, TV unit, false ceiling, and essential home woodwork.",
    displayOrder: 1,
    published: true,
  },
  {
    id: "pricing-3bhk-flat",
    propertyType: "3 BHK flat/apartment interiors",
    startingBudget: "₹9–10 lakh",
    description:
      "Indicative starting range for 3-bedroom apartment interiors including modular kitchen, three bedroom wardrobes, living-dining units, and ceiling lighting.",
    displayOrder: 2,
    published: true,
  },
  {
    id: "pricing-3bhk-independent",
    propertyType: "Independent 3 BHK home",
    startingBudget: "₹10–12 lakh",
    description:
      "Indicative starting range for independent 3 BHK residences with expanded kitchen, storage, puja unit, and custom room finishes.",
    displayOrder: 3,
    published: true,
  },
  {
    id: "pricing-villas",
    propertyType: "Villas",
    startingBudget: "₹18–50 lakh",
    description:
      "Indicative starting range for multi-level villas with bespoke modular kitchens, walk-in wardrobes, panelling, false ceilings, and turnkey execution.",
    displayOrder: 4,
    published: true,
  },
];

export interface TestimonialRecord {
  id: string;
  clientName: string;
  propertyDetails: string;
  quote: string;
  displayOrder: number;
  published: boolean;
}

export const defaultTestimonials: TestimonialRecord[] = [];

export type EnquiryStatus =
  "New" | "Contacted" | "Site Visit" | "Quotation" | "Negotiation" | "Won" | "Lost";

export const enquiryStatuses: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Site Visit",
  "Quotation",
  "Negotiation",
  "Won",
  "Lost",
];

export interface EnquiryItem {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  propertyType: string;
  requiredServices: string[];
  approxBudget: string;
  projectLocation: string;
  preferredContactMethod: "Phone Call" | "WhatsApp" | "Email";
  message: string;
  consentAccepted: boolean;
  status: EnquiryStatus;
  followUpDate: string;
  internalNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const keySellingPoints = [
  {
    title: "Space-Efficient & User-Friendly Design",
    description:
      "Every room layout is planned around ergonomic movement, practical daily storage, and uncluttered circulation.",
  },
  {
    title: "Modern Interiors with Traditional Touches",
    description:
      "Contemporary colour combinations balanced with Indian architectural warmth, dedicated puja niches, and natural wood tones.",
  },
  {
    title: "Modular & Factory-Made Furniture",
    description:
      "Software-planned cabinets produced for machine precision, refined edge finishing, and reduced on-site dust.",
  },
  {
    title: "Residential & Commercial Execution",
    description:
      "12 years of experience across 2 BHK and 3 BHK flats, independent houses, villas, and retail showrooms in Hyderabad.",
  },
  {
    title: "Customer-Focused Budget Planning",
    description:
      "Transparent material options across laminates, acrylics, profile glass, and hardware to suit your project budget.",
  },
  {
    title: "On-Time Delivery & Chemical Wash Handover",
    description:
      "Disciplined project scheduling followed by thorough post-project cleaning and chemical wash before handover.",
  },
];

export const factoryModularAdvantages = [
  {
    step: "01",
    stage: "Software Design & Precision Sizing",
    title: "Prepared Using Professional Design Software",
    description:
      "Cabinet dimensions, hardware clearances, and shutter proportions are engineered using specialized software for machine-based production.",
  },
  {
    step: "02",
    stage: "Factory Production & Edge Finishing",
    title: "Refined Finishing with No Exposed Cutting Edges",
    description:
      "Factory-made cabinets receive sealed edge banding and uniform surface finishing, avoiding rough manual site cuts.",
  },
  {
    step: "03",
    stage: "Clean On-Site Installation",
    title: "Minimized Site Dust & Faster Assembly",
    description:
      "Pre-manufactured modules arrive ready for installation, significantly reducing carpentry dust and noise inside your home.",
  },
  {
    step: "04",
    stage: "Long-Term Serviceability",
    title: "Easier Maintenance & Component Relocation",
    description:
      "Modular units allow straightforward replacement of individual shutters or hardware and can be disassembled and relocated where their design permits.",
  },
];

export const philosophy = [
  "Modern interiors with a traditional touch",
  "Minimalist and Scandinavian influence",
  "Space saving planning for Indian homes",
  "Contemporary interior design",
  "Commercial interiors",
  "Turnkey interiors",
  "Factory made interiors",
];

export const faqs = [
  [
    "Where is Arun Interiors located?",
    "Arun Interiors is located at #8-1-68/A/97, Vinayak Nagar, Manikonda, Hyderabad-08, Telangana, India.",
  ],
  [
    "How many years of experience does Arun Interiors have?",
    "Arun Interiors brings 12 years of experience in residential and commercial interior designing and execution.",
  ],
  [
    "What services do you provide?",
    "We provide 16 comprehensive interior services including Complete Home Interiors, 3D Interior Designing and Planning, Modular Kitchens, Wardrobes, TV Units, Crockery Units, Partitions, False Ceiling, Electrical & Lighting, Painting, Curtains & Blinds, Modern Sofas, Wallpaper, Deep Cleaning & Handover, Renovations, and Commercial Interiors.",
  ],
  [
    "What are the indicative starting budgets for home interiors?",
    "Indicative starting budgets are ₹7–7.5 lakh for 2 BHK flats, ₹9–10 lakh for 3 BHK flats, ₹10–12 lakh for independent 3 BHK homes, and ₹18–50 lakh for villas. Final pricing depends on measurements, materials, scope, and site conditions.",
  ],
  [
    "Do you clean the site before handover?",
    "Yes. We perform thorough post-project cleaning and a chemical wash before handover so the space is clean and ready for use.",
  ],
];

export const blogPosts = [
  {
    slug: "modern-interiors-with-traditional-touch",
    title: "Modern Interiors With a Traditional Touch",
    excerpt:
      "How Arun Interiors combines contemporary home design with Indian architectural warmth.",
    category: "Design Ideas",
  },
  {
    slug: "space-saving-2bhk-interiors",
    title: "Space-Saving Ideas for 2BHK Interiors",
    excerpt: "Planning storage, wardrobes, kitchens and TV units for compact Hyderabad homes.",
    category: "Planning",
  },
  {
    slug: "factory-made-turnkey-interiors",
    title: "Factory-Made and Turnkey Interiors",
    excerpt:
      "A practical look at software-planned factory-made interiors and coordinated execution.",
    category: "Execution",
  },
];

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber = defaultSiteSettings.whatsappNumber,
): string {
  const digits = whatsappNumber.replace(/\D/g, "") || "918919917347";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
