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
    heroImage: "/images/supplied/S1ecaMLg.webp",
    secondaryImage: "/images/supplied/N5D4vzvV.webp",
    benefits: [
      "End-to-end residential and commercial spatial planning",
      "Cohesive material palettes in timber, stone, metal, and soft furnishings",
      "Execution by 100+ skilled in-house craftsmen and site supervisors",
      "Backed by our dedicated post-handover maintenance team",
    ],
    deliverables: [
      "Space planning & furniture layout",
      "Material & finish specification",
      "Custom joinery & millwork",
      "Turnkey site execution",
    ],
    relatedProjectId: "modern-residence-architecture",
    seoTitle: "Home & Commercial Interior Designers in Kozhikode | MAHAL",
    seoDescription:
      "Trusted home and commercial interior designers in Nadapuram, Kallachi, Kozhikode and Calicut delivering luxury residential and commercial interiors across Kerala.",
  },
  {
    slug: "modular-kitchen",
    number: "02",
    title: "Modular Kitchen",
    shortDescription:
      "Contemporary modular kitchens combining functionality, elegance and efficient storage solutions.",
    fullDescription:
      "Engineered for everyday ergonomics and architectural calm, our modular kitchens in Nadapuram, Kallachi, and Kozhikode pair handleless matte and timber finishes, soft-close hardware, tall appliance towers, and under-cabinet task lighting tailored to Kerala homes.",
    heroImage: "/images/concept/modular-kitchen.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/posters/project-walkthrough-2.webp",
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
    seoTitle: "Modular Kitchen in Nadapuram | MAHAL",
    seoDescription:
      "Custom modular kitchens in Nadapuram, Kallachi and Kozhikode by MAHAL INTERIOR LLP featuring handleless cabinets, smart storage and precision execution.",
  },
  {
    slug: "bedroom-interiors",
    number: "03",
    title: "Bedroom Interiors",
    shortDescription:
      "Customized bedroom furniture, wardrobes and sophisticated interior finishes.",
    fullDescription:
      "Designed as tranquil private sanctuaries, our bedroom interiors in Kozhikode and Nadapuram integrate customized bedroom sets, fluted headboard wall panelling, mirrored or matte full-height wardrobes, bedside joinery, and layered ambient lighting.",
    heroImage: "/images/supplied/DJs1x69X.webp",
    secondaryImage: "/images/supplied/4TfbLAzN.webp",
    benefits: [
      "Floor-to-ceiling wardrobes with mirrored, glass, or matte finishes",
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
    seoTitle: "Bedroom Interior Designers in Kozhikode | MAHAL",
    seoDescription:
      "Bespoke bedroom interior design in Kozhikode and Nadapuram with customized bedroom sets, wardrobes, wall panelling and warm ambient lighting by MAHAL.",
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
    secondaryImage: "/images/supplied/HTskJact.webp",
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
    seoTitle: "3D Interior Design in Kozhikode | MAHAL",
    seoDescription:
      "Photorealistic 3D interior design and visualization in Kozhikode and Nadapuram by MAHAL INTERIOR LLP so you can preview materials and layouts before execution.",
  },
  {
    slug: "curtains",
    number: "05",
    title: "Curtains",
    shortDescription:
      "Elegant curtains and window treatments that enhance the character of interior spaces.",
    fullDescription:
      "Window treatments soften architectural lines and shape natural daylight. We tailor customized curtains in Nadapuram, Kallachi, and Kozhikode—including full-height sheer and blackout drapery, concealed ceiling tracks, and blinds that harmonize with your room palette.",
    heroImage: "/images/supplied/HTskJact.webp",
    secondaryImage: "/images/supplied/aExupUBg.webp",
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
    relatedProjectId: "upholstered-bedroom-suite",
    seoTitle: "Customized Curtains in Nadapuram | MAHAL",
    seoDescription:
      "Customized curtains and window treatments in Nadapuram, Kallachi and Kozhikode by MAHAL INTERIOR LLP featuring full-height sheer and blackout drapery.",
  },
  {
    slug: "handrails",
    number: "06",
    title: "Handrails",
    shortDescription:
      "Stylish and functional staircase handrails that complement architectural design.",
    fullDescription:
      "A staircase is often the sculptural centerpiece of a home or commercial lobby. We craft durable, architecturally aligned handrails combining seasoned timber, matte-black steel balusters, and clean-line detailing.",
    heroImage: "/images/posters/project-walkthrough-3.webp",
    secondaryImage: "/images/posters/dining-interior.webp",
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
    relatedProjectId: "floating-timber-staircase",
    seoTitle: "Staircase Handrail Designs in Kozhikode | MAHAL",
    seoDescription:
      "Modern staircase handrails in Kozhikode and Nadapuram by MAHAL INTERIOR LLP crafted in seasoned timber and matte metal to complement your interiors.",
  },
  {
    slug: "ceiling-design",
    number: "07",
    title: "Ceiling Design",
    shortDescription:
      "Modern ceiling solutions incorporating elegant finishes and architectural lighting.",
    fullDescription:
      "Architectural ceilings define volume, conceal services, and cast warm ambient glow across walls and cabinetry. We design and execute false ceiling and gypsum ceiling designs in Nadapuram, Kozhikode, and Calicut with recessed spotlights and indirect LED strips.",
    heroImage: "/images/concept/ceiling.jpg",
    heroImageIsIllustrative: true,
    secondaryImage: "/images/projects/modular-kitchen-2.webp",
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
    relatedProjectId: "classic-dining-coffered-ceiling",
    seoTitle: "False Ceiling Design in Kozhikode | MAHAL",
    seoDescription:
      "Modern false ceiling and gypsum ceiling design in Nadapuram, Kozhikode and Calicut with recessed spotlights and warm cove lighting by MAHAL INTERIOR LLP.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
