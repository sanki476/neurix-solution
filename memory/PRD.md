# Neurix Solutions — Product Requirements Document

## Original Problem Statement
Build a premium, production-ready website for "Neurix Solutions" — an AI-powered software studio. Founders: Sanket Khedkar & Yogesh Sable. HQ: Chhatrapati Sambhajinagar, Maharashtra, India · Available Worldwide. Brand colors: #2563EB / #7C3AED / #06B6D4 / #030712. Design inspirations: Apple, Stripe, Linear, Framer, Vercel, OpenAI.

## Tech Stack
- **Frontend**: React 19 (CRA + craco), Tailwind, framer-motion, sonner, lucide-react, react-router-dom v7, axios
- **Backend**: FastAPI + motor (async MongoDB), pyjwt + bcrypt, **razorpay**, **resend**
- **Fonts**: Bricolage Grotesque (display) + Manrope (body) + JetBrains Mono
- **Design system**: Dark-first, glassmorphism, aurora gradient, custom scrollbar, magnetic buttons, framer-motion scroll reveals

## What's Been Implemented
### Iteration 1 — MVP (16 routes)
Home, About, Services, Portfolio, CaseStudies, Pricing, Process, Technologies, Industries, Blog, Career, FAQ, Testimonials, Contact, Privacy, Terms, 404 — with backend public endpoints, JWT admin scaffold, and an admin summary API.

### Iteration 2 — Code review fixes (Jan 2026)
- Removed hardcoded secret in tests (env-driven now).
- Fixed undefined-variable risk in `require_admin`.
- Fixed React hook deps (Portfolio, Navbar×2, StatCounter, use-toast).
- Replaced array-index keys with stable composite keys.
- Wrapped craco `console.warn` in `NODE_ENV` guard.
- Refactored 377-line `Home()` into 12 small section components.

### Iteration 3 — India rebrand + Razorpay + Resend + WhatsApp (Jan 2026)
- **Razorpay 25% deposit flow** end-to-end: `/api/payments/config`, `/api/payments/create-order`, `/api/payments/verify` (HMAC-SHA256 signature check), MongoDB `payments` collection, admin listing & summary. Frontend opens Razorpay Checkout from each Pricing card. Gracefully no-ops with a friendly toast when keys are absent.
- **Resend email notifications** on every `POST /api/contact`, `/api/quote`, `/api/career`. Sends a beautifully formatted HTML to `contact.neurixsolutions@gmail.com`. Gracefully no-ops when `RESEND_API_KEY` is absent — lead is always saved.
- **Free WhatsApp deep-links** everywhere: floating FAB (every page), navbar button, footer link, Pricing per-tier "Ask on WhatsApp" buttons, post-submit "Continue on WhatsApp" button on Contact (pre-fills the entire submitted form into the WhatsApp chat with +91 9175827312).
- **Email buttons → mailto:** (not browser Gmail) — footer, contact info card, post-submit follow-up.
- **Brand-new logo asset** uploaded: extracted brain mark, generated favicon-32/64, logo192, logo512, og-image (1200×630). Navbar/Footer use the new mark + "Neurix Solutions" wordmark.
- **Indian content**: HQ "Chhatrapati Sambhajinagar, Maharashtra, India · Available Worldwide", working hours "Mon – Fri · 9:00 AM – 5:00 PM (IST)", phone "+91 9175827312" with WhatsApp.
- **Indian portfolio (9)**: Apollo Vihar Hospital (Mumbai), Café Madhuri (Pune), Patil Steel Industries (Pune), Brilliant Coaching Academy (Kota), Sanskar International School (Chhatrapati Sambhajinagar), Hotel Grand Sambhaji (Chhatrapati Sambhajinagar), Skyline Properties (Mumbai), Patel Auto World (Ahmedabad), Maharaja Sweets & Snacks (Indore). Categories: Healthcare, Hospitality, Education, Real Estate, E‑Commerce, Manufacturing.
- **Indian testimonials (8)**: Rahul Patil, Priya Sharma, Aditya Kulkarni, Sneha Joshi, Amit Deshmukh, Pooja Verma, Rohan Shah, Neha Patil — initials avatars via ui-avatars.com.
- **INR pricing**: Starter ₹25,000+ · Professional ₹1,00,000+ · Enterprise Custom. Annual retainer toggle still applies −20%. Each card shows "25% deposit ≈ ₹X,XXX to start".
- **Updated FAQs, blog posts, industries** to reflect Indian market and 25% deposit explanation.

## API Surface (current)
```
GET    /api/                      health/root
GET    /api/health                detailed (incl. razorpay/resend booleans)
GET    /api/stats                 public stats
POST   /api/contact               capture + email + (frontend) WhatsApp continue
POST   /api/newsletter            idempotent
POST   /api/quote                 capture + email
POST   /api/career                capture + email
GET    /api/payments/config       {enabled, key_id}
POST   /api/payments/create-order Razorpay order (25% of base)
POST   /api/payments/verify       HMAC verify + status update + notify
POST   /api/auth/login            admin JWT
GET    /api/auth/me               admin self
GET    /api/admin/{contacts,quotes,newsletter,careers,payments}
GET    /api/admin/summary
```

## Testing Status
- iteration_1: 17/17 backend, 16/16 frontend ✅
- iteration_2: lint + smoke ✅
- iteration_3: **21/21 backend, 100% frontend** (`/app/test_reports/iteration_2.json`)

## Pending / Roadmap
**P0 — when user provides keys**
- [ ] Drop `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` (test mode `rzp_test_*`) into `/app/backend/.env` → live checkout activates (no code change required).
- [ ] Drop `RESEND_API_KEY` into `/app/backend/.env` → email notifications go live.
- [ ] Configure custom Resend sender domain (`hello@neurixsolutions.com`) when DNS available.

**P1**
- [ ] Admin dashboard UI at `/admin` (login + leads/payments/CRUD)
- [ ] `/portfolio/:slug` and `/blog/:slug` detail pages with MDX
- [ ] sitemap.xml, robots.txt, JSON-LD structured data
- [ ] Razorpay webhook handler for async payment events (`/api/webhooks/razorpay`)

**P2**
- [ ] Lenis smooth scroll + GSAP page transitions
- [ ] i18n English / Hindi / Marathi
- [ ] Image optimisation via Cloudinary
- [ ] Deployment configs: Vercel + Render + MongoDB Atlas + GitHub Actions

## Environment Variables
See `/app/backend/.env` — all keys present, secrets blank until provided:
`MONGO_URL`, `DB_NAME`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`,
`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`,
`RESEND_API_KEY`, `SENDER_EMAIL` (default `onboarding@resend.dev`), `NOTIFY_EMAIL` (= `contact.neurixsolutions@gmail.com`).
