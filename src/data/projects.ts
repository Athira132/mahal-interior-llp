export type ProjectCategory =
  | "Bedrooms"
  | "Modular Kitchens"
  | "Dining & Staircases"
  | "Living Spaces"
  | "Wardrobes"
  | "Handrails"
  | "Ceiling & Lighting";

export interface ProjectVideoItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  thumbnail: string;
  videoSource: string;
  projectImages: string[];
  description: string;
  location?: string;
  durationSeconds: number;
  aspectRatio: "9/16";
  highlights: string[];
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: ProjectCategory;
  src: string;
  alt: string;
  projectSlug: string;
  aspect: "portrait" | "tall" | "landscape";
}

const MEDIA_BASE_URL =
  process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.replace(/\/$/, "") ?? "";

export function resolveMediaUrl(relativePath: string): string {
  if (!relativePath.startsWith("/")) return relativePath;
  return MEDIA_BASE_URL ? `${MEDIA_BASE_URL}${relativePath}` : relativePath;
}

export const PROJECT_VIDEOS: ProjectVideoItem[] = [
  {
    id: "contemporary-bedroom",
    slug: "contemporary-bedroom-interiors",
    title: "Contemporary Bedroom Interiors",
    category: "Bedrooms",
    thumbnail: "/images/posters/luxury-bedroom.webp",
    videoSource: "/videos/luxury-bedroom.mp4",
    projectImages: [
      "/images/posters/luxury-bedroom.webp",
      "/images/projects/luxury-bedroom-1.webp",
      "/images/projects/luxury-bedroom-2.webp",
      "/images/projects/luxury-bedroom-3.webp",
    ],
    description:
      "Serene luxury bedroom featuring floor-to-ceiling mirrored wardrobes, tailored full-height drapery, architectural wall panelling, and warm ambient cove lighting.",
    durationSeconds: 19,
    aspectRatio: "9/16",
    highlights: [
      "Mirrored full-height wardrobes",
      "Fluted & upholstered wall panelling",
      "Tailored floor-to-ceiling curtains",
      "Warm indirect ceiling cove lighting",
    ],
  },
  {
    id: "dining-staircase",
    slug: "elegant-dining-and-staircase-interiors",
    title: "Elegant Dining and Staircase Interiors",
    category: "Dining & Staircases",
    thumbnail: "/images/posters/dining-interior.webp",
    videoSource: "/videos/dining-interior.mp4",
    projectImages: [
      "/images/posters/dining-interior.webp",
      "/images/projects/dining-interior-1.webp",
      "/images/projects/dining-interior-2.webp",
      "/images/projects/dining-interior-3.webp",
    ],
    description:
      "Double-height dining and circulation space anchored by a marble-finish dining table, walnut and matte-black staircase handrails, and custom under-stair storage cabinetry.",
    durationSeconds: 20,
    aspectRatio: "9/16",
    highlights: [
      "Marble-finish dining centerpiece",
      "Walnut & metal staircase handrails",
      "Bespoke under-stair storage cabinetry",
      "Coordinated architectural door frames",
    ],
  },
  {
    id: "modular-kitchen",
    slug: "premium-modular-kitchen",
    title: "Premium Modular Kitchen",
    category: "Modular Kitchens",
    thumbnail: "/images/posters/modular-kitchen.webp",
    videoSource: "/videos/modular-kitchen.mp4",
    projectImages: [
      "/images/posters/modular-kitchen.webp",
      "/images/projects/modular-kitchen-1.webp",
      "/images/projects/modular-kitchen-2.webp",
      "/images/projects/modular-kitchen-3.webp",
    ],
    description:
      "Contemporary handleless modular kitchen finished in warm taupe and walnut tones with integrated tall appliance units, illuminated glass crockery display, and task lighting.",
    durationSeconds: 15,
    aspectRatio: "9/16",
    highlights: [
      "Handleless matte cabinetry",
      "Integrated tall pantry & oven tower",
      "Illuminated glass display showcase",
      "Warm under-cabinet & cove lighting",
    ],
  },
  {
    id: "upholstered-bedroom-suite",
    slug: "upholstered-bedroom-and-mirror-suite",
    title: "Upholstered Bedroom & Mirror Suite",
    category: "Bedrooms",
    thumbnail: "/images/posters/project-walkthrough-1.webp",
    videoSource: "/videos/project-walkthrough-1.mp4",
    projectImages: ["/images/posters/project-walkthrough-1.webp"],
    description:
      "Tailored bedroom suite with upholstered headboard wall panelling, organic wave dressing mirror, custom Roman blinds, and recessed perimeter ceiling lighting.",
    durationSeconds: 18,
    aspectRatio: "9/16",
    highlights: [
      "Upholstered headboard & framed wall panel",
      "Organic wave dressing mirror & bedside unit",
      "Custom fabric Roman blinds",
      "Recessed cove & spotlighting",
    ],
  },
  {
    id: "kitchen-breakfast-counter",
    slug: "contemporary-kitchen-and-breakfast-counter",
    title: "Kitchen & Waterfall Breakfast Counter",
    category: "Modular Kitchens",
    thumbnail: "/images/posters/project-walkthrough-2.webp",
    videoSource: "/videos/project-walkthrough-2.mp4",
    projectImages: ["/images/posters/project-walkthrough-2.webp"],
    description:
      "Contemporary modular kitchen featuring a curved waterfall breakfast counter, sculptural pendant lighting on a timber ceiling drop, and handleless matte storage.",
    durationSeconds: 18,
    aspectRatio: "9/16",
    highlights: [
      "Curved waterfall breakfast counter",
      "Timber ceiling drop with twin pendants",
      "Illuminated glass upper cabinet",
      "Full-height handleless storage",
    ],
  },
  {
    id: "floating-timber-staircase",
    slug: "floating-timber-staircase-and-handrail",
    title: "Floating Timber Staircase & Handrail",
    category: "Handrails",
    thumbnail: "/images/posters/project-walkthrough-3.webp",
    videoSource: "/videos/project-walkthrough-3.mp4",
    projectImages: ["/images/posters/project-walkthrough-3.webp"],
    description:
      "Architectural open-riser timber staircase paired with a solid wood handrail, matte-black vertical balusters, and double-height window drapery.",
    durationSeconds: 18,
    aspectRatio: "9/16",
    highlights: [
      "Solid timber open-riser treads",
      "Precision wood & matte-black balusters",
      "Double-height tailored curtains",
      "Integrated step & wall accent lighting",
    ],
  },
  {
    id: "classic-dining-coffered-ceiling",
    slug: "dining-hall-and-coffered-ceiling",
    title: "Dining Hall & Coffered Ceiling",
    category: "Dining & Staircases",
    thumbnail: "/images/posters/project-walkthrough-4.webp",
    videoSource: "/videos/project-walkthrough-4.mp4",
    projectImages: ["/images/posters/project-walkthrough-4.webp"],
    description:
      "Formal dining hall anchored by a cream stone dining table, timber-framed upholstered chairs, a timber-bordered coffered ceiling, and an integrated wash counter niche.",
    durationSeconds: 18,
    aspectRatio: "9/16",
    highlights: [
      "Timber-trimmed coffered ceiling",
      "Sculptural LED ring chandelier",
      "Dedicated wash counter & mirror niche",
      "Floor-to-ceiling pleated drapery",
    ],
  },
  {
    id: "modern-residence-architecture",
    slug: "contemporary-residence-architecture-tour",
    title: "Contemporary Residence Interior & Elevation",
    category: "Living Spaces",
    thumbnail: "/images/posters/project-walkthrough-5.webp",
    videoSource: "/videos/project-walkthrough-5.mp4",
    projectImages: ["/images/posters/project-walkthrough-5.webp"],
    description:
      "Complete residential exterior and interior walkthrough showcasing clean white and charcoal architectural planes, timber joinery, and balcony handrails.",
    durationSeconds: 18,
    aspectRatio: "9/16",
    highlights: [
      "Monochrome architectural facade",
      "Custom timber windows & entrance door",
      "Balcony metal handrail integration",
      "Coordinated interior finishes",
    ],
  },
  {
    id: "spacious-l-modular-kitchen",
    slug: "spacious-l-shaped-modular-kitchen",
    title: "Spacious L-Shaped Modular Kitchen",
    category: "Modular Kitchens",
    thumbnail: "/images/posters/project-walkthrough-6.webp",
    videoSource: "/videos/project-walkthrough-6.mp4",
    projectImages: ["/images/posters/project-walkthrough-6.webp"],
    description:
      "Expansive L-shaped handleless modular kitchen with matte neutral cabinetry, backlit black-framed glass display cabinets, and warm under-cabinet lighting.",
    durationSeconds: 18,
    aspectRatio: "9/16",
    highlights: [
      "Full-height matte modular cabinetry",
      "Backlit black-framed glass display",
      "Concealed under-cabinet LED strips",
      "Easy-clean glossy stone floor",
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "sup-living-lounge",
    title: "Arched Wall Lounge & Chandelier",
    category: "Living Spaces",
    src: "/images/supplied/S1ecaMLg.webp",
    alt: "Luxury living room with recessed arched wall sconces, curved white sofas, and crystal chandelier by MAHAL INTERIOR LLP",
    projectSlug: "contemporary-residence-architecture-tour",
    aspect: "landscape",
  },
  {
    id: "sup-tv-wall",
    title: "Fluted Media Wall & Double Timber Doors",
    category: "Living Spaces",
    src: "/images/supplied/qjiQuytg.webp",
    alt: "Living room featuring fluted architectural media wall, floating console, chandelier, and solid wood double doors",
    projectSlug: "contemporary-residence-architecture-tour",
    aspect: "landscape",
  },
  {
    id: "sup-dining-vanity",
    title: "Dining Room & Backlit Oval Vanity",
    category: "Dining & Staircases",
    src: "/images/supplied/N5D4vzvV.webp",
    alt: "Dining area with fluted wall panelling, linear pendant, and backlit oval mirror vanity counter",
    projectSlug: "dining-hall-and-coffered-ceiling",
    aspect: "landscape",
  },
  {
    id: "sup-master-bedroom-1",
    title: "Symmetrical Master Suite & Drapery",
    category: "Bedrooms",
    src: "/images/supplied/DJs1x69X.webp",
    alt: "Master bedroom with fluted headboard panelling, sculptural bedside pendant, and floor-to-ceiling curtains",
    projectSlug: "contemporary-bedroom-interiors",
    aspect: "landscape",
  },
  {
    id: "sup-master-bedroom-2",
    title: "Linear Ceiling Bedroom & Window Seat",
    category: "Ceiling & Lighting",
    src: "/images/supplied/HTskJact.webp",
    alt: "Bedroom featuring linear recessed ceiling lights, full-height sheer curtains, and built-in window seat storage",
    projectSlug: "upholstered-bedroom-and-mirror-suite",
    aspect: "landscape",
  },
  {
    id: "sup-bedroom-arches",
    title: "Arched Moulding Bedroom & Wardrobe",
    category: "Wardrobes",
    src: "/images/supplied/4TfbLAzN.webp",
    alt: "Bedroom lounge with arched wall mouldings, curved daybed, and matching arched wardrobe doors",
    projectSlug: "contemporary-bedroom-interiors",
    aspect: "landscape",
  },
  {
    id: "sup-cove-bedroom",
    title: "Warm Cove-Lit Bedroom & Sheer Drapery",
    category: "Bedrooms",
    src: "/images/supplied/aExupUBg.webp",
    alt: "Bedroom with recessed warm perimeter cove lighting, timber headboard, and sheer curtains",
    projectSlug: "upholstered-bedroom-and-mirror-suite",
    aspect: "portrait",
  },
  {
    id: "sup-open-kitchen-living",
    title: "Open Living & Curved Kitchen Counter",
    category: "Modular Kitchens",
    src: "/images/supplied/BzU6LQLb.webp",
    alt: "Executed open-plan living room and curved breakfast counter leading into handleless modular kitchen",
    projectSlug: "contemporary-kitchen-and-breakfast-counter",
    aspect: "portrait",
  },
  {
    id: "gal-bedroom-1",
    title: "Upholstered Bedroom & Wave Mirror Suite",
    category: "Bedrooms",
    src: "/images/posters/project-walkthrough-1.webp",
    alt: "Upholstered bedroom suite with framed wall panelling and wave mirror by MAHAL INTERIOR LLP",
    projectSlug: "upholstered-bedroom-and-mirror-suite",
    aspect: "tall",
  },
  {
    id: "gal-wardrobe-1",
    title: "Mirrored Wardrobe & Full-Height Drapery",
    category: "Wardrobes",
    src: "/images/projects/luxury-bedroom-2.webp",
    alt: "Custom mirrored wardrobe doors paired with tailored full-height curtains",
    projectSlug: "contemporary-bedroom-interiors",
    aspect: "portrait",
  },
  {
    id: "gal-dining-1",
    title: "Double-Height Dining & Under-Stair Storage",
    category: "Dining & Staircases",
    src: "/images/posters/dining-interior.webp",
    alt: "Dining area with marble-finish table, custom under-stair storage, and staircase handrail",
    projectSlug: "elegant-dining-and-staircase-interiors",
    aspect: "tall",
  },
  {
    id: "gal-handrail-2",
    title: "Open-Riser Timber Staircase & Balusters",
    category: "Handrails",
    src: "/images/posters/project-walkthrough-3.webp",
    alt: "Floating timber staircase with solid wood handrail and matte-black vertical balusters",
    projectSlug: "floating-timber-staircase-and-handrail",
    aspect: "tall",
  },
  {
    id: "gal-kitchen-1",
    title: "Handleless Taupe Modular Kitchen",
    category: "Modular Kitchens",
    src: "/images/posters/modular-kitchen.webp",
    alt: "Contemporary L-shaped modular kitchen with handleless cabinets and under-cabinet task lighting",
    projectSlug: "premium-modular-kitchen",
    aspect: "tall",
  },
  {
    id: "gal-kitchen-2",
    title: "Walnut Pantry & Glass Crockery Display",
    category: "Ceiling & Lighting",
    src: "/images/projects/modular-kitchen-2.webp",
    alt: "Curved false ceiling with warm cove lighting above tall unit and illuminated glass crockery cabinet",
    projectSlug: "premium-modular-kitchen",
    aspect: "portrait",
  },
];

export const GALLERY_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Living Spaces",
  "Bedrooms",
  "Wardrobes",
  "Modular Kitchens",
  "Dining & Staircases",
  "Handrails",
  "Ceiling & Lighting",
];

