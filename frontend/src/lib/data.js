/* Centralised static content powering the marketing site.
   Replace with CMS data later — shape mirrors admin API responses. */

import {
  Code2, Globe, ShoppingBag, LayoutTemplate, GraduationCap, Stethoscope, UtensilsCrossed,
  Building2, Search, Megaphone, Palette, Cpu, Workflow, Wrench, Server, Bot, Briefcase, Rocket,
  Sparkles, Layers, BarChart3, ShieldCheck, Smartphone, Database, Cloud, Brain, Hotel, Car,
  Factory, Heart,
} from "lucide-react";

export const SITE = {
  name: "Neurix Solutions",
  tagline: "AI-powered software studio engineering premium digital products.",
  founder: "Sanket Khedkar",
  cofounder: "Yogesh Sable",
  email: "contact.neurixsolutions@gmail.com",
  website: "neurixsolutions.com",
  phone: "+91 9175827312",
  phoneRaw: "919175827312", // for WhatsApp wa.me links — no '+'
  location: {
    city: "Chhatrapati Sambhajinagar",
    state: "Maharashtra",
    country: "India",
    full: "Chhatrapati Sambhajinagar, Maharashtra, India",
    reach: "Available Worldwide",
  },
  hours: {
    days: "Monday – Friday",
    time: "9:00 AM – 5:00 PM",
    tz: "IST",
    full: "Mon – Fri · 9:00 AM – 5:00 PM (IST)",
  },
  socials: {
    twitter: "https://twitter.com/",
    linkedin: "https://linkedin.com/",
    github: "https://github.com/",
    instagram: "https://instagram.com/",
  },
};

// Quick mailto / wa.me helpers
export const mailto = (subject = "Project enquiry — Neurix Solutions") =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export const whatsapp = (text = "Hi Neurix Solutions, I'd like to discuss a project.") =>
  `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(text)}`;

export const NAV_LINKS = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Process", to: "/process" },
  { label: "Pricing", to: "/pricing" },
  { label: "Industries", to: "/industries" },
  { label: "About", to: "/about" },
];

export const SERVICES = [
  { slug: "web-development", title: "Website Development", desc: "Modern, lightning-fast websites tailored to your brand and built for scale.", icon: Globe },
  { slug: "web-apps", title: "Custom Web Applications", desc: "Production-grade SaaS, internal tools and dashboards with elegant UX.", icon: Code2 },
  { slug: "ecommerce", title: "E‑Commerce Development", desc: "High-converting storefronts on Shopify, Next.js & headless commerce stacks.", icon: ShoppingBag },
  { slug: "landing-pages", title: "Landing Pages", desc: "Conversion-obsessed landing experiences ready to launch in days.", icon: LayoutTemplate },
  { slug: "ui-ux", title: "UI / UX Design", desc: "Beautiful, accessible interfaces grounded in user research and data.", icon: Palette },
  { slug: "branding", title: "Brand Identity", desc: "Logo systems, guidelines and brand worlds that feel inevitable.", icon: Sparkles },
  { slug: "seo", title: "SEO", desc: "Technical SEO, content strategy and authority building that compounds.", icon: Search },
  { slug: "social", title: "Social Media Marketing", desc: "Paid + organic playbooks tuned for ROI across every channel.", icon: Megaphone },
  { slug: "ai-automation", title: "AI Automation", desc: "Custom AI agents, copilots and RAG pipelines wired into your business.", icon: Bot },
  { slug: "business-automation", title: "Business Automation", desc: "Workflows, integrations and back-office tools that remove busywork.", icon: Workflow },
  { slug: "maintenance", title: "Maintenance", desc: "Proactive monitoring, updates and incident response so you sleep well.", icon: Wrench },
  { slug: "hosting", title: "Hosting & DevOps", desc: "Production hosting on Vercel, Render, Cloudflare with CI/CD baked in.", icon: Server },
];

export const VERTICAL_TEMPLATES = [
  { title: "Hospital", icon: Stethoscope },
  { title: "School", icon: GraduationCap },
  { title: "Restaurant", icon: UtensilsCrossed },
  { title: "Real Estate", icon: Building2 },
  { title: "Hotel", icon: Hotel },
  { title: "Automobile", icon: Car },
];

export const INDUSTRIES = [
  { name: "Healthcare", desc: "Hospital websites, clinic portals, online appointment booking and patient experiences." },
  { name: "Education", desc: "School, college and coaching institute websites with admissions, fee portals and parent dashboards." },
  { name: "Restaurants & Cafés", desc: "Menus, table reservations, online ordering and brand storytelling for Indian F&B." },
  { name: "Real Estate", desc: "Property listings, virtual tours, EMI calculators and lead-capture portals." },
  { name: "Hotels & Hospitality", desc: "Booking engines, room galleries, packages and review-driven landing pages." },
  { name: "Manufacturing", desc: "Product catalogues, B2B enquiry pipelines, dealer locators and ERP integrations." },
  { name: "Automobile", desc: "Showroom websites, test-drive bookings, service centres and finance lead capture." },
  { name: "Retail & E‑Commerce", desc: "Storefronts, multi-payment checkout (UPI / Razorpay) and conversion engineering." },
];

