export type ProjectCategory =
  | "Bedrooms"
  | "Modular Kitchens"
  | "Dining & Staircases"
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
  aspect: "portrait" | "tall";
}

/**
 * Optional external media base URL (e.g. Cloudinary / CDN) for future scaling.
 * When NEXT_PUBLIC_MEDIA_BASE_URL is unset, local self-hosted assets in /public are used.
 */
const MEDIA_BASE_URL = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.replace(/\/$/, "") ?? "";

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
      "Handleless matte taupe cabinetry",
      "Integrated tall pantry & oven tower",
      "Illuminated glass display showcase",
      "Warm under-cabinet & cove lighting",
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "gal-bedroom-1",
    title: "Upholstered Suite & Fluted Headboard",
    category: "Bedrooms",
    src: "/images/posters/luxury-bedroom.webp",
    alt: "Luxury bedroom interior with upholstered bed, fluted headboard wall panel, and warm cove lighting by MAHAL INTERIOR LLP",
    projectSlug: "contemporary-bedroom-interiors",
    aspect: "tall",
  },
  {
    id: "gal-wardrobe-1",
    title: "Mirrored Wardrobe & Full-Height Drapery",
    category: "Wardrobes",
    src: "/images/projects/luxury-bedroom-2.webp",
    alt: "Custom mirrored wardrobe doors paired with tailored full-height curtains in a contemporary bedroom",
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
    id: "gal-dining-2",
    title: "Marble-Finish Dining Table Detail",
    category: "Dining & Staircases",
    src: "/images/projects/dining-interior-2.webp",
    alt: "Close-up of marble-finish dining table with champagne gold table settings and warm walnut door frames",
    projectSlug: "elegant-dining-and-staircase-interiors",
    aspect: "portrait",
  },
  {
    id: "gal-kitchen-1",
    title: "Handleless Taupe Modular Kitchen",
    category: "Modular Kitchens",
    src: "/images/posters/modular-kitchen.webp",
    alt: "Contemporary L-shaped modular kitchen with handleless taupe cabinets and under-cabinet task lighting",
    projectSlug: "premium-modular-kitchen",
    aspect: "tall",
  },
  {
    id: "gal-kitchen-2",
    title: "Walnut Pantry & Glass Crockery Display",
    category: "Ceiling & Lighting",
    src: "/images/projects/modular-kitchen-2.webp",
    alt: "Curved false ceiling with warm cove lighting above walnut tall unit and illuminated glass crockery cabinet",
    projectSlug: "premium-modular-kitchen",
    aspect: "portrait",
  },
  {
    id: "gal-bedroom-3",
    title: "Bedroom Architectural Wall Panelling",
    category: "Bedrooms",
    src: "/images/projects/luxury-bedroom-1.webp",
    alt: "Bedroom architectural detailing with ambient wall lighting and bespoke finishes",
    projectSlug: "contemporary-bedroom-interiors",
    aspect: "portrait",
  },
  {
    id: "gal-handrail-1",
    title: "Staircase Handrail & Gallery Elevation",
    category: "Handrails",
    src: "/images/projects/dining-interior-1.webp",
    alt: "Walnut wood and matte-black vertical spindle staircase handrail overlooking the dining hall",
    projectSlug: "elegant-dining-and-staircase-interiors",
    aspect: "tall",
  },
  {
    id: "gal-kitchen-3",
    title: "Integrated Kitchen & Dining Transition",
    category: "Modular Kitchens",
    src: "/images/projects/modular-kitchen-1.webp",
    alt: "Seamless transition between modular kitchen cabinetry and dining space",
    projectSlug: "premium-modular-kitchen",
    aspect: "portrait",
  },
];

export const GALLERY_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Bedrooms",
  "Wardrobes",
  "Modular Kitchens",
  "Dining & Staircases",
  "Handrails",
  "Ceiling & Lighting",
];
