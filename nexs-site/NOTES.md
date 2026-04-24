# NExS Static Site - Build & Testing Notes

## Build Configuration

- **Output mode:** `static` (Astro default, no `output` property set in `astro.config.mjs`)
- **Build command:** `npm run build`
- **Output directory:** `dist/`
- **Preview command:** `npm run preview` or serve `dist/` with any static file server

## Build Status

Build completes successfully with no errors. Output is a single `index.html` plus static assets.

### Output Structure

```
dist/
  index.html          (40KB - full page)
  favicon.ico
  favicon.png
  favicon.svg
  css/
    site.css          (531KB - Squarespace base styles)
    custom.css        (7KB  - layout overrides for static site)
    button-styles.css
    code-styles.css
    dialog.css        (169KB - Squarespace dialog system)
    forms.css
    popup-overlay.css
    simple-liking.css
    social-buttons.css
    socialLinks-styles.css (30KB)
    spacer-styles.css
  js/
    nexs-embed.js     (NExS embed loader)
    + Squarespace runtime JS files
  images/
    hero-background.jpg
    logo-white.png
    favicon.png
    og-image.png
    customer-*.png    (9 customer logos)
  fonts/
    social-icon-font.eot/svg/ttf/woff
    squarespace-ui-font.eot/svg/ttf/woff
  svg/
    social-accounts.svg
```

## Asset Verification

All local assets referenced by the HTML exist in `dist/` and return HTTP 200:

- All 13 images load correctly
- All 11 CSS files load correctly
- All JS files load correctly
- Font files load correctly
- SVG icons load correctly

No 404 errors for any local resource.

## Functional Verification

### Interactive Elements

| Element | Status | Notes |
|---------|--------|-------|
| Mobile nav toggle | Working | Hamburger icon opens/closes sidecar drawer |
| Body overlay (mobile) | Working | Clicking overlay closes mobile nav |
| Header scroll behavior | Working | Transparent at top, solid background on scroll |
| Customer logo gallery | Working | Auto-advances every 5s, prev/next buttons |
| NExS embedded apps | Working | 4 embeds load from `static.nexs.com` |
| Newsletter form | Functional | Submits to Mailchimp |
| Social links | Working | Twitter link opens in new tab |
| Back to Top link | Working | Anchors to header |
| Dropdown navigation | Working | Hover to show on desktop |

### CSS Applied

The page uses the full Squarespace `site.css` (531KB) which includes the Marquee template styles, plus a `custom.css` override file that:

- Shows the hero banner (Squarespace hides it by default; JS normally toggles it)
- Styles the hero background image with proper cover sizing
- Implements header scroll behavior (transparent to solid background)
- Creates desktop navigation layout (horizontal flex with hover dropdowns)
- Implements mobile navigation (sidecar drawer with overlay)
- Styles the two-column layout for demo sections
- Styles buttons, footer, newsletter form, and social icons
- Adds responsive breakpoints for tablet and mobile

## Known Issues & Visual Discrepancies

### Minor Issues

1. **Font loading**: The site uses Adobe Fonts (TypeKit) via `use.typekit.net`. Fonts will only display if the TypeKit account is active and the URL is accessible. Fallback fonts are `Helvetica Neue, Arial, sans-serif`.

2. **Squarespace JavaScript removed**: The original site used Squarespace's JavaScript runtime for dynamic image sizing (`ImageLoader.bootstrap()`), cookie consent, analytics, and form handlers. These are all removed. The hero image uses CSS `object-fit: cover` instead of Squarespace's dynamic sizing.

3. **Empty CSS files**: Several CSS files from Squarespace (`dialog.css`, `forms.css`, etc.) are included but their styles are primarily for Squarespace's editing interface, not the public-facing site. They don't affect the layout.

4. **External page links**: Navigation links to other Squarespace pages (`/calculators-1`, `/dashboards-1`, etc.) will 404 since only the landing page was converted. These could be redirected or converted to additional pages.

5. **Astro scoped attributes**: Astro adds `data-astro-cid-*` attributes to HTML elements. These don't affect external CSS files but are added to inline styles. No visual impact.

### Potential Enhancements

- Remove unused Squarespace JS files (`common.js`, `common-vendors.js`, etc.) to reduce asset size
- Replace TypeKit with self-hosted fonts for offline capability
- Add additional Astro pages for navigation links
- Implement cookie consent banner if required
- Optimize images (customer logos could be converted to WebP)

### Mobile Responsiveness

The site is responsive with breakpoints at:
- **Desktop** (>768px): Full two-column layout, horizontal nav with dropdowns
- **Tablet** (641-768px): Stacked columns, horizontal nav
- **Mobile** (<640px): Single column, hamburger menu with sidecar drawer, adjusted hero text sizes

## How to Preview

```bash
cd nexs-site
npm run build
npm run preview
# Or use any static file server:
npx serve dist
```
