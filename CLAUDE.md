# CLAUDE.md — Penang Aesthetic Trail by FEESA

Static tourism website for **Aesthetic Travel & Tours**, promoting a 3-day heritage and Muslim-friendly trip to Penang ("Penang Aesthetic Trail"). Hosted on GitHub Pages from the repository root, `main` branch.

## Ground rules

- **No Git activity unless the user asks in that message.** Do not commit, push, branch or stash on your own. The working tree often holds the user's own uncommitted edits; leave them alone.
- **Keep the concept.** Preserve the forest-green and warm-cream heritage look, the section order of the homepage and the layout from the mockup. Refine content and fix problems; do not redesign sections, swap in a template or restyle unrelated parts. The user has made many precise design revisions over time.
- **Do not guess facts.** Prices, opening hours, fees, contact details and halal status come from the source documents (below). If something is missing or ambiguous there, ask instead of inventing it.
- **Halal wording matters.** Distinguish "halal-certified", "Muslim-owned" and "Muslim-friendly" exactly as the sources do. Search results or reviews are never proof of halal certification.

## Stack

- Plain HTML pages, one shared stylesheet `assets/site.css`, one shared script `assets/site.js` (vanilla JS). No build step, no package manager, no framework.
- Fonts: Playfair Display (headings) and DM Sans (body) from Google Fonts.
- Every page repeats the same header (with the "Explore Penang" dropdown) and footer. A change to either must be made on **all** pages.

| File | Page |
|---|---|
| `index.html` | Homepage (landing page) |
| `about.html` | About the agency: vision, mission, services |
| `contact.html` | Contact details and enquiry form (opens the visitor's email app) |
| `itinerary.html` | 3-day itinerary, the three packages, accommodation, takaful, transport |
| `food-flavours.html`, `culture-traditions.html`, `entertainment-recreation.html`, `places-to-explore.html`, `history-heritage.html`, `mosques-islamic-heritage.html` | The six "Explore Penang" pages |

## Source of truth for content

These files are git-ignored, so they exist only on the user's machine:

- `additional-info.pdf` (34 pages): the main source. Food, culture, places, entertainment, history and mosque details; agency profile (pp. 24–25); packages (pp. 26–27); takaful (p. 28); transport (pp. 29–30); accommodation (p. 31); day-by-day itinerary (pp. 32–34).
- `site-additional-info.docx`: history landmarks, takaful and package text (overlaps the PDF).
- `Penang Aesthetic Trail Travel Website Mockup.png`: the original visual concept for every page. Check it before changing a layout.
- `PROJECT_HANDOFF.md`: detailed history of design decisions and a sync audit. Newer than `README.md`, which is partly out of date (it still mentions `assets/food-map.js`, `hello@feesa-penang.com` and the Wikimedia image credits, none of which are in use).

To read the PDF/docx text, extract it with Python (`pypdf` is installed; the docx can be read as a zip of `word/document.xml`) into the scratchpad.

## Open questions (waiting on the user — do not change without confirmation)

- **Enquiry email:** the sources say `aesthetictravel&tours@gmail.com`, which is not a valid Gmail address. It is used in `assets/site.js` and `contact.html`. Left as is for now at the user's request.
- **Social handles:** listed as `aesthetictravel&tours`, also invalid on Instagram and TikTok. Footer social icons stay as non-link placeholders until real URLs are given.
- **Penang Starter price:** the PDF says "FROM 360" with no currency or per-person rule. Penang Lite is confirmed as "From RM350 per person"; Penang Signature "From RM530" (unit unconfirmed).
- **Tagline:** the PDF names the tour "From Historical *Perspectives* to Modernisation"; the mockup and site say "*Heritage*". Ask which is correct before changing either.
- **Privacy Policy / Terms:** placeholder text in the footer; no pages exist yet.
- **Photo rights:** `assets/mosque-kapitan-keling.jpg` and `assets/place-penang-hill.jpg` have no recorded credit.

Phone/WhatsApp `011-12260564` is confirmed from the PDF.

## Images

- Photos come from the source PDF. They are saved as `assets/src-<section>-<item>.webp` (each section's intro photo is `src-<section>-intro.webp`, used for the page banner, the intro image and the homepage tile). The route maps are `itinerary-day-N-map.webp` and the org chart is `organization-chart.webp`. Rumah P. Ramlee (`rumah-p-ramlee.jpg`) and the other History photos already matched the PDF and docx. When the PDF changes, re-extract its images with `pypdf` (`page.images`).
- Each Explore page has 6 venue cards. Venues not in the PDF were researched online and use free-licensed Wikimedia Commons photos saved as `assets/wm-<section>-<item>.webp`. Photo credits are not shown on the pages (the user's choice); the source files and licences are listed in the session history, not on the site. Their halal pills say "Check halal status" because no certificate was found.
- Every venue card shows a short summary plus a `<details class="card-details">` "More details" panel (`site.js` opens its contents in a pop-up `<dialog class="detail-dialog">` instead of expanding it; without JS it still expands in place) holding all remaining PDF facts. Nothing from the PDF should be left out; put new facts there rather than lengthening the card summary.
- The org chart on `about.html` has no link to the image file: it opens a full-screen zoom viewer (`[data-zoom-target]` in `site.js`), and right-click/drag are blocked on `.protected-img`. This only deters casual saving.
- Itinerary accommodation uses `.lodging-card` cards (not `.stay-card`, an old unused class with clashing rules). Urban Suites is the featured card. No hotel photos exist in the sources, so the cards show nearby landmarks labelled "Photo: nearby …".
- Food prices for Hameediyah and Restoran Kapitan are the user-approved estimates, marked "(est.)".
- Homepage videos: `.hero-play` (icon only, before "Explore Penang") and `.about-play` (beside "Learn More") take a YouTube link in `data-youtube`. Each stays hidden until a valid link is set; `site.js` plays it in a pop-up via youtube-nocookie.com, loaded only on click.
- Keep all images local in `assets/`. Do not hotlink external images (they fail offline and left blank tiles before).
- Compress before use: WebP, at most ~1600px on the long side, quality ~80 (Pillow is installed). Keep the original files; do not delete them.
- The church sketch is served as `assets/heritage-church-sketch.webp`, rendered from `Colonial Church Under Palm-Lined Skies.svg` (4.8 MB). Its transparent background must be preserved.
- `george-town-hero` and `penang-food-spread` are AI-generated artistic images; alt text and copy must not present them as real photos of named businesses.
- Give the hero image `fetchpriority="high"`; give images below the fold `loading="lazy"`.

## CSS notes

- `assets/site.css` has several layered "refresh" blocks; later rules override earlier ones (including the second `:root` with the final colour tokens). Check the whole file for a selector before editing it, and edit the last definition that actually applies.
- Breakpoints: 1100px (tighter nav), 900px (hamburger menu, grids collapse), 600px (single column). The homepage also uses 700px, 400px and 380px.
- Keep the skip link, visible `:focus-visible` outlines and the `prefers-reduced-motion` rules.

## Previewing and checking

- Serve over HTTP, not `file://`: `python -m http.server 8000` from the project root, then open `http://localhost:8000/`. Under `file://` the CSS mask on the homepage's Muslim-Friendly photo fails and the photo looks blank, which is not a real bug.
- After visual changes, check desktop and mobile (375px) in the browser, and confirm every `img` has loaded (`naturalWidth > 0`). Stop any server you started.
- The project lives in OneDrive: a write can occasionally fail with "Invalid argument" while OneDrive locks the file. Check the file is intact, then retry.
