# Apex Field Lab — Fitness & Sports Performance UX/SEO Redesign Demo

**Live Demo (GitHub Pages):** https://rubyphan712.github.io/fitness-coach-ux-demo/

A custom-designed, mobile-first, SEO-friendly website built for **GitHub Pages** to demonstrate conversion-focused UX architecture for strength coaches, personal trainers, and sports performance studios.

## UX & Lead-Conversion Architecture
- **Clear Above-the-Fold Value Proposition:** Outcome-driven headline, local credibility (NSCA CSCS, client rating), and a low-friction primary CTA (*Book Free 30-Min Assessment*).
- **Proof Before Pricing:** Real athlete performance metrics appear immediately after the hero to establish trust before presenting program tiers.
- **Frictionless Program-to-Lead Flow:** Clicking any program CTA smoothly scrolls to the booking form and pre-selects that coaching track automatically.
- **Mobile-First Conversion Bar:** A sticky bottom CTA bar keeps booking within thumb reach on mobile viewports and automatically hides when the form is already on screen.
- **Objection Handling:** A clear 3-step onboarding sequence and accessible FAQ accordion address beginner readiness, past injuries, and contract terms.

## SEO & Performance Implementation
- **Semantic HTML5 Landmarks:** Single `<h1>`, logical heading hierarchy (`h1` -> `h2` -> `h3`), `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, and a skip-to-content link.
- **Structured Data (JSON-LD):** Embedded `SportsActivityLocation` / `LocalBusiness` schema with address, hours, and aggregate rating for local search visibility.
- **Metadata & Social Sharing:** Optimized `<title>`, meta description, canonical link, Open Graph, and Twitter Card tags.
- **Zero-Bloat Stack:** Pure HTML5, CSS3, and vanilla JavaScript — zero framework overhead, fast First Contentful Paint, explicit image dimensions to prevent Cumulative Layout Shift (CLS), and `loading="lazy"` on below-the-fold media.

## QA & Testing Checklist
- [x] **Responsive Breakpoints:** Verified at 375px (mobile), 768px (tablet), 1024px (small laptop), and 1440px (desktop) with zero horizontal overflow.
- [x] **Accessibility:** Keyboard focus indicators, ARIA attributes on navigation and form errors, WCAG AA+ color contrast, and `prefers-reduced-motion` support.
- [x] **Interactive Flows:** Verified mobile menu toggle + Escape key close, program pre-selection buttons, inline form validation, and confirmation state.
- [x] **Cross-Browser & Lighthouse:** Ready for Chromium, Safari, and Firefox; built to target 95–100 across Performance, Accessibility, Best Practices, and SEO.
