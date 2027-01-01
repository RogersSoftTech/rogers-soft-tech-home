# Rogers Soft Tech Home

The company website: the home page at `/`, examples from the DevFlightDeck app at
`/devflightdeck`, a RigWrench page at `/rigwrench`, the
Privacy Policy at `/privacy` and the Terms of Use at `/terms`. `/home` still works
and shows the home page.

It introduces Rogers Soft Tech, features RunbookAtlas, lists the other
products, and describes the founder's professional experience.

## Run locally

Install Node.js 22.22.3 or later in the Node 22 line, 24.15.0 or later in the
Node 24 line, or Node 26 or later. Then run:

```shell
npm ci
npm start
```

`npm ci` fetches the private `RogersSoftTech/rogers-soft-tech-design` package
(shared colors, theme selector logic and logos; ADR-0007 in
engineering-atlas), so the machine needs Git access to RogersSoftTech. The
deployment workflow reads it with the `DESIGN_REPO_TOKEN` Actions secret: a
fine-grained personal access token with read-only Contents access to that one
repository.

Open `http://localhost:4200`. Run `npm test` for unit tests and `npm run
build` for a production build.

The Theme selector follows the device's light or dark setting by default.
Choose Light or Dark to save an override in the browser, or select System to
follow the device again.

## How the site is built

`npm run build` writes every page as a finished HTML file (Angular prerendering,
`outputMode: static`), so search engines and link previews can read the text and
tags without running JavaScript. Production serves only static files. To add a
page, add a route with a `title` and `description` in `src/app/app.routes.ts`, a
rewrite in `public/staticwebapp.config.json`, and an entry in
`public/sitemap.xml`.

| What | Where |
|---|---|
| Page text and layout | `src/app/home.html`, `home.css` |
| Products other than RunbookAtlas | `src/app/products.ts` |
| DevFlightDeck examples (screens use made-up data only) | `src/app/devflightdeck-page.ts`, `devflightdeck-page.html` |
| DevFlightDeck demo at `/devflightdeck/demo/` | `src/demo` in the private dev-flight-deck repository. The deployment downloads the published build, so it isn't there when you run this site locally |
| RigWrench click-through guide | `src/app/rigwrench-guide.ts`. `tools/rigwrench-guide.mjs` takes its pictures |
| RigWrench page | `src/app/rigwrench-page.*`, screenshots in `public/rigwrench` |
| Planned prices on both product pages | `plans` in each page's `.ts` file, drawn by `src/app/product-plans.ts` |
| Hero drawing | `src/app/drawing-sheet.ts` |
| Titles, descriptions, canonical links, sharing tags | `src/app/app.routes.ts`, `page-metadata.ts`, `src/index.html` |
| Consent and analytics | `src/app/analytics.ts`, `consent-banner.ts` |
| Version in the footer and the "New version available" notice, which follow `docs/website-updates.md` in rogers-soft-tech-design | `tools/stamp-version.mjs`, `src/app/site-version.ts`, `update-notice.ts` |
| Links to RunbookAtlas, with campaign tags | `src/app/atlas-link.ts` |

## Styling

The page uses plain Angular and CSS, with colors and the theme logic from the
shared `rogers-soft-tech-design` package (ADR-0007). Manrope (headings) and DM
Sans (text) are self-hosted in `public/fonts` under the SIL Open Font License.
Buttons and shared rules are in `src/styles.css`. The RunbookAtlas section
is navy in both themes, to match its logo.

Images are WebP at about twice their displayed size. `rogers-soft-tech-share-v2.png`
(1200 x 630) is the picture shown when a link is shared; if its wording changes,
give it a new file name so that LinkedIn and others fetch it again.

RunbookAtlas was called Engineering Atlas, and for one day Runbook & Reason, until
December 2026. The first name stays only where something depends on it: the
`engineering_atlas` analytics value (so reports stay continuous) and code names
such as `AtlasLinks`.
The picture beside the name is the approved app icon artwork cropped to a circle,
until a RunbookAtlas logo is supplied; never redraw or recolor it.

DevFlightDeck was called Dev Tools until December 2026. The old name stays only in its
repository name, the `dev_tools` analytics value, and the old address, `/dev-tools`,
which redirects.

RigWrench was called Workstation Provisioning until December 2026. The old name stays
only in its repository name, the `workstation_provisioning` analytics value (so reports
stay continuous), and the old address, `/workstation-provisioning`, which redirects.

## Add a product

Add an entry to `products` or `labs` in `src/app/products.ts`. Use Labs for
experimental or recreational applications. Entries can include a status, a
disclaimer and an image from `public/`. Leave out `url` for a private project.

The RigWrench screenshots show the real app with sample data, in
light and dark. Take new ones when the app's screens change, and never show a real
computer name, email address or folder. A `-phone` picture replaces the wide one on
small screens. The click-through guide has its own: run
`node tools/rigwrench-guide.mjs <folder of a rig-wrench checkout>` and look at the results.

## Analytics and campaign links

Google Analytics 4 (property `G-NZT8G791JR`, set in `src/app/analytics.ts`) loads
only after a visitor accepts it. Before that, and after Decline, no Google script
loads and no cookie is set. Advertising features are refused in code. The site
used to load the same property through Google Tag Manager on every visit; that
container is no longer used here.

| Event | Parameters | When |
|---|---|---|
| `page_view` | set by Google | each page |
| `cta_click` | `cta` (`engineering_atlas`, `products`, `free_lesson`, `dev_tools_interest`, `workstation_provisioning_interest`, `dev_tools_demo`, `dev_tools_download`), `location` (`header`, `hero`, `featured`, `plans`, `intro`) | a main button is used |
| `product_click` | `product` (`my_money`, `dev_tools`, `workstation_provisioning`, `mass_lottery`) | a product link is used |

Tag links in posts and ads with `utm_source`, `utm_medium`, `utm_campaign`,
`utm_content` and `utm_term`. Google Analytics reads them, and links from here to
RunbookAtlas carry the same tags on. For example:

```text
https://rogers-soft-tech.com/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=engineering_gap&utm_content=performance_challenge
```

Never put personal information in a tag or an event. If you change what is
collected, change `src/app/privacy-page.ts` in the same pull request.

## Deploy to Azure Static Web Apps

1. Create a GitHub repository and push this project to it.
2. In Azure, create a Static Web App connected to that repository, or connect an
   existing Static Web App **only if you intend to replace its current site**.
   Select the Angular build preset, set the app location to `/`, leave the API
   location empty, and set the output location to
   `dist/rogers-soft-tech-home/browser`. Add the Azure deployment token to
   GitHub as `AZURE_STATIC_WEB_APPS_API_TOKEN`. The workflow deploys pushes to
   `main`; update its branch filter if your default branch differs.
3. Confirm the deployment works at the Azure-provided URL, including a direct
   load and refresh of `/home`, `/privacy` and `/terms`. The copied
   `staticwebapp.config.json` maps each of them to its HTML file and sets caching;
   it does not add a catch-all rule.
4. Configure `rogers-soft-tech.com` as a custom domain on the Static Web App,
   following Azure's domain validation and DNS instructions. Check any existing
   DNS and hosting first: changing the apex domain can affect an existing site.
   The project's subdomain links are separate from the apex domain and should be
   retained in DNS. Verify `https://rogers-soft-tech.com/` after DNS and TLS
   provisioning complete.

See [Azure Static Web Apps build configuration](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)
and [custom domains](https://learn.microsoft.com/en-us/azure/static-web-apps/custom-domain).
