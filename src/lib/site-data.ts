import {
  Bath,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Hammer,
  HardHat,
  House,
  LineChart,
  Paintbrush,
  Ruler,
  ShieldCheck,
  Sofa,
  Wrench,
} from "lucide-react";

export const company = {
  name: "Apex Renovation Co.",
  tagline: "Beautiful, practical renovations built around the way you live.",
  email: "hello@apexrenovation.co",
  phone: "+1 (312) 555-0147",
  address: "815 West Fulton Market, Chicago, IL",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export const metrics = [
  { value: "180+", label: "Homes renovated" },
  { value: "12+", label: "Years in remodeling" },
  { value: "4.9/5", label: "Average client rating" },
  { value: "96%", label: "On-time completion rate" },
];

export const services = [
  {
    title: "Kitchen Remodeling",
    description:
      "Custom layouts, cabinetry planning, countertop coordination, lighting, finishes, and installation management.",
    icon: House,
  },
  {
    title: "Bathroom Renovation",
    description:
      "Modern bathrooms with careful waterproofing, tile work, fixtures, storage, and clean finish details.",
    icon: Bath,
  },
  {
    title: "Whole-Home Renovation",
    description:
      "Full interior remodels for older homes, investment properties, and growing families that need better flow.",
    icon: Hammer,
  },
  {
    title: "Interior Design",
    description:
      "Material palettes, fixture selection, color planning, and room styling that make decisions easier.",
    icon: Paintbrush,
  },
  {
    title: "Planning & Estimates",
    description:
      "Scope reviews, budget ranges, construction timelines, and practical advice before work begins.",
    icon: Ruler,
  },
  {
    title: "Repairs & Maintenance",
    description:
      "Punch-list repairs, fixture updates, finish work, and ongoing support after larger renovation projects.",
    icon: Wrench,
  },
];

export const projects = [
  {
    title: "Bright Kitchen Transformation",
    category: "Kitchen Remodel",
    description:
      "A dated kitchen redesigned with better storage, improved lighting, durable surfaces, and a larger island.",
    result: "Completed in 6 weeks",
    image: "/images/kitchen-remodel.jpg",
  },
  {
    title: "Open-Plan Family Living",
    category: "Whole-Home Renovation",
    description:
      "A main-floor renovation that connected the kitchen, dining, and living spaces for a more flexible layout.",
    result: "32% more usable living area",
    image: "/images/living-room.jpg",
  },
  {
    title: "Modern City Apartment Refresh",
    category: "Interior Upgrade",
    description:
      "New flooring, lighting, paint, millwork, and built-in storage for a compact apartment with premium finishes.",
    result: "Finished ahead of schedule",
    image: "/images/modern-interior.jpg",
  },
];

export const values = [
  {
    title: "Clear Scope",
    description:
      "Every project starts with a written scope, realistic budget range, and timeline before work begins.",
    icon: ClipboardCheck,
  },
  {
    title: "Skilled Craftsmanship",
    description:
      "Our crews focus on clean installation, durable materials, and finish details clients can see every day.",
    icon: HardHat,
  },
  {
    title: "Respectful Job Sites",
    description:
      "We protect occupied homes, manage dust and cleanup, and communicate schedule changes quickly.",
    icon: ShieldCheck,
  },
  {
    title: "Real Project Visibility",
    description:
      "Clients get progress updates, milestone check-ins, and direct answers from a dedicated project lead.",
    icon: LineChart,
  },
];

export const team = [
  {
    name: "Nora Ellis",
    role: "Founder & Project Director",
    bio: "Leads client planning, scheduling, and quality checks across residential renovation projects.",
  },
  {
    name: "Marcus Lee",
    role: "Lead Carpenter",
    bio: "Oversees framing, millwork, installations, and the craftsmanship standards on site.",
  },
  {
    name: "Elena Brooks",
    role: "Interior Consultant",
    bio: "Guides layout decisions, finish selections, and material palettes for homeowners.",
  },
];

export const processSteps = [
  "Consult",
  "Plan",
  "Build",
  "Reveal",
];

export const credibility = [
  { label: "Licensed & insured", icon: CheckCircle2 },
  { label: "Dedicated project lead", icon: Building2 },
  { label: "Design support included", icon: Sofa },
];
