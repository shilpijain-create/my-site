# Fix List — Prioritised
## CA Shilpi Jain Website · Post-Panel Review

---

## P0 — Launch Blockers
*Do not deploy until these are resolved.*

---

### P0-1 · Remove or replace the testimonial section
**Raised by:** All five reviewers unanimously.
**Problem:** Three placeholder cards reading "[Testimonial — specific outcome...]" are visible to every visitor. They signal that the site is unfinished and destroy the trust built in the preceding sections. Meera said she almost did not submit the contact form because of this.
**Fix options (choose one):**
- Option A: Remove the section entirely until real testimonials are collected. The site is credible without it.
- Option B: Replace with a "What clients say" section using 2–3 real quotes. Even informal ones ("Shilpi resolved our refund matter in 3 weeks — [Name], CFO, [Company]") are better than placeholders.
- Option C: Replace the section with a "Selected Matters" block — anonymised matter summaries with outcomes. No client names needed.

---

### P0-2 · Add WhatsApp contact
**Raised by:** Ankit (primary), Meera (confirmed).
**Problem:** The hero copy targets a CFO with an urgent GST notice. That person's first contact action is WhatsApp, not a 6-field form. The site has no WhatsApp path.
**Fix:** In the contact section, add a WhatsApp line under the phone number:
```
WhatsApp: +91 91007 72318
```
Make it a `wa.me` link. Keep the styling consistent with the other contact detail rows. No floating green button.

---

### P0-3 · Fix nav CTA visibility on initial page load
**Raised by:** Marcus.
**Problem:** Before the user scrolls 70px, the nav has a transparent background. The "Get in Touch" button (dark ink fill) renders against the warm parchment hero — readable but low contrast. The ghost-style nav links are barely distinguishable. On some screen calibrations this is worse.
**Fix:** Either (a) give the nav a subtle initial background (`rgba(245,239,227,0.6)`) from load, not just on scroll, or (b) make the initial nav text/button white/gold so they read against the parchment.

---

### P0-4 · Fix about-frame mobile overflow bleed
**Raised by:** Marcus.
**Problem:** The decorative gold border frame (`.about-frame`) is positioned `bottom: -1.2rem, right: -1.2rem`, which causes it to extend beyond its parent container on mobile. It overlaps the section content below it.
**Fix:** Add `overflow: hidden` to `.about-visual`, or add `margin-bottom: 1.5rem` to create clearance.

---

## P1 — Important
*Fix within the first week post-launch.*

---

### P1-1 · Move publications section above services
**Raised by:** Ankit, Rohit, Meera.
**Problem:** The three published books and ICAI/FICCI FLO speaking credentials are the strongest credibility signals on the site. They are on section 4 of 8. Many visitors decide whether to continue reading before they reach section 4.
**Fix:** Swap the section order: Hero → Disclaimer → About → Publications → Services → Testimonials (if filled) → Firm → CTA → Contact.

---

### P1-2 · Restructure About: lead with Shilpi, not the firm
**Raised by:** Shreya, Rohit, Meera.
**Problem:** The About section opens: "H N A & Co LLP has practised exclusively in indirect taxation since 1988." The firm is the first sentence of a personal website. Shilpi becomes the sub-character on her own page.
**Fix:** Reopen the about body with her story: "CA Shilpi Jain chose indirect taxation in 2008, not because it was available, but because it was where her interest sat." Then introduce the firm as the institution where she has built that practice.

---

### P1-3 · Add LinkedIn profile link
**Raised by:** Meera, Rohit.
**Problem:** After reading the about section and the books, both Meera and Rohit's first verification step was LinkedIn. The site provides no link. Visitors do the search manually; some do not.
**Fix:** Add LinkedIn URL to the contact details block. One line. No icon needed — consistent with the rest of the contact section style.

---

### P1-4 · Qualify FEMA service description
**Raised by:** Rohit.
**Problem:** FEMA is listed with the same confidence as GST, where GST has 12+ years of depth and FEMA is an emerging practice area. Overstating the current capability is a reputation risk.
**Fix:** Edit the FEMA card description to reflect the current stage: *"Advisory on FEMA fundamentals, inbound and outbound compliance orientation, and cross-border transaction structuring. Structured seminars for business teams on FEMA basics are conducted regularly."* Remove "regularisation of past positions" until that depth exists.

---

