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
- Every page repeats the same header (with the "Explore Penang" dropdown and "Travel Essentials" and "Gallery" links) and footer. A change to either must be made on **all** pages.

| File | Page |
|---|---|
| `index.html` | Homepage (landing page) |
| `about.html` | About the agency: vision, mission, services |
| `contact.html` | Contact details and enquiry form (opens the visitor's email app) |
| `itinerary.html` | 3-day itinerary and the three packages, with a link to Travel Essentials |
| `travel-essentials.html` | Accommodation (the four hotel cards), transportation and travel takaful, moved here from the itinerary |
| `gallery.html` | Trip photos in three groups (food, attractions, group) and the trip vlog |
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
- **Social handles:** Instagram is `https://www.instagram.com/aesthetictravels.co` (user, Dec 2026), linked from the footer icon on all pages and on `contact.html`. The source handle `aesthetictravel&tours` is invalid and was removed from the site. TikTok is `https://www.tiktok.com/@yeorobun0` (user, Dec 2026), linked from the footer icon on all pages and on `contact.html`. The Facebook and YouTube footer icons were removed at the user's request (Dec 2026); do not add them back without real URLs.
- **Package prices:** Penang Starter RM599, Penang Lite RM629, Penang Signature RM829, all per person (client's new prices, Dec 2026). They replace the older, lower prices in the PDF and docx; do not change them back. They appear in `itinerary.html`, `index.html` ("from" price, twice) and the `contact.html` package list. The Meal Allowance Policy under the package cards is the client's wording; the allowance amount in RM has not been given, so do not invent one.
- **Tagline:** the PDF names the tour "From Historical *Perspectives* to Modernisation"; the mockup and site say "*Heritage*". Ask which is correct before changing either.
- **Footer notice:** "This website is for academic purposes only." replaced the Privacy Policy / Terms placeholders on all pages at the user's request (Dec 2026). Do not add those back.
- **Photo rights:** `assets/mosque-kapitan-keling.jpg` and `assets/place-penang-hill.jpg` have no recorded credit.

Phone/WhatsApp `011-12260564` is confirmed from the PDF.

## Images

- Photos come from the source PDF. They are saved as `assets/src-<section>-<item>.webp` (each section's intro photo is `src-<section>-intro.webp`, used for the intro image and the homepage tile). The route maps are `itinerary-day-N-map.webp` and the org chart is rendered from the user's vector chart PDF `organization-chart-source.pdf` (git-ignored) with `pypdfium2`: `organization-chart.webp` (778×1100, on the page) and `organization-chart-full.webp` (1697×2400, used by the zoom viewer via `data-zoom-src`). Rumah P. Ramlee (`rumah-p-ramlee.jpg`) and the other History photos already matched the PDF and docx. When the PDF changes, re-extract its images with `pypdf` (`page.images`).
- Each Explore page has 6 venue cards. Venues not in the PDF were researched online and use free-licensed Wikimedia Commons photos saved as `assets/wm-<section>-<item>.webp`. Photo credits are not shown on the pages (the user's choice); the source files and licences are listed in the session history, not on the site. Their halal pills say "Check halal status" because no certificate was found.
- Explore page venue cards show only the chips, status pill, summary and Google Maps button: the user removed their "More details" sections (Dec 2026), so PDF facts beyond those are not on those pages. Only the accommodation cards on `travel-essentials.html` keep a `<details class="card-details">` "View more", which `site.js` opens as a pop-up `<dialog class="detail-dialog">`, turning each `<h4>` section into an icon card (`.fact-grid` / `.fact`). Do not repeat there what the chips or summary already say.
- The org chart on `about.html` has no link to the image file: it opens a full-screen zoom viewer (`[data-zoom-target]` in `site.js`), and right-click/drag are blocked on `.protected-img`. This only deters casual saving.
- Accommodation (on `travel-essentials.html`) uses `.lodging-card` cards (not `.stay-card`, an old unused class with clashing rules). Urban Suites is the featured card and uses the user-supplied photo `assets/urban-suites-penang-exterior.webp` (the earlier collage `urban-suites-penang.webp` is kept but unused). The three alternative hotels use user-supplied photos: `assets/cititel-express-penang.webp`, `assets/sunway-hotel-georgetown.webp` and `assets/royale-chulan-penang.webp`. All four hotel pop-ups follow the same layout (Location, Price note, Facilities as a `.facility-icons` grid, Muslim traveller considerations), with addresses, facilities and check-in times taken from each hotel's official website. Each lodging card has a "Hotel Website" button (`.hotel-site-link`) beside "Google Maps" inside `.card-cta-group`.
- Food prices for Hameediyah and Restoran Kapitan are the user-approved estimates, marked "(est.)".
- Homepage videos: `.hero-play` (icon only, before "Explore Penang") and `.about-play` (beside "Learn More") take a YouTube link in `data-youtube`. Each stays hidden until a valid link is set; `site.js` plays it in a pop-up via youtube-nocookie.com, loaded only on click.
- Gallery page (`gallery.html`): the user's own trip photos in three sliders (`.photo-slider`, food, attractions, group), saved as `assets/trip-<group>-NN.webp` (not `gallery-*`, which are unused hotel photos). Each `li` sets `--ratio` (width / height) so nothing is cropped, and photos show no captions (removed at the user's request); keep the alt text for screen readers, but do not name places or dishes that are not visible in the photo or confirmed by the user. The user compared the slider with a bento grid and chose the slider. The vlog takes a YouTube link in `data-youtube` on `.vlog-play`. Its cover, `assets/trip-vlog-thumbnail.webp`, is the video's own YouTube thumbnail; replace it if the video changes. Do not add stock or PDF photos here.
- Logo (user-supplied, Dec 2026): header and footer on all pages use `assets/aesthetic-logo-emblem.webp` beside `aesthetic-logo-wordmark.webp` (`-light` version in the dark footer), cut from `aesthetic-logo-original.jpg`. The "Penang, Malaysia" line is left out: it is too small to read. The tab icon (`assets/favicon/favicon-palm.ico`, `favicon-palm-192.png`, `apple-touch-icon.png`) is the palm tree alone, because the full emblem blurs at 16px.
- Keep all images local in `assets/`. Do not hotlink external images (they fail offline and left blank tiles before).
- Compress before use: WebP, at most ~1600px on the long side, quality ~80 (Pillow is installed). Keep the original files; do not delete them.
- The church sketch is served as `assets/heritage-church-sketch.webp`, rendered from `Colonial Church Under Palm-Lined Skies.svg` (4.8 MB). Its transparent background must be preserved.
- Every page except the homepage gets its own realistic, AI-generated banner matched to that page's content, `assets/banner-<page>.webp` (1536×640), with no people (user request, Dec 2026: no women with uncovered hair in banners). Gallery and Contact share the Itinerary banner, `assets/banner-itinerary.webp` (user request, Dec 2026). Do not go back to drawn SVG banners; the user rejected them. Generator: FLUX.1 Krea [dev] on Hugging Face (non-commercial licence, limited free runs). Check each picture for people, text and anything that looks like alcohol. Do not present them as photos of real places, and do not reuse content photos as banners.
- The homepage uses `assets/george-town-hero-hijab.webp`, an edit of `george-town-hero.png` in which the walking woman wears a hijab (user request, Dec 2026). Do not switch back to the original.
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