export const TECHNOLOGIES = [
  { group: "Frontend", icon: Layers, items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "GSAP"] },
  { group: "Backend", icon: Database, items: ["Node.js", "Express", "FastAPI", "GraphQL", "tRPC", "WebSockets"] },
  { group: "Data", icon: Database, items: ["MongoDB", "PostgreSQL", "Redis", "Prisma", "Supabase", "Pinecone"] },
  { group: "Cloud / DevOps", icon: Cloud, items: ["Vercel", "Render", "AWS", "Cloudflare", "Docker", "GitHub Actions"] },
  { group: "Payments / India", icon: ShoppingBag, items: ["Razorpay", "UPI", "Cashfree", "Stripe"] },
  { group: "Mobile", icon: Smartphone, items: ["React Native", "Expo", "PWA", "Capacitor"] },
];

export const PROCESS_STEPS = [
  { n: "01", title: "Discover", desc: "Workshops, audits and goal-setting. We learn the business before pixels.", icon: Sparkles },
  { n: "02", title: "Design", desc: "Wireframes, prototypes and design systems your team will love.", icon: Palette },
  { n: "03", title: "Build", desc: "Production engineering with TypeScript, tests and CI/CD from day one.", icon: Code2 },
  { n: "04", title: "Launch", desc: "Performance, SEO and observability handled before traffic arrives.", icon: Rocket },
  { n: "05", title: "Grow", desc: "Experiments, analytics and AI automation that compound results.", icon: BarChart3 },
];

export const FEATURES = [
  { title: "Performance obsessed", desc: "Lighthouse 95+ on every site we ship.", icon: Cpu },
  { title: "Conversion-led design", desc: "We design to move metrics, not awards.", icon: BarChart3 },
  { title: "Made in India", desc: "Based in Chhatrapati Sambhajinagar. Serving clients worldwide.", icon: Heart },
  { title: "Security by default", desc: "Helmet, rate-limits, JWT, audited stacks.", icon: ShieldCheck },
];

export const PORTFOLIO_CATEGORIES = ["All", "Healthcare", "Hospitality", "Education", "Real Estate", "E‑Commerce", "Manufacturing"];

