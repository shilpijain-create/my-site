# Marcus Tan — Product Designer
## Independent Review

---

### Methodology

Reviewed at: 1440px desktop, 768px tablet, 390px mobile (iPhone 14 simulation). Checked visual hierarchy, CTA placement, whitespace, interactive states, and load path.

---

### Visual Hierarchy — Desktop

**Strong.** The typographic scale is doing real work. H1 at ~5.8rem, H2 at ~2.9rem, section labels at 0.67rem tracked caps — the system is coherent and the eye knows where to go. The gold accent colour is used with restraint; it never competes with the content. The dark publications section provides necessary rhythm contrast. No complaints at the macro level.

**One hierarchy failure:** The about section credentials strip ("12+ Years / 3 Books / 2,836 TaxTMI Contributions") is positioned after three paragraphs of body text. These numbers are proof points — they should be higher. The visitor who skims will miss them entirely.

---

### CTAs

**Hero CTAs: pass.**
"Discuss Your Matter" (dark) and "View Services" (ghost) are correctly sized and spaced. The dark button reads as primary. The ghost button reads as secondary.

**Critical issue: ghost button on the transparent hero nav.**
Before the user scrolls 70px to trigger the `.scrolled` class, the nav background is transparent. On the hero section (warm parchment background), the nav links and ghost-border CTA button are barely visible. "Get in Touch" in nav renders as dark text on a near-same-tone background. This is a real readability issue on first load before any scroll.

**CTA banner: sizing problem on mobile.**
At 390px, the two buttons in the CTA banner ("Discuss Your Matter" + "Write Directly") stack correctly. But the gold background + white text buttons have very similar visual weight. There is no clear primary/secondary distinction when stacked vertically. One button should be filled, one should be outlined — they currently both fill white.

---

### Whitespace

Desktop: Appropriate. The `6.5rem` section padding gives the content room. The services grid 1px gap background creates a crisp dividing structure without heaviness.

Mobile: The section padding reduces to ~1.5rem via `clamp`. At 390px this is acceptable but the services grid stacks to 1-column at 480px — this creates very long scroll. Consider 2-column services grid at 480px–640px range.

---

### Mobile Responsiveness — Specific Issues

**Issue 1: Nav logo overflow at small sizes.**
The SVG logo (viewBox 300×56, rendered at height=34) is approximately 182px wide at 34px height. On a 390px screen with `var(--pad)` on both sides (~48px total), the nav has ~342px. Logo takes 182px, leaving 160px for the hamburger. This works, but it is tight. On 320px screens (older Android) it may overflow.

**Issue 2: Hero stats visibility on mobile.**
At 1024px, stats move from right column to a flex row below the CTAs. The layout adjusts correctly per the CSS. However, the `hero-stats` has `animation: fadeIn 0.8s ease 0.85s forwards` starting at `opacity: 0`. On slow connections, if the user scrolls quickly past the hero before 0.85s, the stats may never become visible because the IntersectionObserver only fires `.visible` on elements with class `.reveal` — the hero stats use CSS animation, not the observer. This is fine. But worth noting.

**Issue 3: Services grid at 900px.**
At exactly 900px the grid switches from 3-column to 2-column. This creates an orphaned single card in row 3 (the 6th card). The 6th service card "Indirect Tax Training" renders alone spanning half the grid. This looks unfinished. Fix: at 2-column grid, ensure 6 cards in 3 rows, or switch to 3-column at a wider breakpoint.

**Issue 4: About section on mobile — image order.**
`about-visual` has `order: -1` on mobile, so the image placeholder appears above the text. Correct. But the `about-frame` decorative border (positioned `bottom: -1.2rem, right: -1.2rem`) bleeds outside its container on mobile and may overlap the content below it. Needs `overflow: hidden` on the parent or a margin-bottom added.

**Issue 5: Cities grid at 480px.**
Switches to 2-column. 16 city names in 2 columns = 8 rows. This is a very long block of small text at the bottom of The Firm section. Consider a flex-wrap pill layout instead at mobile.

---

### Typography

**One inconsistency:** The `<sup>` elements inside `firm-stat-num` and `stat-num` use `font-size: 1rem` (absolute) inside a `2.8rem` parent. This renders the superscript too large relative to the number. Should be `0.5em` or `0.6em` for correct optical sizing.

---

### Load Performance

Google Fonts loaded via `<link>` with `preconnect` — correct. Two font families, 4 weights. Acceptable.

No images. SVG inline. No external JS. The page is very lean. Load time should be excellent.

**One unnecessary cost:** The `backdrop-filter: blur(16px)` on the scrolled nav is GPU-accelerated but can cause jank on low-end Android. A safer fallback: add `@supports not (backdrop-filter: blur(1px))` and use a solid `rgba(250,250,248,0.98)` background instead.

---

### Verdict

The design system is solid and the execution is high quality. The three issues that need fixing before launch are: (1) nav button visibility on initial load, (2) the orphaned 6th service card at 900px, (3) the about-frame overflow bleed on mobile. Everything else is polish.

**Score: 7/10.** Well-built. Three real bugs.
