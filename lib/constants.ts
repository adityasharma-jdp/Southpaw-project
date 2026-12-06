export const BUSINESS_INFO = {
  name: "Southpaw Fight Club",
  shortName: "SOUTHPAW",
  category: "Premium Luxury Gym & Boxing Club",
  tagline: "BUILT TO FIGHT. TRAIN TO DOMINATE.",
  supportingCopy:
    "Your journey towards strength, discipline and fitness starts here.",
  location: "Naultha, Panipat, Haryana, India",
  shortLocation: "NAULTHA, PANIPAT, HARYANA",
  phoneDisplay: "+91 9424284503",
  phoneHref: "tel:+919424284503",
  whatsappBase: "https://wa.me/919424284503",
  instagramUrl: "https://www.instagram.com/aaditya_mindset_05/",
  instagramHandle: "@aaditya_mindset_05",
  headTrainer: {
    name: "Aaditya",
    designation: "PTI",
    headline: "TRAIN WITH PURPOSE.",
    bio: "Leading every session at Southpaw Fight Club with structured discipline, technical boxing fundamentals, and focused physical conditioning. Whether stepping onto the canvas for the first time or pushing past personal strength plateaus, training under Aaditya (PTI) is built around precision, consistency, and measurable effort.",
    image: "/images/trainer-placeholder.jpg",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Hello Southpaw Fight Club! I am interested in joining your gym. Please share membership details.",
  heroJoin:
    "Hello Southpaw Fight Club! I want to join the club in Naultha, Panipat. Please share membership details.",
  monthlyMembership:
    "Hello Southpaw Fight Club! I am interested in the Monthly Membership (₹700 / 1 Month). Please share joining details.",
  yearlyMembership:
    "Hello Southpaw Fight Club! I am interested in the Yearly Membership (₹8,200 / 12 Months). Please share joining details.",
  boxingTraining:
    "Hello Southpaw Fight Club! I am interested in Boxing Training. Please share training and membership details.",
  weightTraining:
    "Hello Southpaw Fight Club! I am interested in Weight Training. Please share training and membership details.",
  personalTraining:
    "Hello Southpaw Fight Club! I am interested in Personal Training with Coach Aaditya (PTI). Please share details.",
  conditioning:
    "Hello Southpaw Fight Club! I am interested in Strength & Conditioning. Please share training and membership details.",
  trainerEnquiry:
    "Hello Southpaw Fight Club! I would like to train with Head Trainer Aaditya (PTI). Please share session and membership details.",
} as const;

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Programs", href: "#programs", id: "programs" },
  { label: "Trainer", href: "#trainer", id: "trainer" },
  { label: "Membership", href: "#membership", id: "membership" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export interface TrainingProgram {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "boxing-training",
    number: "01",
    title: "BOXING TRAINING",
    subtitle: "FOOTWORK • TECHNIQUE • CONDITIONING",
    description:
      "Develop boxing fundamentals, technique, movement, coordination, and fighting fitness.",
    benefits: [
      "Stance, guard, and clean punch mechanics",
      "Footwork drills, ring balance, and coordination",
      "Heavy bag work and fighting fitness conditioning",
    ],
    image: "/images/program-boxing.jpg",
    imageAlt: "Boxing training heavy bag session at Southpaw Fight Club",
    whatsappMessage: WHATSAPP_MESSAGES.boxingTraining,
    ctaLabel: "ENQUIRE FOR BOXING",
  },
  {
    id: "weight-training",
    number: "02",
    title: "WEIGHT TRAINING",
    subtitle: "HYPERTROPHY • FORM • RESISTANCE",
    description:
      "Build strength and improve physical fitness through structured resistance training.",
    benefits: [
      "Structured progressive resistance programming",
      "Compound lifts and controlled movement mechanics",
      "Balanced muscular strength and joint stability",
    ],
    image: "/images/program-weights.jpg",
    imageAlt: "Weight training plates and dumbbells at Southpaw Fight Club",
    whatsappMessage: WHATSAPP_MESSAGES.weightTraining,
    ctaLabel: "ENQUIRE FOR WEIGHTS",
  },
  {
    id: "personal-training",
    number: "03",
    title: "PERSONAL TRAINING",
    subtitle: "1-ON-1 COACHING • PRECISION • ACCOUNTABILITY",
    description:
      "Individualized coaching and fitness guidance based on personal goals.",
    benefits: [
      "Direct technical feedback and form correction",
      "Focused pad work and tailored training pacing",
      "Consistent accountability aligned to your goals",
    ],
    image: "/images/program-personal.jpg",
    imageAlt: "One-on-one personal training session at Southpaw Fight Club",
    whatsappMessage: WHATSAPP_MESSAGES.personalTraining,
    ctaLabel: "ENQUIRE FOR 1-ON-1",
  },
  {
    id: "strength-conditioning",
    number: "04",
    title: "STRENGTH & CONDITIONING",
    subtitle: "ENDURANCE • POWER • ATHLETICISM",
    description:
      "Improve strength, endurance, conditioning, and overall athletic performance.",
    benefits: [
      "High-output metabolic and stamina circuits",
      "Explosive rotational and full-body power work",
      "Work capacity built for sustained performance",
    ],
    image: "/images/program-conditioning.jpg",
    imageAlt:
      "Strength and conditioning kettlebells and battle ropes at Southpaw Fight Club",
    whatsappMessage: WHATSAPP_MESSAGES.conditioning,
    ctaLabel: "EXPLORE CONDITIONING",
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  optionValue: string;
  price: string;
  duration: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "monthly",
    name: "MONTHLY MEMBERSHIP",
    optionValue: "Monthly Membership ₹700",
    price: "₹700",
    duration: "1 Month",
    description:
      "Flexible month-to-month access to start your training journey with full discipline.",
    highlights: [
      "Full 1-Month Club Access",
      "Boxing & Weight Training Floor",
      "Guidance from Head Trainer Aaditya (PTI)",
    ],
    ctaLabel: "ENQUIRE FOR MONTHLY MEMBERSHIP",
    whatsappMessage: WHATSAPP_MESSAGES.monthlyMembership,
    featured: false,
  },
  {
    id: "yearly",
    name: "YEARLY MEMBERSHIP",
    optionValue: "Yearly Membership ₹8,200",
    price: "₹8,200",
    duration: "12 Months",
    description:
      "Commit to a full year of consistent strength, boxing skill, and disciplined progress.",
    highlights: [
      "Full 12-Month Club Access",
      "Boxing & Weight Training Floor",
      "Long-Term Consistency & Progress Focus",
    ],
    ctaLabel: "ENQUIRE FOR YEARLY MEMBERSHIP",
    whatsappMessage: WHATSAPP_MESSAGES.yearlyMembership,
    featured: true,
  },
];

export type GalleryCategory =
  | "All"
  | "Gym Interior"
  | "Boxing Training"
  | "Weight Training"
  | "Fitness Equipment"
  | "Training Sessions"
  | "Trainer Photography";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "tall" | "wide" | "square";
  isPlaceholder?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Gym Interior",
  "Boxing Training",
  "Weight Training",
  "Fitness Equipment",
  "Training Sessions",
  "Trainer Photography",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    src: "/images/hero-boxing.jpg",
    alt: "Southpaw Fight Club boxing athlete preparing under red spotlight",
    title: "Fight Club Focus",
    category: "Boxing Training",
    aspect: "wide",
  },
  {
    id: "gal-2",
    src: "/images/about-club.jpg",
    alt: "Heavy punching bags and dark steel training racks inside the gym",
    title: "Heavy Bag Alley",
    category: "Gym Interior",
    aspect: "tall",
  },
  {
    id: "gal-3",
    src: "/images/program-boxing.jpg",
    alt: "Boxer striking black heavy bag with chalk dust in red light",
    title: "Heavy Bag Impact",
    category: "Boxing Training",
    aspect: "square",
  },
  {
    id: "gal-4",
    src: "/images/program-weights.jpg",
    alt: "Matte black calibrated plates and dumbbells in dark weight room",
    title: "Resistance & Iron",
    category: "Weight Training",
    aspect: "square",
  },
  {
    id: "gal-5",
    src: "/images/gallery-gloves.jpg",
    alt: "Matte black leather boxing gloves and wraps on dark steel bench",
    title: "Tools of Discipline",
    category: "Fitness Equipment",
    aspect: "tall",
  },
  {
    id: "gal-6",
    src: "/images/program-personal.jpg",
    alt: "Pad work and coaching focus session between trainer and boxer",
    title: "Pad Work Precision",
    category: "Training Sessions",
    aspect: "wide",
  },
  {
    id: "gal-7",
    src: "/images/program-conditioning.jpg",
    alt: "Kettlebells and battle ropes on dark conditioning turf",
    title: "Conditioning Zone",
    category: "Fitness Equipment",
    aspect: "square",
  },
  {
    id: "gal-8",
    src: "/images/gallery-ring.jpg",
    alt: "Dark boxing ring corner ropes under arena spotlight",
    title: "Inside The Corner",
    category: "Gym Interior",
    aspect: "wide",
  },
  {
    id: "gal-9",
    src: "/images/trainer-placeholder.jpg",
    alt: "Editorial silhouette portrait placeholder for Head Trainer Aaditya PTI",
    title: "Coach Aaditya (PTI) — Portrait Placeholder",
    category: "Trainer Photography",
    aspect: "tall",
    isPlaceholder: true,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Focused Training",
    description:
      "Distraction-free training atmosphere built for serious effort, clean execution, and daily progress.",
    iconName: "Target",
  },
  {
    number: "02",
    title: "Boxing & Fitness",
    description:
      "Authentic boxing fundamentals paired seamlessly with structured strength and athletic fitness.",
    iconName: "Flame",
  },
  {
    number: "03",
    title: "Strength Development",
    description:
      "Intentional resistance training focused on real strength, posture, and physical resilience.",
    iconName: "Dumbbell",
  },
  {
    number: "04",
    title: "Personal Coaching",
    description:
      "Attentive guidance from Head Trainer Aaditya (PTI) tailored to your pace and individual goals.",
    iconName: "Shield",
  },
  {
    number: "05",
    title: "Consistent Progress",
    description:
      "Built on repeatable habits and steady conditioning rather than short-lived fitness trends.",
    iconName: "TrendingUp",
  },
  {
    number: "06",
    title: "Fitness Community",
    description:
      "Train alongside driven members in Naultha, Panipat who respect discipline, effort, and mutual growth.",
    iconName: "Users",
  },
] as const;

export const ABOUT_PILLARS = [
  "Strength",
  "Discipline",
  "Fitness",
  "Boxing",
  "Consistency",
  "Personal Development",
] as const;
