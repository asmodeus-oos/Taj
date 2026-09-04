# TAJ MAHAL — LUXURY WEBSITE REDESIGN BRIEF (Strict Agent Prompt)

You are redesigning the existing restaurant website at **https://talb.online/taj-mahal**. This is a **premium, high-end Indian fine-dining restaurant**. The current site reads as AI-generated/templated. Your job is to make every visual, structural, and copy decision look like it came from a human luxury-brand design studio — not from a default AI website generator. Follow every rule below exactly. Do not skip or "interpret loosely" any item. Where a rule conflicts with a default framework/theme convention, the rule below wins.

---

## 0. BRAND ASSETS (use exactly these — do not generate placeholders)

- **Logo / brand mark:** `C:\Users\vlad\Documents\Taj\ChatGPT Image Sep 4, 2026, 08_57_55 PM.png`
  - Use as: navbar logo, favicon (export a square-cropped version), footer mark, loading/splash mark if one exists.
  - Do not add a text wordmark next to it unless the logo file itself has no text — check the image first, then decide.
- **Reference visual (mood/style reference only, not to be used as a literal site asset unless explicitly a hero/menu image):** `C:\Users\vlad\Pictures\vereo\393fb42b9011e9d9997f3c0f6907bc5e.jpg`
  - Use this to inform color grading, lighting mood, and plating photography style across the site.

> ⚠️ If you are running in an environment without access to the user's local filesystem, ask the user to upload these two files first — do not fabricate a placeholder logo or generic stock restaurant photo instead.

---

## 1. REMOVE ALL "AI-GENERATED SITE" TELLS (highest priority)

These specific patterns must be **completely removed**, not reworded:

- Delete the literal text: **"TAJ MAHAL • ROYAL FINE DINING"**
- Delete the literal text: **"TOP LIST • OUR MAINSTAY MENU"**
- Remove **every** small-caps "eyebrow/kicker" label of the pattern `WORD • WORD WORD` above section headings anywhere on the site. This dot-separated all-caps micro-label pattern is the single most obvious AI-template tell — hunt for all instances across every section (hero, menu, services, about, testimonials, footer) and remove them entirely. Do not replace them with a similar kicker — just remove the line, and adjust spacing above the heading so it doesn't look like something is missing.
- Audit all remaining copy for other generic AI-site patterns and rewrite/remove:
  - Generic taglines like "Experience Fine Dining Like Never Before" / "Where Tradition Meets Excellence"
  - Overuse of em-dashes in headings
  - Icon+heading+one-line-description repeated 3-up or 4-up grids with no personality
  - Perfectly symmetrical, evenly-spaced "feature" sections with stock Unicode/emoji icons
- Replace removed elements with editorial, specific, restaurant-voice copy (menu-specific, chef-specific, ingredient-specific) — not generic marketing filler.

---

## 2. TYPOGRAPHY SYSTEM

Define and apply ONE cohesive luxury type system site-wide (currently inconsistent/default). Choose a pairing in this spirit and use it consistently everywhere — navbar, buttons, headings, body:

- **Display/heading font:** a refined serif with character — e.g. Canela, Freight Display, Tiempos, or (web-safe alternative) Cormorant Garamond / Playfair Display at moderate weight (not the default bold-everywhere look). Use generous letter-spacing on large headings, tight leading.
- **UI/body/button font:** a clean, modern sans — e.g. Söhne, Neue Montreal, or (web-safe alternative) Inter / General Sans / Manrope. Medium weight for buttons/nav, regular for body.
- **Navbar specifically:**
  - Nav links: UI sans font, uppercase or small-caps, letter-spacing ~0.05–0.08em, medium weight, NOT bold.
  - "Order Online Now" button: same UI sans font, medium/semibold weight, properly sized padding (currently broken/cropped) — fix the button so text is never clipped, has balanced horizontal padding (min 1.5rem each side) and vertical padding (min 0.75rem), and the label is fully visible on all breakpoints including mobile.
  - "Explore Menu" button/link: same font family and weight as Order button family for consistency, sized appropriately whether it's a button or a text link with underline/arrow.
