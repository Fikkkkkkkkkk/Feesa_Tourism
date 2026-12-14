# Penang Aesthetic Trail by FEESA

A static Penang travel site based on the local visual mockup. The pages use shared CSS and JavaScript in `assets/` and can be hosted from the repository root on GitHub Pages.

## Current site

- `index.html` is the homepage. Its six Explore Penang cards link to separate destination pages.
- `food-flavours.html` is the Food & Flavours page. The other five destination pages are simple coming-soon pages until their content is ready.
- `assets/site.css` and `assets/site.js` provide styling and navigation behavior. `assets/food-map.js` handles the Food & Flavours map; `assets/maps-config.js` holds its public browser configuration.
- The George Town street, Penang food spread, and three Food & Flavours dish photos are AI-generated artistic depictions. The dish photos illustrate the dishes; they are not photographs of food served by the named businesses. The colonial church SVG is the sketch illustration in the About section. Externally hosted image credits are listed below.
- The Plan Your Trip link opens a draft email. Verify `hello@feesa-penang.com` before publishing.

## Image credits

- Penang Hill funicular: [HundenvonPenang](https://commons.wikimedia.org/wiki/File:Penang_Hill_funicular_railway.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Kapitan Keling Mosque: [Mohammed Al-Naser](https://commons.wikimedia.org/wiki/File:Kapitan_Keling_Mosque.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

## Preview

Open `index.html` in a browser, or serve the directory:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Google Maps on Food & Flavours

The four experience buttons select one food category at a time. With Google Maps configured, the page searches within an approximate Penang Island and Seberang Perai bounding box, updates advanced markers and map bounds, and shows a place name, address, and Google Maps link when a marker is selected. A rating is requested only when a marker is selected, because that field uses a higher-priced Places tier. Repeated clicks on the selected category are ignored, and simultaneous requests for one category are shared; completed Places results are not stored across category changes. Halal Dining shows Google search results, **not verified halal certification**; visitors should confirm certification with the venue or an official source.

To enable the interactive map:

1. In Google Cloud, create or choose a project with billing enabled. Enable **Maps JavaScript API** and **Places API (New)**.
2. Create a **JavaScript map ID** for advanced markers, using a vector or raster map.
3. Create a browser API key. Set **Application restrictions → Websites** to the origins that will serve this site, for example `https://<your-username>.github.io/*` for GitHub Pages and `http://localhost:8000/*` for a local server. Add your own domain if used. Set **API restrictions** to **Maps JavaScript API** and **Places API (New)** only. Google may receive only the origin as a referrer, so avoid relying on a repository-path-only restriction.
4. Put the restricted browser key and map ID in `assets/maps-config.js` as `apiKey` and `mapId`. They are intentionally blank in the repository. Do not put an unrestricted or private server key in this static site.
5. Serve the site over HTTP for local testing and open `food-flavours.html`. Check each category, marker details, and browser console. A `file://` preview may not send a usable referrer for a website-restricted key.

If the key or map ID is missing, the category buttons and category-specific **Explore on Google Maps** link still work. The page also keeps that link available if the Maps API or a search fails. See Google's [Text Search (New)](https://developers.google.com/maps/documentation/javascript/place-search), [advanced marker setup](https://developers.google.com/maps/documentation/javascript/advanced-markers/start), and [API key security guidance](https://developers.google.com/maps/api-security-best-practices).

## Deploy

In GitHub repository Settings → Pages, select the `main` branch and `/ (root)` folder. No build step is needed.

The source document and local mockup are ignored by Git. Keep the extracted site assets tracked.
