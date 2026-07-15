# Margi Dance Academy — Website

A single-page website for **Margi Dance Academy** (Kathak · Indian classical dance),
for the domain **margidanceacademy.com**.

Plain static **HTML / CSS / JS — no build step**. Deploys as-is to Cloudflare Pages
(or Netlify, GitHub Pages, etc.).

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole page. All editable text is marked with `PLACEHOLDER`. |
| `styles.css` | Warm Kathak theme. Re-colour everything from the `:root` variables at the top. |
| `script.js` | Animations (scroll reveals, hero, magnetic buttons), nav, theme toggle. |
| `_headers` | Security headers for Cloudflare Pages. |
| `robots.txt` / `404.html` | Deploy niceties. |
| `assets/` | Put your images here (see `assets/README.md`). |

## How to edit (no coding needed)

1. Open `index.html` in any text editor.
2. **Search for `PLACEHOLDER`** — that word marks every piece of text, price,
   phone number, address, and link you should replace with the academy's real info.
3. Save and refresh the page in your browser.

### Common edits
- **Add a class / teacher / event / gallery photo / testimonial:** find the comment
  that says **`COPY THIS BLOCK`**, copy that whole block, and paste it right below itself,
  then edit the copy.
- **Change colours/fonts:** edit the `:root` variables at the top of `styles.css`
  (`--accent` is the marigold, `--accent-2` the maroon).
- **Photos:** drop image files into the `assets/` folder, then follow the
  "swap to a photo" / "PLACEHOLDER PHOTO" comments in `index.html` to point an
  `<img src="assets/…">` at them.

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

## Notes / to-do (real content)

- Replace every `PLACEHOLDER`: academy name details, city, founding year, guru/founder
  name & bio, teachers, class descriptions, weekly schedule, fees, events, testimonials,
  email, phone, address, map link, social links.
- Add real photos (hero, faculty, gallery) and an `assets/og-image.jpg` for link previews
  (then uncomment the `og:image` line in `index.html`).
- Animations load from a CDN — consider self-hosting GSAP/Lenis later for offline resilience
  (same follow-up as the sister portfolio site).
# Margidance-website