- Eliminate any leftover default theme font (system-ui, Arial, generic sans) anywhere in the DOM — check headings, nav, buttons, footer, form inputs, badges.
- Set consistent type scale (e.g. a 1.25 or 1.333 modular scale) instead of ad hoc font sizes.

---

## 3. BUTTON SYSTEM — GLOBAL REDESIGN

**Do not use pill-shaped (fully rounded) buttons anywhere.** Replace every pill button site-wide with a **rounded-rectangle** button using a **1.5rem (24px) border-radius** as the standard token (used consistently for buttons, cards, and floating elements — see below).

For every button (primary, secondary, ghost, nav CTA, menu-item CTA, form submit):
- Border-radius: 1.5rem (do not use `border-radius: 999px` / pill anywhere).
- Padding: generous enough that no label ever clips or wraps awkwardly (audit every button at 320px, 768px, 1024px, 1440px widths).
- Style: modern **liquid-glass** treatment — semi-transparent background (e.g. `background: rgba(255,255,255,0.08–0.14)`), `backdrop-filter: blur(16–24px)`, a subtle 1px inner border (`rgba(255,255,255,0.18)`), soft outer shadow, subtle highlight gradient on the top edge to sell the "glass" effect.
- Primary CTA (e.g. "Order Online Now") should have a richer treatment — a subtle gold/brass or deep jewel-tone tint consistent with the restaurant's luxury palette, still with the glass blur, not a flat solid color block.
- Hover/active states: gentle scale (1.02–1.03), increased blur/opacity, no jarring color swaps.
- Fix specifically: the **cropped "highlights" buttons/pills** currently on the site — identify every instance where a button's text or icon is being clipped by a fixed height/overflow-hidden container, remove the hard overflow clipping, and let the button size to its content with proper padding.

---

## 4. NAVBAR

- Navbar **overlays the hero section** (position: fixed/sticky, transparent background over the hero) but must **not break scroll functionality, click targets, or z-index stacking** — test that all nav links and the Order button remain clickable and visually legible over any hero image/video at all scroll positions.
- Transition: navbar background should shift from fully transparent (at top, over hero) to a subtle frosted-glass bar (`backdrop-filter: blur(...)`, low-opacity dark or brand-tinted background) once the user scrolls past the hero — smooth transition, no flash/jump.
- Logo (from asset above) sits left, nav links center or right, "Order Online Now" button always right-most, always visible, always legible regardless of what's behind it (add a subtle backing/glass chip behind the button specifically if needed for contrast).
- Mobile: proper hamburger/drawer menu using the same font and button system — no default browser/theme menu styling.

---

## 5. HERO SECTION

- Hero section must be **100vh height and 100vw width** (full viewport, no default theme padding/margins constraining it), with the navbar overlaying it as described above.
- Populate the hero with **floating elements** (image cards, a small menu-highlight card, a rating/quote chip, etc. — whatever content currently exists there, reorganized) styled as floating glass panels:
  - Border-radius: 1.5rem (same token as buttons, for consistency).
  - Liquid-glass style: translucent background, backdrop blur, soft shadow, thin light border — matching the button system so the whole site feels like one coherent design language.
  - Subtle parallax or gentle float/idle animation (small, tasteful — a few px of vertical drift on a slow loop) so they feel alive without being distracting or gimmicky.
- Hero background: high-quality plating/ambience photography or video graded in the mood of the reference image provided — warm, moody, editorial lighting, not a flat stock photo look.
- Hero headline: strong serif display type, no AI-tell kicker label above it (see Section 1).

---

## 6. "OUR SERVICES" SECTION — FULL LIQUID GLASS OVERHAUL

Completely redesign this section as a modern glassmorphism module:

