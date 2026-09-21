export const contact = {
  brand: "Arun Interiors",
  legalBrand: "ARUN INTERIORS",
  tagline: "WE MAKE YOUR HOUSE INTO A DREAM HOME",
  business: "Interior Designing & Execution",
  location: "Hyderabad, Telangana, India",
  website: "www.aruninteriors.co.in",
  phonePrimary: "+91 8919917347",
  phoneSecondary: "+91 9666133370",
  leaders: [
    { name: "Arun Kumar", role: "Chair Person" },
    { name: "Sampath Kumar", role: "CEO" },
  ],
};

export const services = [
  { slug: "home-interiors", title: "Home Interiors", short: "Complete interiors for flats and independent homes, from planning to execution." },
  { slug: "modular-kitchen", title: "Modular Kitchens", short: "Factory-made modular kitchens with tandem baskets, profiles, storage and durable finishes." },
  { slug: "wardrobes", title: "Wardrobes", short: "Sliding and openable wardrobes planned for storage, finish and daily use." },
  { slug: "tv-units", title: "TV Units", short: "Simple, sober and functional entertainment units executed to match the design intent." },
  { slug: "puja-units", title: "Puja Units", short: "Puja cabinets and glass-door details integrated into the home interior scheme." },
  { slug: "false-ceiling", title: "False Ceiling", short: "Ceiling design with lighting, wallpaper, glass and metal details where the project calls for it." },
  { slug: "commercial-interiors", title: "Commercial Interiors", short: "Commercial spaces including retail interiors, counters, signage and customer-facing details." },
  { slug: "turnkey-interiors", title: "Turnkey Interiors", short: "Design and execution handled as one coordinated interior project." },
  { slug: "factory-made-interiors", title: "Factory Made Interiors", short: "Factory-made interior elements for consistent finish and site-ready installation." },
  { slug: "space-saving-design", title: "Space Saving Design", short: "Modern, minimalist and Indian home planning with useful storage and efficient layouts." },
];

export type Project = {
  slug: string;
  number: string;
  title: string;
  publicName: string;
  privateClientName?: string;
  location: string;
  type: string;
  scope: string[];
  cost: string;
  image: "project01" | "project03" | "project04" | "project05" | "project06" | "project07";
  summary: string;
  details: string[];
  status: "public" | "ready-for-review";
};

