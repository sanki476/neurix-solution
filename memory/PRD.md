# Neurix Solutions — Product Requirements Document

## Original Problem Statement
Build a premium, modern, futuristic, AI-powered software company website ("Neurix Solutions") that is fully production-ready. Founders: Sanket Khedkar & Yogesh Sable. Email: contact.neurixsolutions@gmail.com. Brand colors: #2563EB / #7C3AED / #06B6D4 / #030712. Design inspirations: Apple, Stripe, Linear, Framer, Vercel, OpenAI. Required: all pages (Home, About, Services, Portfolio, Case Studies, Pricing, Process, Technologies, Industries, Blog, Career, FAQ, Testimonials, Contact, Privacy, Terms, 404), full CMS/admin, animations, SEO, deployment. User chose "Assume Default and Proceed" → adapt to Emergent stack (React CRA + FastAPI + MongoDB), ship core public site + key backend APIs first, iterate on full CMS in next phase.

## Tech Stack (delivered)
- **Frontend**: React 19 (CRA + craco), Tailwind CSS, framer-motion, sonner, lucide-react, react-router-dom v7
- **Backend**: FastAPI + motor (MongoDB async), pyjwt + bcrypt
- **DB**: MongoDB (database `neurix_solutions`)
- **Fonts**: Bricolage Grotesque (display) + Manrope (body) + JetBrains Mono
- **Design system**: Dark-first, glassmorphism, aurora gradient background, grid bg with radial mask, custom scrollbar, magnetic buttons, gradient text utilities

## Architecture
```
/app/
├── backend/
│   ├── server.py              # FastAPI app, /api/* routes
│   ├── .env                   # MONGO_URL, DB_NAME, JWT_SECRET, ADMIN_*
│   └── requirements.txt
└── frontend/
    ├── public/index.html      # SEO + Google Fonts
    └── src/
        ├── App.js             # Router with 16 lazy routes
        ├── App.css
        ├── index.css          # Brand tokens, utilities, aurora animations
        ├── lib/
        │   ├── api.js         # Axios client + endpoint helpers
        │   └── data.js        # Static content (services, portfolio, pricing…)
        ├── components/site/
        │   ├── Aurora.jsx
        │   ├── Layout.jsx
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── SectionHeader.jsx
        │   ├── MagneticButton.jsx
        │   └── StatCounter.jsx
        └── pages/
            ├── Home.jsx       # Hero, marquee, services, features, tech,
            │                  # process, portfolio preview, pricing, testimonials,
            │                  # stats counters, FAQ, CTA
            ├── About.jsx
            ├── Services.jsx
            ├── Portfolio.jsx  # Filterable with framer-motion
            ├── CaseStudies.jsx
            ├── Pricing.jsx    # One-off / Annual retainer toggle (-20%)
            ├── Process.jsx
            ├── Technologies.jsx
            ├── Industries.jsx
            ├── Blog.jsx
            ├── Career.jsx     # Job openings + application form
            ├── FAQ.jsx
            ├── Testimonials.jsx
            ├── Contact.jsx    # Full form -> /api/contact
            ├── Privacy.jsx
            ├── Terms.jsx
            └── NotFound.jsx
```

## What's Been Implemented — Jan 2026
- **Frontend**: 16 routes, premium dark UI with aurora background, glassmorphism, gradient text, custom scrollbar, magnetic buttons (framer-motion springs), animated stat counters, scroll-reveal sections, marquee, portfolio filtering with layout animation, pricing toggle, full validated contact + career forms with success states, newsletter capture in footer, mobile hamburger menu, 404 page.
- **Backend**: REST API under `/api`
  - Public: `GET /`, `GET /health`, `GET /stats`, `POST /contact`, `POST /newsletter` (idempotent), `POST /quote`, `POST /career`
  - Auth: `POST /auth/login`, `GET /auth/me`
  - Admin (JWT-protected): `GET /admin/contacts`, `/admin/quotes`, `/admin/newsletter`, `/admin/careers`, `/admin/summary`
- **Data layer**: realistic seeded content — 12 services, 9 portfolio projects across 5 categories, 3 case studies, 4 blog posts, 6 testimonials, 4 team members, 4 job openings, 7 FAQs, 6 tech stack groups, 8 industries
- **Quality**: testing_agent_v3 first run → backend 17/17 pytest pass, frontend 16/16 routes pass, 0 console errors, all happy-path forms verified end-to-end, mobile nav verified at 390×844

## User Personas
1. **Founder seeking a dev partner** — lands on Home, scans services/portfolio/pricing, submits contact form.
2. **Procurement/PM evaluating vendors** — visits About, Process, Case Studies, FAQ before reaching out.
3. **Job seeker** — visits Career page, applies to open role.
4. **Industry buyer (hospital/school/restaurant/etc.)** — visits Industries + Services to validate fit.

## Core Requirements (static)
- Production-ready dark theme with brand colors #2563EB / #7C3AED / #06B6D4 / #030712
- All pages buildable, deployable, SEO-friendly (meta tags + OG + Twitter card in index.html)
- Contact, Newsletter, Quote, Career capture into MongoDB
- Admin scaffold ready for future CMS expansion
- Mobile-responsive across all pages

## Roadmap — what's pending (next iterations)
**P0 (next session)**
- [ ] Admin dashboard UI (login + listings + summary) on a `/admin` route
- [ ] Full CRUD for Portfolio, Blog, Testimonials, Career via admin
- [ ] Real email integration (Resend/SendGrid) for lead notifications

**P1**
- [ ] Detailed Portfolio + Case Study individual pages (`/portfolio/:slug`)
- [ ] Individual Blog post pages with MDX rendering
- [ ] sitemap.xml + robots.txt + JSON-LD structured data
- [ ] Image optimisation (responsive `srcSet`, blurDataURL) + Cloudinary integration
- [ ] Cookie consent banner
- [ ] Light theme toggle (currently dark-only)

**P2**
- [ ] Lenis smooth scroll + advanced GSAP page-transition timelines
- [ ] i18n (English + Hindi)
- [ ] Analytics dashboard for admin
- [ ] Deployment configs: Vercel (frontend), Render (backend), MongoDB Atlas, GitHub Actions CI

## Deployment Notes
- Frontend external URL: `REACT_APP_BACKEND_URL` env var → backend
- Backend runs on `0.0.0.0:8001` (supervisor-managed)
- All routes prefixed with `/api`
- MongoDB local; switch `MONGO_URL` to Atlas for production

## Testing Status
- iteration_1: ✅ 100% backend, ✅ 100% frontend (see `/app/test_reports/iteration_1.json`)
- Pytest suite: `/app/backend/tests/backend_test.py`
