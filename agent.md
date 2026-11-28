# Project Blueprint & Governance — `apple-style-scroll-animation-3-d-product-explode`

> **LOCKED DECISION RECORD:**  
> This document defines the architectural tier, repository structure, tech stack, animation strategy, and security/performance boundaries for the **Momo X — 3D Product Explode Scroll Animation Showcase**.

---

## 1. Project Classification & Repository Structure

- **Project Name:** Momo X — 3D Product Explode Scroll Animation Showcase (`apple-style-scroll-animation-3-d-product-explode`)
- **Project Type:** Portfolio Display / Interactive 3D Product Scrollytelling Showcase
- **Infrastructure Tier:** Tier 2 — **Free-Tier Architecture (Vercel Static / Edge CDN)**
- **Repository Structure:** `repo_structure: monorepo` (Single repository, standalone static frontend showcase; zero database or backend service required)
- **Protected Branch Mandate:** All commits must be cryptographically signed and pushed exclusively to the `andre` branch via `/home/andre/.local/bin/git-push-guard`.

---

## 2. Tech Stack Matrix

- **Framework:** Next.js 16 (App Router, Static/SSG Delivery)
- **UI Library:** React 19 + TypeScript 5
- **Styling & Tokens:** Tailwind CSS v4 + OKLCH Pure Dark Design System (`#050505` / `oklch(0.02 0 0)`)
- **Animation & Scrollytelling Engine:** Framer Motion 12 (`useScroll`, `useSpring`, `useTransform`, `useReducedMotion`) + HTML5 `<canvas>` 2D High-DPI 192-Frame Image Sequence (`/frames/00000.jpg` – `/frames/00191.jpg`)
- **Components & Primitives:** Radix UI Dialog/Primitives + Lucide Icons

---

## 3. Blueprint Selection Map

### Active Features
- **Zero-DB-Hit Static Delivery (`free-tier-hyper-optimization`):** 100% static/SSG routes and local frame assets served via Edge CDN with zero database or serverless compute overhead.
- **Scroll-Driven 3D Canvas Sequence (`ui-animation-strategy`):** 192-frame hardware-accelerated `<canvas>` sequence synchronized with spring-smoothed scroll progress and compositor-only (`opacity`, `transform`) text overlays.
- **Accessibility & Reduced-Motion Support (`accessibility-inclusive-design`):** Semantic landmarks (`<nav>`, `<main>`, `<section>`, `<footer>`), keyboard-accessible Pre-order reservation modal, ARIA progress indicators during frame preloading, and system-level `@media (prefers-reduced-motion: reduce)` handling.
- **SEO & AEO Technical Foundation (`seo-technical-foundation` & `seo-aeo-structured-data`):** Dynamic `robots.ts`, `sitemap.ts`, Open Graph / Twitter metadata, `/public/llms.txt` AI crawler policy, and server-rendered JSON-LD `@graph` (`Organization`, `WebSite`, `Product`).

### Discarded Features (Not Applicable to Standalone Portfolio Display)
- External Database / Backend API (`Supabase`, `PostgreSQL`, `Prisma`, `NestJS`)
- Distributed Concurrency & Queues (`Redis Locks`, `BullMQ`, payment webhooks)
- User Authentication & RBAC (`JWT`, `OAuth`, session middleware)

---

## 4. Animation Strategy (`ui-animation-strategy`)

- **Hero & 3D Product Explode Zone (`HeadphoneScroll` — `500vh` Sticky Container):**
  - **Intensity:** Rich / Signature Scrollytelling (core identity of the portfolio showcase).
  - **Implementation:** Preloads 192 high-resolution JPEG frames into memory with an accessible progress bar, drawing the active frame onto a `devicePixelRatio`-scaled `<canvas>` using `contain`/`cover` aspect-ratio math (zero layout shift / zero CLS).
  - **Text Overlays:** Four narrative stages (*Introducing Momo X*, *01 Designed for Precision*, *02 Titanium Performance*, *03 Hear Beyond*) animated strictly via compositor-only `opacity` and `transform` properties.
- **Technology Bento Grid & Specs Zone:**
  - **Intensity:** Subtle / Refined.
  - **Implementation:** Subtle border luminance and surface hover transitions (`transition-colors`, `transition-opacity`).
- **Micro-Interactions & Modal Dialog:**
  - **Intensity:** Standard.
  - **Implementation:** Smooth anchor navigation (`#overview`, `#technology`, `#specs`), interactive Pre-order showcase modal with instant reservation confirmation feedback, and reduced-motion fallbacks.