export const projects: Project[] = [
  {
    slug: "narsingi-2bhk-modular-interior",
    number: "01",
    title: "Narsingi 2BHK Modular Interior",
    publicName: "Shri Dhanvi Enclave 2BHK",
    privateClientName: "Dr. Mallikarjun",
    location: "Shri Dhanvi Enclave, Narsing",
    type: "2BHK flat",
    scope: ["Modular kitchen", "Wardrobe", "TV unit", "Crockery", "Puja glass door"],
    cost: "₹5,00,000",
    image: "project01",
    summary: "A documented 2BHK flat interior with modular kitchen, wardrobe, TV unit, crockery storage and puja glass door scope.",
    details: ["Modular kitchen using tandem baskets", "Island with crockery and profile door", "Puja cabinet with clear glass door", "Sliding wardrobe with dressing table storage", "Simple TV unit executed as designed"],
    status: "ready-for-review",
  },
  {
    slug: "narsingi-2bhk-replica-interior",
    number: "02",
    title: "Narsingi 2BHK Replica Interior",
    publicName: "Replica of Project 01",
    privateClientName: "Dr. Mallikarjun",
    location: "Shri Dhanvi Enclave, Narsing",
    type: "2BHK flat",
    scope: ["Replica of Project 01", "Guest bedroom laminate variation"],
    cost: "₹5,00,000",
    image: "project01",
    summary: "A portfolio-documented replica of Project 01, with only the guest bedroom laminate changed.",
    details: ["Replica to Project 01", "Laminate change in guest bedroom", "Rest of scope follows Project 01"],
    status: "ready-for-review",
  },
  {
    slug: "begumbazar-2bhk-full-interior",
    number: "03",
    title: "Begumbazar 2BHK Full Interior",
    publicName: "Vardaman Nivas 2BHK",
    privateClientName: "Mr. Umesh Jain",
    location: "Vardaman Nivas, Begumbazar",
    type: "2BHK full interior",
    scope: ["Full interior", "TV unit", "Hydraulic bed", "Plywood headboard"],
    cost: "₹7,50,000",
    image: "project03",
    summary: "A documented 2BHK full interior featuring TV unit work and bedroom furniture detailing.",
    details: ["Modular TV unit with charcoal sheet backing", "Designer hydraulic bed", "Plywood construction with headboard", "Full 2BHK interior scope"],
    status: "ready-for-review",
  },
  {
    slug: "balapur-independent-house-acrylic-interior",
    number: "04",
    title: "Balapur Acrylic Full Interior",
    publicName: "Independent House, Balapur",
    privateClientName: "Mr. Ram",
    location: "Independent House, Balapur",
    type: "2BHK full interiors with acrylic",
    scope: ["Full interiors", "Acrylic modular kitchen", "Bedrooms", "Study space", "Wardrobes"],
    cost: "₹8,00,000",
    image: "project04",
    summary: "A 2BHK independent-house interior with acrylic kitchen finish and bedroom storage work.",
    details: ["Modular kitchen with acrylic finish", "Bedroom with white and brown combination", "Bed head and study space", "Long sliding wardrobe", "King size bed with bedhead"],
    status: "ready-for-review",
  },
  {
    slug: "maruthi-nagar-2bhk-false-ceiling-interior",
    number: "05",
    title: "Maruthi Nagar 2BHK Interior",
    publicName: "Maruthi Nagar 2BHK",
    privateClientName: "Mr. M. Reddy",
    location: "Maruthi Nagar, Hyderabad",
    type: "2BHK flat with false ceiling",
    scope: ["Modular kitchen", "Crockery unit", "Bedroom", "TV unit", "Partition", "False ceiling"],
    cost: "₹8,00,000",
    image: "project05",
    summary: "A 2BHK flat interior with kitchen, bedroom, TV unit, partition and false-ceiling work.",
    details: ["Dual-tone modular kitchen", "Tandem baskets and crockery unit", "Sliding shutter wardrobe with mirror", "Hydraulic opening bed", "Dual tone TV unit with glass storage", "False ceiling with metal, wallpaper and glass combination"],
    status: "ready-for-review",
  },
  {
    slug: "balapur-2bhk-full-interior",
    number: "06",
    title: "Balapur 2BHK Full Interior",
    publicName: "Independent, Balapur",
    privateClientName: "Mr. Sharath Kumar",
    location: "Independent, Balapur",
    type: "2BHK full interior",
    scope: ["Modular kitchen", "Wardrobes", "Children bedroom", "Master bedroom"],
    cost: "₹3,60,000",
    image: "project06",
    summary: "A documented 2BHK interior with modular kitchen, wardrobes and bedroom planning.",
    details: ["Marble-finish laminate kitchen", "Tandem baskets selected as per client choice", "Children bedroom wardrobe with drawer and hanger storage", "Master bedroom with low seating and mirror planned to suit the space"],
    status: "ready-for-review",
  },
  {
    slug: "raj-guru-gold-jewellery-shop",
    number: "07",
    title: "Raj Guru Gold Jewellery Shop",
    publicName: "Raj Guru Gold",
    privateClientName: "Mr. Amith Jain",
    location: "Old Phelkana, Begumbazar",
    type: "Jewellery shop",
    scope: ["Jewellery shop interior", "Cash counter", "Backlit acrylic", "ACP work", "Signage board"],
    cost: "₹5,00,000",
    image: "project07",
    summary: "A commercial jewellery shop interior documented as designed and executed by Arun Interiors.",
    details: ["Jewellery shop design and execution", "Cash counter with backlit acrylic", "Front ACP work", "Signage board under scope"],
    status: "public",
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
  ["Where is Arun Interiors based?", "Arun Interiors is based in Hyderabad, Telangana, India."],
  ["What services are documented in the portfolio?", "The portfolio documents interior designing and execution, including modular kitchens, wardrobes, TV units, puja units, false ceilings, residential interiors and commercial interiors."],
  ["Can I see project costs?", "Some portfolio-recorded project costs are shown for historical context. A current quote depends on measurements, material choices and final scope."],
  ["Are testimonials and reviews available?", "Testimonials and reviews have not been published yet. They will be added only when verified content is provided."],
  ["Are AI visuals completed Arun Interiors projects?", "No. AI Studio outputs are labelled as AI-generated concepts for visualization only, not completed project work."],
];

export const blogPosts = [
  { slug: "modern-interiors-with-traditional-touch", title: "Modern Interiors With a Traditional Touch", excerpt: "How Arun Interiors positions modern home design with Indian architectural warmth.", category: "Design Ideas" },
  { slug: "space-saving-2bhk-interiors", title: "Space-Saving Ideas for 2BHK Interiors", excerpt: "Planning storage, wardrobes, kitchens and TV units for compact Hyderabad homes.", category: "Planning" },
  { slug: "factory-made-turnkey-interiors", title: "Factory-Made and Turnkey Interiors", excerpt: "A practical look at factory-made interiors and coordinated execution.", category: "Execution" },
];
