# Margi Dance Academy — Website

A single-page website for **Margi Dance Academy** (Kathak · Indian classical dance),
for the domain **margidanceacademy.com**.

Plain static **HTML / CSS / JS — no build step**. Deploys as-is to Cloudflare Pages
(or Netlify, GitHub Pages, etc.).

**The content is real** — taken from the academy's Facebook page (teacher Sonal Munshi,
Burnaby & North Delta locations, real class times, phone/email, and real testimonials).
What's left is marked `PLACEHOLDER`: photos, the Google enrolment form, and exact fees.

## Design language

A warm **"stage & spotlight"** look, deliberately distinct from the sister portfolio site:
theatrical dark hero with a pointer-tracked spotlight, alternating cream / deep-maroon
"stage" bands, class **cards**, a Kathak-terms **marquee**, **count-up** stats, masked
line reveals and sweep-fill buttons. Brand colours come from the Margi logo (saffron,
marigold, maroon, olive). Fonts: **DM Serif Display** (headings) + **Mukta** (body).

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole page. Editable/unfinished bits are marked `PLACEHOLDER`. |
| `styles.css` | Theme + layout. Re-colour everything from the `:root` variables at the top. |
| `script.js` | Animations (masked hero, reveals, count-up, spotlight), nav, theme toggle. |
| `_headers` | Security headers for Cloudflare Pages. |
| `robots.txt` / `404.html` | Deploy niceties. |
| `assets/` | Images live here — `logo.png` is the real logo; add photos (see `assets/README.md`). |

## How to edit (no coding needed)

1. Open `index.html` in any text editor.
2. **Search for `PLACEHOLDER`** — that word marks the few things left to add (photos,
   the enrolment form, exact fees, the North Delta address).
3. Save and refresh the page in your browser.

### Common edits
- **Add a class card / testimonial / schedule row:** find a comment that says
  **`COPY THIS BLOCK`** (or `COPY a row`), copy that block, paste it below itself, edit the copy.
- **Change colours/fonts:** edit the `:root` variables at the top of `styles.css`
  (`--saffron` primary, `--marigold` highlight, `--maroon` deep, `--stage` dark bands).
- **Photos:** drop image files into `assets/`, then follow the `PLACEHOLDER PHOTO`
  comments in `index.html` to point an `<img src="assets/…">` at them (teacher, gallery).

## Adding the enrollment form (Google Form)

The Contact section has a slot for a Google Form:

1. Build your form at [forms.google.com](https://forms.google.com).
2. **Send → `< >` (embed) tab → copy the `<iframe>` code.**
3. In `index.html`, find the `GOOGLE FORM GOES HERE` comment in the Contact section,
   delete the `<div class="form-placeholder">…</div>` block, and paste your `<iframe>`
   in its place. Keep `width="100%"`; tweak `height` to fit.

## Deploying to Cloudflare Pages

1. Push these files to a GitHub repo.
2. In Cloudflare → Pages → **Create a project** → connect the repo.
3. Framework preset: **None**. Build command: *(leave empty)*. Output directory: `/`.
4. Add the custom domain `margidanceacademy.com` in the Pages project.
5. Turn on **Always Use HTTPS** and **HSTS** in Cloudflare, and enable **2FA** on both
   Cloudflare and GitHub.

## Notes / to-do (what's left)

- **Photos:** add a real photo of Sonal (`assets/sonal-munshi.jpg`) and gallery/performance
  shots; also `assets/og-image.jpg` (1200×630) for link previews, then uncomment the
  `og:image` line in `index.html`.
- **Fees:** if you want prices shown, add them near the `PLACEHOLDER` note in the Classes section.
- **North Delta address:** add the exact address + map link in the Schedule/Contact sections.
- **Enrolment form:** create the Google Form and embed it (see above).
- Verify the current term's class times before publishing (the schedule reflects past FB posts).
- Animations load from a CDN — consider self-hosting GSAP/Lenis later for offline resilience
  (same follow-up as the sister portfolio site).