- Card-based layout, each service in its own glass panel: `border-radius: 1.5rem`, translucent frosted background, backdrop-blur, soft multi-layer shadow (a tight dark shadow + a wider soft ambient shadow), thin light-catching top border.
- Background behind the glass cards should have some depth/texture (a soft gradient mesh, blurred photography, or subtle brand-color glow) so the "glass" effect actually reads — glassmorphism needs something behind it to refract.
- Replace any default/stock icon set with a custom-feeling icon treatment: consistent stroke weight, consistent size, ideally tinted in a single brand accent color rather than default multi-color icon packs.
- On hover: gentle lift (translateY -4 to -8px), increased shadow depth, subtle border-glow — not a hard color flip.
- Remove the AI-tell kicker label above this section per Section 1, and rewrite the section intro copy to be specific to this restaurant's actual services (e.g. private dining, catering, chef's table, event hosting) rather than generic "our services" filler.

---

## 7. MENU / PRODUCT CARDS

- Redesign menu item cards to match the same design language: `border-radius: 1.5rem`, glass or soft-elevated card style (can be slightly more opaque/solid than the hero/services glass if legibility for food photography needs it — use judgment, but keep the same radius and shadow language).
- Consistent image aspect ratio, consistent price/name/description typography using the type system from Section 2.
- "Add to order" / "View item" buttons follow the exact button system in Section 3 — no pill shapes, no default theme buttons.

---

## 8. GLOBAL DESIGN SYSTEM (to prevent this looking AI-made again)

- Define design tokens once (CSS variables or theme config) and reuse everywhere — don't hardcode radius/blur/colors per component:
  - `--radius-glass: 1.5rem`
  - `--glass-bg`, `--glass-border`, `--glass-blur`
  - Type scale, font-family variables, spacing scale
- Color palette: deep, rich, restrained luxury palette (e.g. deep charcoal/black base, warm gold/brass accent, ivory/cream text, one deep jewel tone like emerald or maroon for accents) — avoid default purple/blue SaaS gradients, avoid generic "AI startup" gradient blobs.
- Avoid perfectly generic, perfectly symmetrical AI-template layouts: introduce asymmetry, varied section rhythm, real photography, and specific restaurant details (dish names, chef name, actual address/hours) instead of lorem-ipsum-adjacent placeholder copy.
- Motion should be minimal and intentional — smooth fades/slides on scroll, no bouncy/cartoonish easing.
- Fully responsive: hero, navbar overlay, floating glass elements, and services grid must all degrade gracefully on mobile (floating elements can stack, navbar collapses to drawer, glass blur intensity can reduce slightly on low-power devices for performance).

---

## 9. QA CHECKLIST (verify before calling this done)

- [ ] "TAJ MAHAL • ROYAL FINE DINING" text no longer appears anywhere
- [ ] "TOP LIST • OUR MAINSTAY MENU" text no longer appears anywhere
- [ ] No remaining `WORD • WORD WORD`-style kicker labels anywhere on the site
- [ ] Logo asset is used correctly in navbar + favicon
- [ ] "Order Online Now" button text is never cropped, at any breakpoint
- [ ] "Explore Menu" uses the correct/consistent font and weight
- [ ] No pill-shaped (fully rounded) buttons remain anywhere — all buttons/cards use 1.5rem radius
- [ ] All previously cropped "highlight" buttons now display full label/icon with no clipping
- [ ] Hero section is exactly 100vh / 100vw with navbar overlaying it, and all nav/CTA click targets still work
- [ ] Floating hero elements have 1.5rem radius and a coherent glass style
- [ ] "Our Services" section is fully redesigned in liquid-glass style, no leftover default cards
- [ ] Fonts are consistent site-wide — no default theme font left anywhere
- [ ] Site does not visually resemble a generic AI-generated template on first glance

---

*End of brief. Implement every section above in full — do not summarize or partially apply this spec.*
