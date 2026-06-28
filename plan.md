
# Lustra Salon — Luxury Website Build Plan

A high-end, conversion-focused, fully responsive single-page site built on the existing TanStack Start + Tailwind v4 stack. No new framework — Tailwind classes + small motion utilities only.

## Brand & Contact (wired into every CTA)
- WhatsApp: https://wa.me/919962289694
- Call: tel:+919962289694
- Address: Lustra Salon, Phoenix Market City Road, Velachery, Chennai – 600042
- Hours: 9:00 AM – 9:00 PM

## Design System (added to `src/styles.css`)
- Palette tokens (oklch equivalents of):
  - `--primary` luxury purple `#C08BFF`
  - `--accent` gold `#D4AF37`
  - `--foreground` `#111111`
  - `--background` `#F8F8F8` / white surfaces
  - Subtle gradients (`--gradient-luxe`, `--gradient-gold`) + shadow tokens (`--shadow-elegant`, `--shadow-soft`)
- Typography via root `<link>` (Google Fonts in `__root.tsx` head — per stack rules, never `@import` in CSS):
  - Headings: **Playfair Display**
  - Body: **Inter**
- Light glassmorphism utility (`@utility glass-card`) for nav + select cards
- Soft fade/slide-up animation utilities (CSS only, no AOS dep) using IntersectionObserver hook

## Page Structure (single route: `src/routes/index.tsx`)
Sticky glass nav (logo wordmark + section anchors + "Book" CTA + mobile menu) and a floating mobile CTA bar (WhatsApp + Call) always visible <md.

1. **Hero** — full-viewport AI salon interior image, dark gradient overlay, headline "Where Beauty Meets Elegance", subtext, 3 trust badges (5★, Certified Stylists, 10,000+ Clients), 3 CTAs (Book, WhatsApp, Call).
2. **Services** — 6 cards w/ AI imagery, hover lift + gold underline, short luxury copy.
3. **About + Stats** — split layout, AI salon ambience image, 4 stat tiles (10+ yrs, 50+ stylists, 10k+ clients, 5★).
4. **Pricing** — 3 tiers, middle "Signature Look ₹599" elevated with gold ring + "Most Popular" ribbon, each with Book Now → WhatsApp prefilled message.
5. **Gallery** — masonry-style responsive grid of AI images (interior, bridal, hair, before/after), click opens lightbox modal.
6. **Testimonials** — 5 realistic reviews, avatar initials, star rows, auto-marquee on desktop / swipe on mobile.
7. **Booking** — heading + 2-column: CTA stack (WhatsApp primary, Call secondary) + appointment form (Name, Phone, Service select, Preferred Time). Submit composes a prefilled wa.me message (no backend — keeps lightweight, instant conversion path).
8. **Location & Contact** — Google Maps iframe embed (no API key needed) for the Velachery address, hours, phone, address card.
9. **Footer** — brand blurb, quick links, contact, social icons (lucide-react), © Lustra Salon line, and subtle bottom credit "Designed & Developed by Dinesh Kumar V." in muted small text.

## Components (in `src/components/lustra/`)
`Nav.tsx`, `Hero.tsx`, `Services.tsx`, `About.tsx`, `Pricing.tsx`, `Gallery.tsx`, `Testimonials.tsx`, `Booking.tsx`, `LocationContact.tsx`, `Footer.tsx`, `FloatingCTA.tsx`, `Lightbox.tsx`, `Reveal.tsx` (IntersectionObserver fade-up wrapper).

## AI-Generated Imagery (saved to `src/assets/lustra/`)
Generated with premium tier for hero and gallery; standard for service cards. Cohesive palette: warm gold light, soft purple accents, marble/brass interiors.
- `hero.jpg` — luxe salon interior, golden hour
- `service-haircut.jpg`, `service-color.jpg`, `service-beard.jpg`, `service-skin.jpg`, `service-bridal.jpg`, `service-spa.jpg`
- `about.jpg` — stylist at work in elegant space
- `gallery-1..8.jpg` — bridal portrait, hair transformation, salon detail, spa room, color result, grooming close-up, interior wide, before/after pair

## SEO & Head
Route head: title "Lustra Salon — Luxury Hair, Skin & Bridal Studio in Chennai", meta description, og:title/description/image (hero), twitter card, canonical, JSON-LD `HairSalon` schema with address, geo, hours, phone, priceRange.

## Functional Details
- Smooth scroll via `scroll-behavior: smooth` + anchor IDs.
- WhatsApp CTAs use prefilled text: "Hi Lustra Salon, I'd like to book {service} on {time}. Name: {name}, Phone: {phone}".
- Click-to-call uses `tel:` links.
- Fully responsive: mobile-first; uses the `grid-cols-[minmax(0,1fr)_auto]` header pattern; large tap targets; sticky bottom action bar on mobile.
- Animations: only fade-up/slide via Reveal wrapper — no heavy libs.

## Files Changed/Created
- Edit: `src/styles.css` (tokens, fonts var, utilities), `src/routes/__root.tsx` (font `<link>`, default head left for index to override), `src/routes/index.tsx` (replace placeholder, assemble sections, JSON-LD).
- Create: 13 components under `src/components/lustra/`, `src/hooks/use-reveal.ts`, 16 AI images in `src/assets/lustra/`.

## Out of Scope
- No backend, no DB, no auth — booking form posts directly to WhatsApp link (matches "high-conversion, lightweight" requirement).
- No payments, no CMS.

Ready to build on approval.
