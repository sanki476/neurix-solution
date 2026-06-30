/* Centralised static content powering the marketing site.
   Replace with CMS data later — shape is identical to admin API responses. */

import {
  Code2, Globe, ShoppingBag, LayoutTemplate, GraduationCap, Stethoscope, UtensilsCrossed,
  Building2, Search, Megaphone, Palette, Cpu, Workflow, Wrench, Server, Bot, Briefcase, Rocket,
  Sparkles, Layers, BarChart3, ShieldCheck, Smartphone, Database, Cloud, Brain,
} from "lucide-react";

export const SITE = {
  name: "Neurix Solutions",
  tagline: "AI-powered software studio engineering premium digital products.",
  founder: "Sanket Khedkar",
  cofounder: "Yogesh Sable",
  email: "contact.neurixsolutions@gmail.com",
  website: "neurixsolutions.com",
  socials: {
    twitter: "https://twitter.com/",
    linkedin: "https://linkedin.com/",
    github: "https://github.com/",
    dribbble: "https://dribbble.com/",
    instagram: "https://instagram.com/",
  },
};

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
  { title: "Portfolio", icon: Briefcase },
  { title: "Business", icon: BarChart3 },
];

export const INDUSTRIES = [
  { name: "Healthcare", desc: "HIPAA-aware portals, clinic websites and patient experiences." },
  { name: "Education", desc: "School & ed-tech platforms with LMS, admissions and parent portals." },
  { name: "F&B / Restaurants", desc: "Menus, reservations, online ordering and brand storytelling." },
  { name: "Real Estate", desc: "Property listings, lead capture and CRM integrations." },
  { name: "Fintech", desc: "Dashboards, KYC flows and compliance-ready interfaces." },
  { name: "SaaS", desc: "Marketing sites, app shells, billing and onboarding done right." },
  { name: "E‑Commerce", desc: "Storefronts, headless commerce and conversion engineering." },
  { name: "AI Startups", desc: "Launch sites, playgrounds and infra for AI-first teams." },
];

export const TECHNOLOGIES = [
  { group: "Frontend", icon: Layers, items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "GSAP"] },
  { group: "Backend", icon: Database, items: ["Node.js", "Express", "FastAPI", "GraphQL", "tRPC", "WebSockets"] },
  { group: "Data", icon: Database, items: ["MongoDB", "PostgreSQL", "Redis", "Prisma", "Supabase", "Pinecone"] },
  { group: "Cloud / DevOps", icon: Cloud, items: ["Vercel", "Render", "AWS", "Cloudflare", "Docker", "GitHub Actions"] },
  { group: "AI / ML", icon: Brain, items: ["OpenAI", "Anthropic", "Gemini", "LangChain", "RAG", "Vector DBs"] },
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
  { title: "AI-native delivery", desc: "Internal copilots accelerate every phase.", icon: Brain },
  { title: "Security by default", desc: "Helmet, rate-limits, JWT, audited stacks.", icon: ShieldCheck },
];

export const PORTFOLIO_CATEGORIES = ["All", "Web App", "E‑Commerce", "Landing", "Brand", "AI"];

