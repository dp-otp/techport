# Techport — Full Backend & Production Build

## Context
Techport is a UK customs declaration automation SaaS. The frontend is complete (Next.js 16, React 19, Tailwind 4, Framer Motion). Zero backend exists — no database, no auth, no API routes, no middleware. This plan builds the full production system.

---

## Phase 1: Foundation
- [ ] 1.1 Install dependencies (prisma, next-auth, bcrypt, zod, lucide-react already there, canvas/signature libs, openai/ai SDK)
- [ ] 1.2 Create `.env.example` with all required vars (DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL, etc.)
- [ ] 1.3 Prisma schema — User, Declaration, Document, AuditLog, ChatMessage, Signature tables
- [ ] 1.4 Database migration (SQLite for dev, Postgres-ready)
- [ ] 1.5 Seed script with demo data
- [ ] 1.6 `lib/db.ts` — Prisma client singleton
- [ ] 1.7 `lib/auth.ts` — NextAuth config (credentials provider, JWT strategy)
- [ ] 1.8 `middleware.ts` — protect /dashboard/*, /api/* (except auth routes)

**Verify:** `npx prisma db push` succeeds, seed runs, middleware blocks unauthenticated access

---

## Phase 2: Authentication
- [ ] 2.1 `app/api/auth/[...nextauth]/route.ts` — NextAuth handler
- [ ] 2.2 `app/api/auth/register/route.ts` — user registration endpoint
- [ ] 2.3 Update `app/Login/page.tsx` — wire to real auth (signIn, register, error handling)
- [ ] 2.4 `app/auth/forgot-password/page.tsx` — password reset flow (token-based)
- [ ] 2.5 Session provider in layout.tsx
- [ ] 2.6 `lib/auth-helpers.ts` — getServerSession wrapper, requireAuth helper

**Verify:** Can register, login, logout. Protected routes redirect to login.

---

## Phase 3: Dashboard & Declaration System
- [ ] 3.1 `app/dashboard/page.tsx` — overview (recent declarations, stats, quick actions)
- [ ] 3.2 `app/dashboard/declarations/page.tsx` — list all declarations with filters/search
- [ ] 3.3 `app/dashboard/declarations/new/page.tsx` — new declaration wizard (multi-step form)
- [ ] 3.4 `app/dashboard/declarations/[id]/page.tsx` — declaration detail view
- [ ] 3.5 `app/dashboard/profile/page.tsx` — user profile, settings
- [ ] 3.6 `app/dashboard/layout.tsx` — dashboard shell (sidebar nav, header with user menu)
- [ ] 3.7 Declaration wizard steps:
  - Step 1: Document upload (drag & drop, file type detection)
  - Step 2: Field extraction preview (47 fields, editable)
  - Step 3: EORI validation + CPC code selection
  - Step 4: Review & compliance check (15-point checklist)
  - Step 5: CDS XML preview + submit
- [ ] 3.8 `components/dashboard/` — DashboardCard, DeclarationTable, StepIndicator, FieldEditor

**Verify:** Full declaration flow from upload to XML generation works end-to-end.

---

## Phase 4: API Routes
- [ ] 4.1 `app/api/declarations/route.ts` — GET (list), POST (create)
- [ ] 4.2 `app/api/declarations/[id]/route.ts` — GET, PUT, DELETE
- [ ] 4.3 `app/api/declarations/[id]/xml/route.ts` — generate CDS XML
- [ ] 4.4 `app/api/declarations/[id]/validate/route.ts` — run 15-point compliance check
- [ ] 4.5 `app/api/upload/route.ts` — document upload handling
- [ ] 4.6 `app/api/eori/validate/route.ts` — EORI validation (mock HMRC registry)
- [ ] 4.7 `app/api/cpc/route.ts` — CPC code lookup
- [ ] 4.8 `app/api/audit/route.ts` — audit log retrieval
- [ ] 4.9 `lib/validators/` — Zod schemas for all API inputs
- [ ] 4.10 `lib/cds/` — CDS XML generation engine (build valid WCO Data Model XML)
- [ ] 4.11 `lib/compliance/` — 15-point compliance checker logic
- [ ] 4.12 `lib/eori/` — EORI validation logic with caching

**Verify:** All API routes return correct responses. XML generation produces valid CDS schema.

---

## Phase 5: AI Chat System
- [ ] 5.1 `lib/chat/responses.ts` — 1000+ prewritten response bank organised by category (CDS, EORI, CPC, BTOM, CBAM, tariffs, procedures, documents, general)
- [ ] 5.2 `lib/chat/matcher.ts` — keyword matching + fuzzy search to find best response
- [ ] 5.3 `app/api/chat/route.ts` — chat endpoint (matches query → returns response)
- [ ] 5.4 Update `ChatWidget.tsx` — wire to real API, message history, typing indicator
- [ ] 5.5 `app/assistant/page.tsx` — full-page AI assistant interface
- [ ] 5.6 Chat message persistence (save to DB per user session)

**Verify:** Chat responds intelligently to customs-related questions. 1000+ responses verified.

---

## Phase 6: Signature System
- [ ] 6.1 Install signature pad library (react-signature-canvas or similar)
- [ ] 6.2 `components/ui/SignaturePad.tsx` — draw-to-sign component (canvas-based, touch support, clear/undo)
- [ ] 6.3 `app/api/signatures/route.ts` — save signature as PNG/SVG to DB
- [ ] 6.4 Integrate into declaration flow (Step 5: sign before submit)
- [ ] 6.5 `app/dashboard/profile/page.tsx` — save default signature
- [ ] 6.6 Signature appears on generated declaration PDFs

**Verify:** Can draw signature on mobile + desktop. Signature persists and appears on declarations.

---

## Phase 7: SEO Maximisation
- [ ] 7.1 `app/layout.tsx` — comprehensive metadata (OG tags, Twitter cards, structured data)
- [ ] 7.2 Per-page metadata exports (features, platform, compliance, pricing)
- [ ] 7.3 `app/sitemap.ts` — dynamic sitemap generation
- [ ] 7.4 `app/robots.ts` — robots.txt generation
- [ ] 7.5 `app/opengraph-image.tsx` — dynamic OG image generation
- [ ] 7.6 JSON-LD structured data (Organization, SoftwareApplication, FAQPage on pricing)
- [ ] 7.7 Semantic HTML audit — ensure proper heading hierarchy, landmarks, alt text
- [ ] 7.8 `next.config.ts` — security headers, compression, caching

**Verify:** Lighthouse SEO score 95+. OG preview renders correctly. Sitemap accessible.

---

## Phase 8: CSS Design System
- [ ] 8.1 `styles/design-system.css` — comprehensive token documentation (all vars from tokens.css, usage examples)
- [ ] 8.2 `styles/components.css` — reusable component classes (buttons, cards, inputs, badges)
- [ ] 8.3 `styles/layouts.css` — layout utilities (grid systems, spacing, responsive)
- [ ] 8.4 `styles/animations.css` — keyframe animations, transition presets
- [ ] 8.5 Dashboard-specific styles — sidebar, tables, forms, status indicators

**Verify:** All dashboard components use design system tokens consistently.

---

## Phase 9: Mobile-First & Responsive
- [ ] 9.1 Audit all pages at 375px, 768px, 1024px, 1440px, 1920px
- [ ] 9.2 Homepage — hero stacking, stats wrapping, feature grid collapse
- [ ] 9.3 Features page — timeline vertical on mobile, grid adjustments
- [ ] 9.4 Platform page — workflow carousel touch support, document list stacking
- [ ] 9.5 Compliance page — checklist single column on mobile, cards stacking
- [ ] 9.6 Pricing page — cards stacking, FAQ full-width
- [ ] 9.7 Dashboard — collapsible sidebar, table horizontal scroll, form stacking
- [ ] 9.8 Navbar — mobile hamburger menu with slide-out drawer
- [ ] 9.9 Signature pad — touch-optimised, full-width on mobile
- [ ] 9.10 Chat widget — full-screen on mobile

**Verify:** All pages usable on iPhone SE (375px) through ultrawide (2560px).

---

## Phase 10: GitHub Push
- [ ] 10.1 Create new repo `dp-otp/techport` on GitHub
- [ ] 10.2 Clean up loose image files from root (move or gitignore)
- [ ] 10.3 Proper .gitignore (node_modules, .env, .next, prisma/*.db)
- [ ] 10.4 Initial commit with full codebase
- [ ] 10.5 Push to main

**Verify:** Repo is public/private on GitHub, all files present, no secrets committed.

---

## Architecture Decisions
- **Database:** SQLite (dev) via Prisma — zero setup, Postgres-ready schema
- **Auth:** NextAuth v5 with credentials provider + JWT
- **AI Chat:** Keyword-matched prewritten responses (no external API dependency)
- **Signature:** Canvas-based with PNG export, stored as base64 in DB
- **File uploads:** Local storage (dev), ready for S3/Azure Blob
- **CDS XML:** Custom builder following WCO Data Model 3.6 schema