export const PORTFOLIO = [
  { id: 1, title: "Apollo Vihar Hospital", category: "Healthcare", tags: ["Web App", "Bookings", "React"], cover: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&q=80&auto=format&fit=crop", summary: "Multi-speciality hospital website with OPD bookings, doctor profiles and patient portal.", location: "Mumbai, Maharashtra", live: "#", code: "#" },
  { id: 2, title: "Café Madhuri", category: "Hospitality", tags: ["Landing", "Menu", "WhatsApp Orders"], cover: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1200&q=80&auto=format&fit=crop", summary: "Boutique café website with digital menu, table reservations and WhatsApp ordering.", location: "Pune, Maharashtra", live: "#", code: "#" },
  { id: 3, title: "Patil Steel Industries", category: "Manufacturing", tags: ["B2B", "Catalogue", "Enquiry"], cover: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1200&q=80&auto=format&fit=crop", summary: "Manufacturing catalogue site with dealer locator and B2B enquiry pipeline.", location: "Pune, Maharashtra", live: "#", code: "#" },
  { id: 4, title: "Brilliant Coaching Academy", category: "Education", tags: ["LMS", "Enrolments", "Razorpay"], cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=80&auto=format&fit=crop", summary: "Coaching institute portal with course pages, online enrolments and fee payments.", location: "Kota, Rajasthan", live: "#", code: "#" },
  { id: 5, title: "Sanskar International School", category: "Education", tags: ["Admissions", "Portal", "CMS"], cover: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80&auto=format&fit=crop", summary: "School website with admissions, parent portal and event management.", location: "Chhatrapati Sambhajinagar", live: "#", code: "#" },
  { id: 6, title: "Hotel Grand Sambhaji", category: "Hospitality", tags: ["Bookings", "Gallery", "SEO"], cover: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80&auto=format&fit=crop", summary: "Boutique hotel booking engine with seasonal packages and high-conversion landing.", location: "Chhatrapati Sambhajinagar", live: "#", code: "#" },
  { id: 7, title: "Skyline Properties", category: "Real Estate", tags: ["Listings", "EMI Calc", "Leads"], cover: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80&auto=format&fit=crop", summary: "Property listing platform with map search, EMI calculator and CRM hooks.", location: "Mumbai, Maharashtra", live: "#", code: "#" },
  { id: 8, title: "Patel Auto World", category: "E‑Commerce", tags: ["Showroom", "Test Drive", "Finance"], cover: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80&auto=format&fit=crop", summary: "Multi-brand car dealership site with test-drive bookings and finance lead capture.", location: "Ahmedabad, Gujarat", live: "#", code: "#" },
  { id: 9, title: "Maharaja Sweets & Snacks", category: "E‑Commerce", tags: ["Shopify", "UPI", "Razorpay"], cover: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=1200&q=80&auto=format&fit=crop", summary: "PAN-India sweets e-commerce with festival catalogues and same-day dispatch.", location: "Indore, Madhya Pradesh", live: "#", code: "#" },
];

export const CASE_STUDIES = [
  { slug: "apollo-vihar", title: "Apollo Vihar Hospital cut appointment drop-offs by 47%", client: "Apollo Vihar Hospital", industry: "Healthcare", metric: "-47% drop-off", summary: "Rebuilt OPD booking flow, surfaced doctor specialities and added WhatsApp confirmations." },
  { slug: "maharaja-sweets", title: "Maharaja Sweets clocked +62% Diwali revenue post launch", client: "Maharaja Sweets", industry: "E‑Commerce", metric: "+62% revenue", summary: "Migrated to a performance-tuned storefront with UPI, COD and Razorpay checkout." },
  { slug: "brilliant-coaching", title: "Brilliant Coaching enrolled 4,200 students online in 90 days", client: "Brilliant Coaching Academy", industry: "Education", metric: "4,200 enrolments", summary: "Built course catalogue, online enrolments and integrated Razorpay fee payments." },
];

export const PRICING = {
  // INR — One-off project pricing. Annual retainer toggle applies 20% effective discount on monthly equivalent.
  monthly: [
    {
      name: "Starter",
      price: 25000, // INR — base price; +25% deposit shown via Razorpay flow
      tagline: "For small businesses, landing pages and first websites.",
      features: ["Up to 5 pages", "Mobile-responsive design", "Basic on-page SEO", "Contact form + WhatsApp", "1 round of revisions", "Delivery in 2 weeks"],
      cta: "Start Starter",
      highlight: false,
      idealFor: "Business Website · Landing Page · Small Company Website",
    },
    {
      name: "Professional",
      price: 100000, // INR
      tagline: "Most popular — premium websites, web apps & CRMs.",
      features: ["Up to 15 pages", "Custom design system", "CMS integration", "Advanced SEO + analytics", "Admin dashboard / CRM hooks", "Razorpay / UPI payment", "Priority support", "Delivery in 4 weeks"],
      cta: "Choose Professional",
      highlight: true,
      idealFor: "Premium Business Website · Web App · CRM · Admin Dashboard · Custom Business Solutions",
    },
    {
      name: "Enterprise",
      price: null, // talk to us
      tagline: "Bespoke platforms, AI automation and dedicated squads.",
      features: ["Unlimited scope", "Dedicated team", "AI automation", "Custom integrations", "SLA & 24/7 support", "Security & compliance"],
      cta: "Talk to sales",
      highlight: false,
      idealFor: "Multi-product platforms · Enterprise integrations · Long-term retainer",
    },
  ],
};

// INR-formatter helper
export const inr = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);

// Indian-founder testimonials with branded UI Avatars (initials-based)
const avatar = (name, bg = "2563eb") =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&size=160&bold=true&font-size=0.38`;

export const TESTIMONIALS = [
  { name: "Rahul Patil", role: "MD, Patil Steel Industries", quote: "Neurix rebuilt our B2B website and dealer enquiry pipeline. Leads tripled in three months.", avatar: avatar("Rahul Patil", "2563eb") },
  { name: "Priya Sharma", role: "Owner, Café Madhuri", quote: "Our online reservations and WhatsApp orders went live in just two weeks. Weekend covers up 38%.", avatar: avatar("Priya Sharma", "7c3aed") },
  { name: "Aditya Kulkarni", role: "Director, Sanskar International School", quote: "Parents loved the new admissions portal. The team made every step painless and on-time.", avatar: avatar("Aditya Kulkarni", "06b6d4") },
  { name: "Sneha Joshi", role: "Founder, Wellness Care Clinic", quote: "From OPD bookings to brand identity, Neurix took our clinic fully digital. Highly recommend.", avatar: avatar("Sneha Joshi", "0ea5e9") },
  { name: "Amit Deshmukh", role: "MD, Skyline Properties", quote: "Lead quality and quantity jumped right after launch. Their attention to conversion is rare.", avatar: avatar("Amit Deshmukh", "8b5cf6") },
  { name: "Pooja Verma", role: "Brand Head, Maharaja Sweets & Snacks", quote: "Diwali revenue grew 62%. Their storefront and checkout work beautifully on every device.", avatar: avatar("Pooja Verma", "ef4444") },
  { name: "Rohan Shah", role: "Founder, Patel Auto World", quote: "Booking test-drives online used to be impossible. Neurix made it effortless — and our showroom is busier.", avatar: avatar("Rohan Shah", "f97316") },
  { name: "Neha Patil", role: "CMO, Brilliant Coaching Academy", quote: "4,200 enrolments in 90 days. The platform is fast, reliable, and parents trust it.", avatar: avatar("Neha Patil", "10b981") },
];

export const FAQS = [
  { q: "How long does a typical project take?", a: "Landing pages and small business websites ship in 1–2 weeks. Premium websites and web apps usually take 4–6 weeks. Enterprise platforms run 8–12 weeks depending on scope." },
  { q: "Do you work with Indian businesses of all sizes?", a: "Absolutely. We work with local clinics, restaurants and coaching institutes as well as larger manufacturers, real estate developers and PAN-India brands." },
  { q: "How does the 25% deposit work?", a: "Once we agree on scope, you can pay 25% of the project value online via Razorpay (UPI / cards / netbanking). The remaining 75% is split across delivery milestones." },
  { q: "Which payment methods do you support?", a: "We accept UPI, all major Indian credit/debit cards and net-banking through Razorpay. International clients can pay via Stripe on request." },
  { q: "Will you help with hosting and ongoing maintenance?", a: "Yes — we offer monthly maintenance retainers covering hosting, monitoring, content updates and incident response with clear SLAs." },
  { q: "Do you sign NDAs?", a: "Always — by default before discovery calls if you'd like." },
  { q: "Can you take over an existing website or app?", a: "Yes. We start with an audit, then ship improvements in tight iterations without breaking what works." },
];

export const TRUSTED_BY = [
  "Apollo Vihar", "Café Madhuri", "Patil Steel", "Brilliant Coaching", "Sanskar School", "Hotel Sambhaji", "Skyline", "Maharaja Sweets",
];

export const TEAM = [
  { name: SITE.founder, role: "Founder & CEO", bio: "Product engineer obsessed with shipping. Building Neurix since day one.", avatar: avatar(SITE.founder, "2563eb") },
  { name: SITE.cofounder, role: "Co-Founder & CTO", bio: "Full-stack architect. Loves systems, AI infra and developer ergonomics.", avatar: avatar(SITE.cofounder, "7c3aed") },
  { name: "Aanya Verma", role: "Design Lead", bio: "Brand, product and motion. Previously at two design-led agencies.", avatar: avatar("Aanya Verma", "06b6d4") },
  { name: "Rohit Nair", role: "Engineering Lead", bio: "Backend & infra. Ships fast, sleeps well, monitors everything.", avatar: avatar("Rohit Nair", "f97316") },
];

export const JOB_OPENINGS = [
  { title: "Senior React Engineer", type: "Full-time · Remote / Chhatrapati Sambhajinagar", desc: "Build delightful UIs with React 19, TypeScript and Framer Motion." },
  { title: "Full-stack Engineer (FastAPI + React)", type: "Full-time · Remote / Chhatrapati Sambhajinagar", desc: "Own features end-to-end across our platform engagements." },
  { title: "Product Designer", type: "Full-time · Remote / Chhatrapati Sambhajinagar", desc: "Lead UX and UI for high-impact marketing and SaaS products." },
  { title: "Digital Marketing Lead", type: "Full-time · Remote / Chhatrapati Sambhajinagar", desc: "Own SEO, social and paid playbooks for client growth retainers." },
];

export const BLOG_POSTS = [
  { slug: "razorpay-checkout-india", title: "Razorpay checkout for Indian businesses: a practical guide", date: "2026-01-04", tag: "Engineering", excerpt: "UPI, cards, netbanking — what to wire up first and what to skip on day one." },
  { slug: "design-systems-that-scale", title: "Design systems that actually scale", date: "2025-12-12", tag: "Design", excerpt: "The lightweight, token-driven approach we use on every project." },
  { slug: "whatsapp-business-funnels", title: "WhatsApp-first funnels for D2C and local businesses", date: "2025-11-20", tag: "Growth", excerpt: "Why click-to-WhatsApp beats forms for high-intent Indian buyers." },
  { slug: "seo-for-modern-stacks", title: "SEO for modern React stacks", date: "2025-10-04", tag: "SEO", excerpt: "What still matters in 2026 — and what to stop worrying about." },
];
