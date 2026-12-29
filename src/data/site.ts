export const SITE_CONFIG = {
  name: "MAHAL INTERIOR LLP",
  shortName: "MAHAL",
  legalName: "MAHAL INTERIOR LLP",
  primaryTagline: "EXPERIENCE THE ART OF LUXURY.",
  secondaryTagline: "Experience the Difference. Experience Excellence.",
  description:
    "MAHAL INTERIOR LLP delivers bespoke residential and commercial interior solutions in Nadapuram, Kallachi, Kozhikode, Kerala — combining 17+ years of industry experience, refined craftsmanship, and architectural execution.",
  domain: "https://mahal-interior-llp.vercel.app",
  logo: "/images/mahal-logo.png",
  address: "Nadapuram, Kallachi, Kozhikode, Kerala, India.",
  city: "Kozhikode",
  region: "Kerala",
  country: "India",
  phones: [
    {
      display: "+91 90483 10317",
      href: "tel:+919048310317",
      raw: "919048310317",
      primary: true,
    },
    {
      display: "+91 88913 76317",
      href: "tel:+918891376317",
      raw: "918891376317",
      primary: false,
    },
  ],
  email: "mahalgalery@gmail.com",
  emailHref: "mailto:mahalgalery@gmail.com",
  whatsapp: {
    number: "919048310317",
    baseUrl: "https://wa.me/919048310317",
    defaultMessage:
      "Hello MAHAL INTERIOR LLP, I would like to know more about your interior design services.",
  },
  social: {
    instagram:
      "https://www.instagram.com/mahalinteriors_?utm_source=qr&jplx=dWI2M2t2bnF1YW0w",
    facebook: "https://www.facebook.com/share/1BX2xWCMyT/",
    youtube: "https://youtube.com/@mahalinterior?si=eYFI5T3pJPoyFiwE",
    googleBusiness:
      "https://www.google.com/maps/place/Mahal+interior+solutions,+Nadapuram,+Kallachi,+Keralam+673506/@11.6877345,75.6725224,15z/data=!4m6!3m5!1s0x3ba681df50f63c11:0x9d0ab7b0b52d44e3!8m2!3d11.6877345!4d75.6725224!16s%2Fg%2F11wmsbwgq8?g_ep=Eg1tbF8yMDI2MTIxNV8wIOC7DCoASAJQAQ%3D%3D",
  },
  stats: [
    {
      value: 17,
      suffix: "+",
      label: "Years",
      sublabel: "Industry Experience",
    },
    {
      value: 200,
      suffix: "+",
      label: "Projects",
      sublabel: "Completed Annually",
    },
    {
      value: 100,
      suffix: "+",
      label: "Workforce",
      sublabel: "Skilled Professionals",
    },
    {
      value: null,
      textValue: "Dedicated",
      label: "Maintenance Team",
      sublabel: "Ongoing Customer Support",
    },
  ],
  sectors: [
    {
      name: "Luxury Homes",
      note: "Bespoke residences crafted for serene everyday living.",
    },
    {
      name: "Apartments",
      note: "Space-intelligent modern interiors with refined detailing.",
    },
    {
      name: "Resorts",
      note: "Hospitality environments rooted in warmth and calm.",
    },
    {
      name: "Hotels",
      note: "Architectural lobbies, suites, and signature dining spaces.",
    },
    {
      name: "Hospitals",
      note: "Hygienic, soothing, and functional healthcare interiors.",
    },
    {
      name: "Shopping Malls",
      note: "High-impact commercial retail and circulation spaces.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Consultation",
      description:
        "Understanding your space, lifestyle or commercial requirements, budget framework, and architectural timeline.",
    },
    {
      step: "02",
      title: "Concept Development",
      description:
        "Establishing spatial flow, material mood, lighting direction, and bespoke furniture proportions.",
    },
    {
      step: "03",
      title: "3D Visualization",
      description:
        "Photorealistic spatial previews so every finish, ceiling profile, and joinery detail is clear before execution.",
    },
    {
      step: "04",
      title: "Material Selection",
      description:
        "Curating veneers, laminates, stones, hardware, fabrics, and architectural lighting from trusted sources.",
    },
    {
      step: "05",
      title: "Execution and Installation",
      description:
        "Precision fabrication and on-site installation led by our 100+ skilled professionals with strict quality checks.",
    },
    {
      step: "06",
      title: "Maintenance and Support",
      description:
        "Continued peace of mind with our dedicated maintenance team for ongoing care and after-handover support.",
    },
  ],
  glory2027: {
    badge: "UPCOMING MILESTONE",
    title: "MAHAL GLORY 2027",
    headline: "100 DAYS. 300 PROJECTS.",
    description:
      "A new milestone in our journey towards excellence, growth and customer satisfaction.",
  },
  vision: {
    heading: "Our Vision",
    statement: "To become Kerala's No. 1 Interior Solutions Company.",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage ?? SITE_CONFIG.whatsapp.defaultMessage;
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(msg)}`;
}