export const HOMEPAGE_FEATURED_VIDEO_IDS = [
  "modular-kitchen",
  "upholstered-bedroom-suite",
  "dining-staircase",
  "modern-residence-architecture",
] as const;

export const HOMEPAGE_FEATURED_VIDEOS: ProjectVideoItem[] =
  HOMEPAGE_FEATURED_VIDEO_IDS.map(
    (id) => PROJECT_VIDEOS.find((v) => v.id === id)!
  );

export interface ShowcaseCategoryItem {
  id: string;
  label: string;
  serviceSlug: string;
  description: string;
  project: ProjectVideoItem;
}

export const INTERACTIVE_SHOWCASE_CATEGORIES: ShowcaseCategoryItem[] = [
  {
    id: "modular-kitchen",
    label: "Modular Kitchen",
    serviceSlug: "modular-kitchen",
    description:
      "Handleless matte cabinetry, tall appliance towers, and warm under-cabinet LED task lighting.",
    project: PROJECT_VIDEOS.find((v) => v.id === "spacious-l-modular-kitchen")!,
  },
  {
    id: "bedroom-interiors",
    label: "Bedroom Interiors",
    serviceSlug: "bedroom-interiors",
    description:
      "Tailored upholstered headboards, custom wardrobes, wave dressing mirrors, and cove lighting.",
    project: PROJECT_VIDEOS.find((v) => v.id === "upholstered-bedroom-suite")!,
  },
  {
    id: "dining-interiors",
    label: "Dining Interiors",
    serviceSlug: "interior-design",
    description:
      "Marble-finish dining tables, coffered ceilings, sculpted seating, and coordinated wash niches.",
    project: PROJECT_VIDEOS.find((v) => v.id === "classic-dining-coffered-ceiling")!,
  },
  {
    id: "living-spaces",
    label: "Living Spaces",
    serviceSlug: "interior-design",
    description:
      "Monochrome architectural elevations, timber joinery, and cohesive residential living environments.",
    project: PROJECT_VIDEOS.find((v) => v.id === "modern-residence-architecture")!,
  },
  {
    id: "architectural-details",
    label: "Architectural Details",
    serviceSlug: "handrails",
    description:
      "Floating timber staircases, matte-black balusters, custom ceiling drops, and full-height drapery.",
    project: PROJECT_VIDEOS.find((v) => v.id === "floating-timber-staircase")!,
  },
];
