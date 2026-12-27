export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  heroImageIsIllustrative?: boolean;
  secondaryImage: string;
  secondaryImageIsIllustrative?: boolean;
  benefits: string[];
  deliverables: string[];
  relatedProjectId?: string;
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "interior-design",
    number: "01",
    title: "Interior Design",
    shortDescription:
      "Premium residential and commercial interior design solutions tailored to individual spaces.",
    fullDescription:
      "From private residences and luxury apartments to resorts, hotels, hospitals, and shopping malls across Kerala, MAHAL INTERIOR LLP delivers cohesive turnkey interior architecture. Every space is planned around natural light, circulation, material longevity, and refined proportion.",
    heroImage: "/images/concept/living-room.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/concept/dining-room.jpg",
    secondaryImageIsIllustrative: true,
    benefits: [
      "End-to-end residential and commercial spatial planning",
      "Cohesive material palettes in timber, limestone, stone, and soft furnishings",
      "Execution by 100+ skilled in-house craftsmen and site supervisors",
      "Backed by our dedicated post-handover maintenance team",
    ],
    deliverables: [
      "Space planning & furniture layout",
      "Material & finish specification",
      "Custom joinery & millwork",
      "Turnkey site execution",
    ],
    relatedProjectId: "dining-staircase",
    seoTitle: "Interior Design in Kozhikode & Nadapuram | MAHAL INTERIOR LLP",
    seoDescription:
      "Bespoke residential and commercial interior design solutions in Nadapuram, Kallachi, and Kozhikode, Kerala by MAHAL INTERIOR LLP.",
  },
  {
    slug: "modular-kitchen",
    number: "02",
    title: "Modular Kitchen",
    shortDescription:
      "Contemporary modular kitchens combining functionality, elegance and efficient storage solutions.",
    fullDescription:
      "Engineered for everyday ergonomics and architectural calm, our modular kitchens pair handleless matte and smoked timber finishes, soft-close hardware, tall appliance towers, and under-cabinet task lighting tailored to Kerala homes.",
    heroImage: "/images/concept/modular-kitchen.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/posters/modular-kitchen.webp",
    secondaryImageIsIllustrative: false,
    benefits: [
      "Ergonomic L-shaped, U-shaped, parallel, and island kitchen layouts",
      "Moisture-resistant carcasses and precision edge-banded shutters",
      "Integrated tall pantry, oven towers, and illuminated crockery units",
      "Seamless under-cabinet LED task lighting and concealed routing",
    ],
    deliverables: [
      "3D kitchen elevation & workflow zoning",
      "Custom cabinetry & countertop integration",
      "Hardware, organizers & appliance housing",
      "Precision installation & alignment",
    ],
    relatedProjectId: "modular-kitchen",
    seoTitle: "Modular Kitchen in Kozhikode & Nadapuram | MAHAL INTERIOR LLP",
    seoDescription:
      "Contemporary handleless modular kitchens with smart storage and premium finishes in Nadapuram, Kallachi, Kozhikode.",
  },
  {
    slug: "bedroom-interiors",
    number: "03",
    title: "Bedroom Interiors",
    shortDescription:
      "Customized bedroom furniture, wardrobes and sophisticated interior finishes.",
    fullDescription:
      "Designed as tranquil private sanctuaries, our bedroom interiors integrate custom upholstered beds, fluted headboard wall panelling, mirrored or bronze-glass full-height wardrobes, bedside joinery, and layered ambient lighting.",
    heroImage: "/images/concept/bedroom.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/concept/wardrobes.jpg",
    secondaryImageIsIllustrative: true,
    benefits: [
      "Floor-to-ceiling wardrobes with mirrored, smoked glass, or matte finishes",
      "Bespoke headboards, fluted panelling, and acoustic softness",
      "Optimized internal wardrobe organizers for effortless daily living",
      "Warm indirect lighting for restful evening ambiance",
    ],
    deliverables: [
      "Custom bed & side-table joinery",
      "Full-height modular or walk-in wardrobes",
      "Feature wall panelling & dressing units",
      "Coordinated soft furnishings & lighting",
    ],
    relatedProjectId: "contemporary-bedroom",
    seoTitle: "Bedroom Interior Design in Kozhikode | MAHAL INTERIOR LLP",
    seoDescription:
      "Luxury bedroom interiors, custom wardrobes, and wall panelling in Kozhikode and Nadapuram by MAHAL INTERIOR LLP.",
  },
  {
    slug: "3d-design",
    number: "04",
    title: "3D Interior Design",
    shortDescription:
      "Visualize interior concepts, materials and layouts before project execution.",
    fullDescription:
      "Eliminate guesswork before site work begins. Our 3D visualization studio translates floor plans into photorealistic views, allowing you to review proportions, lighting moods, ceiling profiles, and material combinations with complete clarity.",
    heroImage: "/images/editorial/design-studio-materials.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/concept/commercial.jpg",
    secondaryImageIsIllustrative: true,
    benefits: [
      "True-to-scale spatial previews before fabrication starts",
      "Accurate comparison of veneers, laminates, stones, and paint tones",
      "Early detection of electrical, lighting, and furniture clearance conflicts",
      "Faster, more confident material sign-offs for residential and commercial clients",
    ],
    deliverables: [
      "2D furniture & electrical layout drawings",
      "Photorealistic 3D interior renders",
      "Material & lighting mood boards",
      "Revision rounds prior to execution",
    ],
    seoTitle: "3D Interior Design & Visualization in Kozhikode | MAHAL INTERIOR LLP",
    seoDescription:
      "Photorealistic 3D interior design visualization and material planning in Kozhikode, Kerala by MAHAL INTERIOR LLP.",
  },
  {
    slug: "curtains",
    number: "05",
    title: "Curtains",
    shortDescription:
      "Elegant curtains and window treatments that enhance the character of interior spaces.",
    fullDescription:
      "Window treatments soften architectural lines and shape natural daylight. We tailor full-height sheer and blackout drapery, concealed ceiling tracks, and motorized or manual blinds that harmonize with your room palette.",
    heroImage: "/images/concept/curtains.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/projects/luxury-bedroom-2.webp",
    secondaryImageIsIllustrative: false,
    benefits: [
      "Full-height ripple-fold and pleated drapery tailored to window proportions",
      "Layered sheer and blackout fabrics for privacy and daylight control",
      "Concealed pelmet and ceiling track integration",
      "Curated neutral linens, textured weaves, and hotel-grade hardware",
    ],
    deliverables: [
      "On-site window measurement",
      "Fabric & sheer curation",
      "Concealed track & rod installation",
      "Steaming & final drape dressing",
    ],
    relatedProjectId: "contemporary-bedroom",
    seoTitle: "Luxury Curtains & Window Treatments in Kozhikode | MAHAL INTERIOR LLP",
    seoDescription:
      "Custom full-height curtains, sheer drapery, and architectural window treatments in Nadapuram and Kozhikode.",
  },
  {
    slug: "handrails",
    number: "06",
    title: "Handrails",
    shortDescription:
      "Stylish and functional staircase handrails that complement architectural design.",
    fullDescription:
      "A staircase is often the sculptural centerpiece of a home or commercial lobby. We craft durable, architecturally aligned handrails combining seasoned espresso-toned timber, matte onyx steel balusters, and clean-line detailing.",
    heroImage: "/images/concept/handrails.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/projects/dining-interior-1.webp",
    secondaryImageIsIllustrative: false,
    benefits: [
      "Precision-aligned timber top rails with powder-coated metal spindles",
      "Custom profiles matched to staircase treads and gallery landings",
      "Child-safe spacing with rigid structural anchoring",
      "Seamless coordination with surrounding doors and wall panelling",
    ],
    deliverables: [
      "Staircase & gallery rail measurement",
      "Timber, metal, or glass balustrade fabrication",
      "Structural anchoring & finishing",
      "Final polish & safety inspection",
    ],
    relatedProjectId: "dining-staircase",
    seoTitle: "Staircase Handrails & Balustrades in Kozhikode | MAHAL INTERIOR LLP",
    seoDescription:
      "Custom architectural staircase handrails in wood and metal for homes and commercial spaces in Kozhikode, Kerala.",
  },
  {
    slug: "ceiling-design",
    number: "07",
    title: "Ceiling Design",
    shortDescription:
      "Modern ceiling solutions incorporating elegant finishes and architectural lighting.",
    fullDescription:
      "Architectural ceilings define volume, conceal services, and cast warm ambient glow across walls and cabinetry. We design and execute minimalist gypsum, coffered, and timber-accented ceilings with recessed spotlights and indirect LED strips.",
    heroImage: "/images/concept/ceiling.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/projects/modular-kitchen-2.webp",
    secondaryImageIsIllustrative: false,
    benefits: [
      "Clean minimalist profiles with concealed LED cove illumination",
      "Recessed architectural downlights and spotlight zoning",
      "Moisture-resistant board selection suited for Kerala's climate",
      "Integrated curtain pelmets and AC ducting concealment",
    ],
    deliverables: [
      "Reflected ceiling & lighting layout",
      "Gypsum & timber ceiling framing",
      "Cove & recessed fixture coordination",
      "Seamless putty & matte finish painting",
    ],
    relatedProjectId: "modular-kitchen",
    seoTitle: "Ceiling Design in Nadapuram & Kozhikode | MAHAL INTERIOR LLP",
    seoDescription:
      "Modern false ceiling design with architectural cove lighting in Nadapuram, Kallachi, and Kozhikode by MAHAL INTERIOR LLP.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