### P1-5 · Fix orphaned 6th service card at ~900px viewport
**Raised by:** Marcus.
**Problem:** At 900px the grid switches to 2-column, leaving the 6th card ("Indirect Tax Training") alone in the last row spanning one column. Looks unfinished.
**Fix:** Either (a) keep 3-column until 768px and switch directly to 1-column at mobile, or (b) at 2-column layout, give the 6th card `grid-column: span 2` so it spans the full row intentionally.

---

### P1-6 · Add a real photo to the About section
**Raised by:** Shreya.
**Problem:** The "SJ" initials placeholder in the About section's photo frame signals that the site is incomplete. A real professional photo would do more for brand trust than any copy change.
**Fix:** Replace the placeholder `div` with an `<img>` tag pointing to a professional headshot. The gold frame and offset decorative border remain — they work well with a real photo.

---

### P1-7 · Add response time commitment to contact section
**Raised by:** Meera, Ankit.
**Problem:** After submitting the form, visitors do not know what happens next. No timeline, no process signal.
**Fix:** Add one line below the form note: *"Inquiries receive a direct response within one business day."* Adjust the timeframe to whatever is accurate.

---

## P2 — Nice to Have
*Meaningful improvements, not urgent.*

---

### P2-1 · Add a secondary non-contact CTA
**Raised by:** Shreya, Ankit.
**Problem:** Both CTA buttons ("Discuss Your Matter" and "Write Directly") lead to contact. There is no option for a visitor who is not ready to commit but wants to stay engaged.
**Suggestion:** Replace "Write Directly" with a link to a recent article on TaxTMI, or a seminar registration page, or a downloadable GST compliance checklist. Give the fence-sitter something to do.

---

### P2-2 · Surface sector experience in the hero eyebrow
**Raised by:** Meera.
**Problem:** The five sectors served (Real Estate, Hospitality, Pharma, Manufacturing, Healthcare) are mentioned once in the services intro. A CFO from manufacturing does not scan that far.
**Suggestion:** Add to the hero eyebrow or about section: "Sectors: Manufacturing · Real Estate · Pharma · Hospitality · Healthcare." This creates immediate relevance recognition.

---

### P2-3 · Add one anonymised matter summary
**Raised by:** Rohit.
**Problem:** Professional services are bought on evidence of past outcomes. There is no case narrative anywhere on the site.
**Suggestion:** One short paragraph, anonymised: *"A manufacturing client in Hyderabad received an SCN alleging ITC reversal on capital goods. After representation before the adjudicating authority, the demand was substantially reduced. Timeline: 4 months."* No client name needed. The specificity is enough.

---

### P2-4 · Sticky mobile CTA bar
**Raised by:** Ankit.
**Problem:** On mobile, the primary CTA ("Discuss Your Matter") is only visible in the hero and the CTA banner. Long scroll sections have no persistent contact option.
**Suggestion:** A slim fixed bar at the bottom of mobile screens: "Have a GST matter? [WhatsApp] [Call]" — 44px height, gold background, appears after 200px scroll.

---

### P2-5 · `<sup>` sizing in stat numbers
**Raised by:** Marcus.
**Problem:** The `<sup>` elements inside stat numbers use `font-size: 1rem` (absolute), which renders too large relative to the parent `2.8rem` number.
**Fix:** Change to `font-size: 0.55em` for correct optical proportion.

---

## Summary Table

| ID | Issue | Effort | Impact | Priority |
|---|---|---|---|---|
| P0-1 | Remove/fill testimonials | Medium | Critical | P0 |
| P0-2 | Add WhatsApp contact | Low | High | P0 |
| P0-3 | Nav CTA visibility on load | Low | Medium | P0 |
| P0-4 | About-frame mobile bleed | Low | Medium | P0 |
| P1-1 | Move publications above services | Low | High | P1 |
| P1-2 | About: Shilpi first, firm second | Low | High | P1 |
| P1-3 | Add LinkedIn link | Low | High | P1 |
| P1-4 | Qualify FEMA description | Low | Medium | P1 |
| P1-5 | Fix orphaned 6th service card | Low | Medium | P1 |
| P1-6 | Add real photo | Low | High | P1 |
| P1-7 | Add response time commitment | Low | Medium | P1 |
| P2-1 | Secondary non-contact CTA | Medium | Medium | P2 |
| P2-2 | Sector tags in hero | Low | Medium | P2 |
| P2-3 | Anonymised matter summary | Medium | High | P2 |
| P2-4 | Sticky mobile CTA bar | Medium | Medium | P2 |
| P2-5 | `<sup>` sizing fix | Low | Low | P2 |

---

*"This is not a bad website. This is a very good website that is 85% of the way to excellent. The 15% is fixable in two sessions."*
— Panel consensus
