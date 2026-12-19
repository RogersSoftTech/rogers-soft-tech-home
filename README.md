# Rogers Soft Tech Home

An Angular landing page for Rogers Soft Tech's software engineering education
and applications. The home page is at `/home`; the root URL redirects there in
the browser.

The home page includes an About section describing the founder's professional
experience, with links to LinkedIn and the Engineering Atlas preview.

## Run locally

Install Node.js 22.22.3 or later in the Node 22 line, 24.15.0 or later in the
Node 24 line, or Node 26 or later. Then run:

```shell
npm ci
npm start
```

`npm ci` fetches the private `RogersSoftTech/rogers-soft-tech-design` package
(shared colours, theme selector logic, PrimeNG preset and logos; ADR-0007 in
engineering-atlas), so the machine needs Git access to RogersSoftTech. The
deployment workflow reads it with the `DESIGN_REPO_TOKEN` Actions secret: a
fine-grained personal access token with read-only Contents access to that one
repository.

Open `http://localhost:4200/home`. Run `npm test` for unit tests and `npm run
build` for a production build.

The Theme selector follows the device's light or dark setting by default.
Choose Light or Dark to save an override in the browser, or select System to
follow the device again.

## Styling

The page uses plain Angular and CSS, with colors and the theme logic from the shared
`rogers-soft-tech-design` package (ADR-0007). It has no component library, so no
license key is needed to build or deploy it. Buttons and product cards are styled in
`src/styles.css`.

## Add a product

Add an entry to the appropriate section's `products` array in `productSections`
in `src/app/home.ts`, including its name, category, description, technologies,
public URL, and call to action. Use Labs for experimental or recreational
applications; entries can also include a status or disclaimer. Products
can be independent static sites or applications hosted on any origin; the
homepage links to them rather than deploying or embedding them. An optional
`image` can be provided to show an emblem on the card; place its asset in
`public/` and use its root-relative path.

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
   load and refresh of `/home`. The copied `staticwebapp.config.json` rewrites
   `/home` and `/home/` to the Angular shell; it does not add a catch-all rule.
4. Configure `rogers-soft-tech.com` as a custom domain on the Static Web App,
   following Azure's domain validation and DNS instructions. Check any existing
   DNS and hosting first: changing the apex domain can affect an existing site.
   The project's subdomain links are separate from the apex domain and should be
   retained in DNS. Verify `https://rogers-soft-tech.com/home` after DNS and TLS
   provisioning complete.

See [Azure Static Web Apps build configuration](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)
and [custom domains](https://learn.microsoft.com/en-us/azure/static-web-apps/custom-domain).
