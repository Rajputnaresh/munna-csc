# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML5/CSS3/vanilla JavaScript PWA (zero build toolchain, offline Service Worker `sw.js`, local `assets/qrcode.min.js`), hosted on GitHub Pages with custom domain `https://munnacsc.com/`.

## Users

- **Walk-in Citizens & Families (Khour, District Jammu, J&K):** Visitors preparing Aadhaar updates, certificates, PAN, ration e-KYC, or bill payments who need exact document checklists before visiting so they are not turned away for missing papers.
- **Defence Pensioners & Senior Citizens:** Veterans and families handling SPARSH Defence Pension services and Jeevan Pramaan (Digital Life Certificates) needing clear reassurance and step-by-step guidance.
- **Students & Job Seekers:** Applicants filing JKSSB, JKPSC, SSC, RRB, Agniveer, college, or scholarship forms under tight portal deadlines requiring exact photo/signature formatting and exam checklists.
- **Counter & UPI Pay Customers:** Shop visitors or remote WhatsApp customers paying exact fees via GPay, PhonePe, Paytm, BHIM, or YONO SBI into Munna CSC Khour's SBI Payments merchant account.

## Product Purpose

Munna CSC Khour provides a bilingual (`English` / `हिंदी`), zero-confusion citizen desk where users check exact document requirements before arriving, message Munna directly on WhatsApp with pre-filled service checklists, request LIC or vehicle insurance quotes, pay exact fees via a dynamic SBI UPI QR generator (`pay.html`), and print/scan the desk's bilingual A4 reference poster (`poster.html`).

## Positioning

A local authorized Government Aadhaar Center, CSC Digital Seva Kendra, and authorized LIC Agency (`+91 9419256218`) backed by direct counter accountability—no call centers or middlemen—combining pre-visit document readiness with instant exact-amount UPI settlement and one-tap WhatsApp intake.

## Operating Context

- **Counter location & hours:** Khour, District Jammu, J&K (`Monday – Saturday: 10:00 AM – 8:00 PM`, Sunday closed / by appointment).
- **Primary customer devices:** Android mobile browsers (often Chrome/Brave on mid-range handsets), installed PWA standalone mode, WhatsApp in-app links, and desktop/counter shop PCs for A4 PDF printing.
- **Offline & connectivity constraints:** Citizens frequently check document lists or open the counter QR under patchy cellular data; core pages and `qrcode.min.js` must work offline once cached.

## Capabilities and Constraints

- **Interactive service directory (`index.html`):** Categorized & searchable catalog (`20+` services) opening an interactive Slide-Over Document Readiness Drawer with per-service local checkbox progress persistence (`localStorage`), URL hash synchronization (`?service=...`), keyboard `Esc`/`Tab` trapping, and hardware back-gesture dismissal (`history.pushState` / `popstate`).
- **Dynamic SBI UPI terminal (`pay.html`):** Locks `pa=SBIBHIM.INSTANT60130926539525412@sbipay`, `pn=Munna CSC Khour`, `orgid=180080`, `purpose=00`; generates branded PNG QR codes (`qrcode.min.js` H-level) with Web Share PNG / WhatsApp handoff, quick amount & service presets, recent request history, and fullscreen counter display.
- **Dual-mode A4 shop poster (`poster.html`):** Responsive QR directory on mobile phones plus single-page A4 print stylesheet (`@media print`).
- **PWA installability (`manifest.webmanifest` + `sw.js`):** Automatic floating install banner triggered on `beforeinstallprompt` (1.2s delay, 24h dismiss cooldown, suppressed when already installed).
- **Pending factual link:** Direct Google 5-star review link (`GOOGLE_REVIEW_URL`) currently points to `https://share.google/CBUksULEj8CdGu1ei`; replace with the exact `https://g.page/r/.../review` or `placeid=ChIJ...` URL when provided by the owner (never fabricate a Place ID).

## Brand Commitments

- **Legal & trade name:** `Munna CSC Khour` (never truncate on mobile headers).
- **Verified operator & contact:** `+91 9419256218` (WhatsApp & Phone), owner portrait (`assets/owner-munna.jpg`), clean gold-trimmed navy `M` shield emblem (`assets/icon-512.png` transparent shield for splash/banner, `assets/icon-maskable-512.png` for home-screen adaptive masks).
- **Authoritative affiliations only:** UIDAI Authorized Aadhaar Center, CSC Digital Seva Kendra, Authorized LIC of India Agent, SPARSH Defence Pension, SBI Payments Merchant (`SBIBHIM.INSTANT60130926539525412@sbipay`). Never fabricate unverified testimonials, fake star counts, or unconfirmed government seals.

## Evidence on Hand

- `index.html`: Complete service catalog data (`SERVICES`), `EN`/`हिंदी` translations (`I18N`), LIC/vehicle quote configurator, owner trust section, FAQ, and Service Worker registration.
- `pay.html`: Full offline UPI URI builder (`qrcode.min.js`), quick presets, PNG export, fullscreen counter display, and share flows.
- `poster.html`: Verified A4 service matrix & scannable shop QR blocks.
- `assets/owner-munna.jpg`, `assets/hero-studio.jpg`, `assets/pillar-identity.jpg`, `assets/pillar-finance.jpg`, `assets/pillar-travel.jpg`, `assets/icon-192.png`, `assets/icon-512.png`, `assets/icon-maskable-512.png`, `assets/apple-touch-icon.png`.

## Product Principles

1. **Pre-visit certainty:** Let citizens verify every required document in English or Hindi before traveling to the counter.
2. **One-tap WhatsApp & UPI action:** Keep WhatsApp handoff, phone call, and exact-amount payment frictionless on mobile thumbs (`>= 44x44px` touch targets).
3. **Bilingual parity without drift:** Maintain exact `EN` and `हिंदी` feature and string equivalence across every user-facing page.
4. **Offline & low-end device resilience:** Ship zero-dependency static HTML/CSS/JS with cached QR generation and predictable hardware back behavior.
5. **Printable & scannable counter utility:** Keep web, counter fullscreen QR display, and printed A4 shop poster aligned to the same verified details.

## Accessibility & Inclusion

- WCAG AA contrast (`>= 4.5:1`) across cream, white, gold, green, and navy surfaces (dark amber `#8B5712` for small gold text on light paper).
- Full bilingual (`English` + `हिंदी` / Devanagari) support with persisted preference (`localStorage` + `?lang=`).
- Minimum `44x44px` interactive touch targets, visible focus outlines (`:focus-visible`), `inert` + focus trapping on overlays, `prefers-reduced-motion` fallbacks, and accessible `<button>` semantics.