export const PORTFOLIO = [
  { id: 1, title: "Lumen Health", category: "Web App", tags: ["React", "FastAPI", "Mongo"], cover: "https://images.unsplash.com/photo-1551281044-8af75d4a4f1d?w=1200&q=80&auto=format&fit=crop", summary: "Patient portal for a multi-clinic provider with telehealth & billing.", live: "#", code: "#" },
  { id: 2, title: "Harbor Threads", category: "E‑Commerce", tags: ["Next.js", "Shopify", "Stripe"], cover: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80&auto=format&fit=crop", summary: "Headless commerce storefront — +38% conversion in 60 days.", live: "#", code: "#" },
  { id: 3, title: "Northwind Realty", category: "Landing", tags: ["Astro", "Sanity"], cover: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80&auto=format&fit=crop", summary: "Lead-gen platform with map search and CRM hooks.", live: "#", code: "#" },
  { id: 4, title: "Atlas Tutor AI", category: "AI", tags: ["LangChain", "RAG", "Next.js"], cover: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80&auto=format&fit=crop", summary: "AI tutor with grounded retrieval over school curriculum.", live: "#", code: "#" },
  { id: 5, title: "Casa Verde", category: "Brand", tags: ["Identity", "Webflow"], cover: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&q=80&auto=format&fit=crop", summary: "Brand world & site for a farm-to-table restaurant group.", live: "#", code: "#" },
  { id: 6, title: "Pulse Analytics", category: "Web App", tags: ["React", "Postgres", "Charts"], cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop", summary: "Real-time analytics dashboard for ops teams.", live: "#", code: "#" },
  { id: 7, title: "Vela Studio", category: "Landing", tags: ["Framer", "GSAP"], cover: "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=1200&q=80&auto=format&fit=crop", summary: "Award-style landing for a creative agency.", live: "#", code: "#" },
  { id: 8, title: "Orbit Commerce", category: "E‑Commerce", tags: ["Next.js", "Medusa"], cover: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80&auto=format&fit=crop", summary: "Multi-region storefront with localized checkout.", live: "#", code: "#" },
  { id: 9, title: "Sage Ops Bot", category: "AI", tags: ["OpenAI", "Slack", "Tools"], cover: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&q=80&auto=format&fit=crop", summary: "Internal Slack copilot automating ops runbooks.", live: "#", code: "#" },
];

export const CASE_STUDIES = [
  { slug: "harbor-threads", title: "How Harbor Threads grew +38% conversion in 60 days", client: "Harbor Threads", industry: "E‑Commerce", metric: "+38% CVR", summary: "Replatformed to headless Next.js, rebuilt PDP, instrumented analytics and ran 12 experiments." },
  { slug: "lumen-health", title: "Cutting patient onboarding time by 62% at Lumen Health", client: "Lumen Health", industry: "Healthcare", metric: "-62% time", summary: "Designed and shipped a HIPAA-aware portal with telehealth and automated intake." },
  { slug: "atlas-tutor", title: "Atlas Tutor AI: shipping a curriculum-grounded copilot", client: "Atlas EdTech", industry: "Education", metric: "10k MAU", summary: "Built a retrieval pipeline over school curriculum and a tutor UI parents trust." },
];

export const PRICING = {
  monthly: [
    {
      name: "Starter",
      price: 999,
      tagline: "For founders & small businesses launching their first site.",
      features: ["Up to 5 pages", "Responsive design", "Basic SEO", "Contact form", "1 round of revisions", "Delivery in 2 weeks"],
      cta: "Start Starter",
      highlight: false,
    },
    {
      name: "Professional",
      price: 2499,
      tagline: "Most popular — for scaling teams that need conversion.",
      features: ["Up to 15 pages", "Custom design system", "CMS integration", "Advanced SEO", "Analytics & A/B testing", "Priority support", "Delivery in 4 weeks"],
      cta: "Choose Professional",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: null,
      tagline: "Bespoke platforms, AI automation and dedicated squads.",
      features: ["Unlimited scope", "Dedicated team", "AI automation", "Custom integrations", "SLA & 24/7 support", "Security & compliance"],
      cta: "Talk to sales",
      highlight: false,
    },
  ],
};

export const TESTIMONIALS = [
  { name: "Priya Menon", role: "CEO, Lumen Health", quote: "Neurix shipped a platform that our patients actually enjoy using. The polish is unreal.", avatar: "https://i.pravatar.cc/120?img=47" },
  { name: "Daniel Cho", role: "Founder, Harbor Threads", quote: "+38% conversion in 60 days. They treat our P&L like their own.", avatar: "https://i.pravatar.cc/120?img=32" },
  { name: "Anika Sharma", role: "CTO, Atlas EdTech", quote: "Their AI engineering bar is rare. Production-grade from day one.", avatar: "https://i.pravatar.cc/120?img=49" },
  { name: "Marco Ferraro", role: "Owner, Casa Verde", quote: "Brand identity + site = doubled bookings the month we launched.", avatar: "https://i.pravatar.cc/120?img=12" },
  { name: "Sara Lindqvist", role: "Head of Growth, Orbit", quote: "The clearest, fastest, most senior team we've worked with — period.", avatar: "https://i.pravatar.cc/120?img=5" },
  { name: "Ravi Iyer", role: "COO, Northwind Realty", quote: "Leads up 3.4× since launch. They obsess over the funnel.", avatar: "https://i.pravatar.cc/120?img=68" },
];

export const FAQS = [
  { q: "How long does a typical project take?", a: "Landing pages ship in ~1–2 weeks. Marketing sites in 3–5 weeks. Product builds usually run 6–12 weeks depending on scope." },
  { q: "Do you work with founders / early-stage teams?", a: "Yes — many of our clients are seed-to-Series-B. We tailor scope so you ship something investors and customers love." },
  { q: "Can you take over an existing codebase?", a: "Absolutely. We start with an audit, then ship improvements in tight iterations without breaking what works." },
  { q: "Which tech stack do you prefer?", a: "We default to React / Next.js, TypeScript, FastAPI or Node, and MongoDB / Postgres. We're stack-agnostic when the project demands it." },
  { q: "Do you offer ongoing support?", a: "Yes — we offer maintenance and growth retainers with SLAs, monitoring and a shared Slack channel." },
  { q: "How do payments work?", a: "Fixed-scope projects: 40 / 30 / 30 milestones. Retainers: monthly. International invoicing supported." },
  { q: "Do you sign NDAs?", a: "Always — by default before discovery calls if you'd like." },
];

export const TRUSTED_BY = [
  "Lumen Health", "Harbor Threads", "Atlas EdTech", "Northwind", "Casa Verde", "Orbit", "Pulse", "Vela",
];

export const TEAM = [
  { name: SITE.founder, role: "Founder & CEO", bio: "Product engineer obsessed with shipping. Building Neurix since day one.", avatar: "https://i.pravatar.cc/200?img=15" },
  { name: SITE.cofounder, role: "Co-Founder & CTO", bio: "Full-stack architect. Loves systems, AI infra and developer ergonomics.", avatar: "https://i.pravatar.cc/200?img=33" },
  { name: "Aanya Verma", role: "Design Lead", bio: "Brand, product and motion. Previously at two design-led agencies.", avatar: "https://i.pravatar.cc/200?img=44" },
  { name: "Rohit Nair", role: "Engineering Lead", bio: "Backend & infra. Ships fast, sleeps well, monitors everything.", avatar: "https://i.pravatar.cc/200?img=51" },
];

export const JOB_OPENINGS = [
  { title: "Senior React Engineer", type: "Full-time · Remote", desc: "Build delightful UIs with React 19, TypeScript and Framer Motion." },
  { title: "Full-stack Engineer (FastAPI + React)", type: "Full-time · Remote", desc: "Own features end-to-end across our platform engagements." },
  { title: "Product Designer", type: "Full-time · Remote", desc: "Lead UX and UI for high-impact marketing and SaaS products." },
  { title: "AI Engineer", type: "Full-time · Remote", desc: "Build RAG, agents and copilots in production for client deployments." },
];

export const BLOG_POSTS = [
  { slug: "shipping-fast-without-breaking-quality", title: "Shipping fast without breaking quality", date: "2025-09-12", tag: "Engineering", excerpt: "How we balance velocity with reliability across every client engagement." },
  { slug: "design-systems-that-scale", title: "Design systems that actually scale", date: "2025-08-22", tag: "Design", excerpt: "The lightweight, token-driven approach we use on every project." },
  { slug: "rag-in-production", title: "RAG in production: lessons from 9 deployments", date: "2025-07-30", tag: "AI", excerpt: "Chunking, evals, observability and the boring stuff that matters." },
  { slug: "seo-for-modern-stacks", title: "SEO for modern React stacks", date: "2025-07-04", tag: "SEO", excerpt: "What still matters in 2025 — and what to stop worrying about." },
];
