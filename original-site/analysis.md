# NExS Landing Page - Site Analysis

**Source URL:** https://www.nexs.com
**Platform:** Squarespace
**Template:** Marquee (ID: `52a74dafe4b073a80cd253c5`)
**Downloaded:** index.html (1570 lines)

---

## Page Structure (Top to Bottom)

### 1. Navigation Header (`<header id="header">`)
- Fixed position header (via custom CSS: `#header{position:fixed}`)
- **Logo:** White NExS logo image, links to `/`
- **Desktop nav** (`#mainNavigation`) and **Mobile nav** (`#mobileNavigation`) with identical structure:
  - Home (active)
  - Case Studies (dropdown): Calculators, Dashboards, Smart Forms, Interactive Graphics, Tools for Public Utilities
  - Tutorials (dropdown): Getting Started with NExS, Hello World, Creating Your First App, Going Further: NExS.app, Summarizing Data with NExS
  - Documentation (dropdown): App Configuration, NExS Embedded API, Declarative API Demo, WordPress Plugin
  - Salesforce (dropdown): Introducing NExS Sheets (external link to sheets.nexs.com)
  - Contact Us
  - SIGN IN (external link to platform.nexs.com)
- Mobile hamburger toggle with 3-bar animation

### 2. Hero Banner (`<div class="banner-thumbnail-wrapper">`)
- Full-width background image with dark color overlay (`<div class="color-overlay">`)
- Centered white text overlay:
  - "Online calculators,"
  - "Smart forms,"
  - "Dashboards and more."
  - "Powered by your spreadsheets."
- Background image: `Website+Image.jpg` (1056x594, focal point 0.5,0.58)

### 3. Main Content (`<main id="page">`)

#### 3a. Tagline Section
- Centered italic heading (h2): "If you know how create a spreadsheet you can easily create engaging, secure, mobile-friendly applications such as calculators, smart forms, dashboards, and more. Embed them in your organization's web pages or install them on your devices."

#### 3b. Horizontal Rule

#### 3c. Feature List
Six h3/p pairs describing key features:
1. **No Coding Required** - Spreadsheet-based app creation
2. **Powered by Spreadsheet Formulas** - Calculations driven by formulas
3. **Engaging, Interactive Content** - Built-in UI components
4. **Secure** - Only expose needed elements
5. **Responsive** - Mobile and desktop support
6. **Flexible** - Various sharing and configuration options

#### 3d. Calculator Demo Section (2-column grid, 6+6)
- **Left column:** Heading "Calculators", description, "Try the live demo" text, "Learn More" button linking to `/calculators-1`
- **Right column:** Embedded NExS calculator app (EV efficiency calculator with sliders)

#### 3e. Horizontal Rule

#### 3f. Dashboard Demo Section (2-column grid, 6+6)
- **Left column:** Heading "Dashboards", description, "Try the live demo" text, "Learn More" button linking to `/dashboards-1`
- **Right column:** Embedded NExS dashboard app (sales data with Region/Sales Rep selectors)

#### 3g. Horizontal Rule

#### 3h. Smart Forms Demo Section (2-column grid, 6+6)
- **Left column:** Heading "Smarter Forms", description, "Try the live demo" text, "Learn More" button linking to `/sor`
- **Right column:** Embedded NExS smart form app (appointment scheduler with green buttons)

#### 3i. Horizontal Rule

#### 3j. Interactive Graphics Demo Section (2-column grid, 6+6)
- **Left column:** Heading "Interactive Graphics", description, "Try the live demo" text, "Learn more" button linking to `/interactivegraphics-1`
- **Right column:** Embedded NExS app (Wolfpack passing stats with QB/Game selectors)

#### 3k. Horizontal Rule

#### 3l. Happy Customers Section
- h1 heading: "A Few of our HAPPY CUSTOMERS"
- Image slider gallery (Squarespace gallery block, design: slider, aspect ratio: square, autoplay: 5s)

### 4. Pre-Footer (`<div id="preFooter">`)
- 2-column layout (6+6):
  - **Left:** Spacer + Social links (Twitter icon only, linking to https://twitter.com/NExS_Software)
  - **Right:** Newsletter signup form (Mailchimp-powered, email field + "Sign Up" button, "Join Our Mailing List" heading)
- LinkedIn tracking pixel code block

### 5. Footer (`<footer id="footer">`)
- "Back to Top" link
- Secondary navigation: CONTACT US, Privacy, Terms of Use, DMCA
- Site info: "NExS, 4001 Brothwell Court, Raleigh, NC, 27606, United States" + info@nexs.com
- Copyright: "Copyright 2021 NExS Software, Inc. All rights reserved."

---

## Image URLs

### Logo & Branding
| Description | URL |
|---|---|
| Logo (white) | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1484187706528-0X7X0R0VGQW1NBTAOCJG/NEXS_white.png?format=1500w` |
| Favicon | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1484187726507-YV7PLYIFO23AJQ8HDXHC/favicon.ico` |
| OG Image | `http://static1.squarespace.com/static/5833173c46c3c4d8618f83d0/t/5876e83abf629a162384c93c/1484187708234/NEXS_white.png?format=1500w` |

### Hero Background
| Description | URL | Dimensions |
|---|---|---|
| Hero background | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1538444057091-VFHILX4HK9O6FM9LTLSA/Website+Image.jpg` | 1056x594 |

### Customer Logo Gallery (Slider)
| Description | URL |
|---|---|
| iPro | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674925371-Y5GOL4VGDOZ3JGHPFW2C/ipro-gallery.png` |
| NCSU | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674941631-9W8X1EXWI8WQXCY586SL/ncsu-gallery.png` |
| Clean Tech | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674946411-AUKSIM4FYVSHBQ8QLCXQ/clean-tech-gallery.png` |
| Druckriegel | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674962506-3S577RVOPG99CAQ90SGI/druckriegel-gallery.png` |
| Belmont | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674972234-FYHT9GGRH52XI8WRL7QM/Belmont-gallery.png` |
| Wilson | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674981211-5LR5K1WRQ8J7ZR306AB8/Wilson-gallery.png` |
| RPU | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1688674992492-3CM2WXLCI1ALEXGG3QJT/RPU-gallery.png` |
| CZC | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1723818160263-O30ZUFV591GLPV40GPVH/czc-logo.png` |
| AMLP | `https://images.squarespace-cdn.com/content/v1/5833173c46c3c4d8618f83d0/1723818172022-IS88R5M9YGH43VCSNT28/amlp-logo.png` |

All gallery images are 1998x609px.

---

## CSS Files

### Primary Stylesheets
| Purpose | URL |
|---|---|
| Main site CSS | `https://static1.squarespace.com/static/sitecss/5833173c46c3c4d8618f83d0/139/52a74dafe4b073a80cd253c5/5833173c46c3c4d8618f83d5/1055/site.css?nocustom=true` |
| Custom CSS | `https://static1.squarespace.com/static/custom-css/5833173c46c3c4d8618f83d0/5833173c46c3c4d8618f83d5/0/custom.css` |

### Component CSS (loaded dynamically via `data-block-css`)
| Component | URL Pattern |
|---|---|
| Button | `https://definitions.sqspcdn.com/.../website.components.button.styles.css` |
| Code block | `https://definitions.sqspcdn.com/.../website.components.code.styles.css` |
| Spacer | `https://definitions.sqspcdn.com/.../website.components.spacer.styles.css` |
| Social links | `https://definitions.sqspcdn.com/.../website.components.socialLinks.styles.css` |

### Custom CSS Content
```css
#header{position:fixed}
#sidecarNav{z-index:1}
```

---

## JavaScript Files

### Squarespace Core (required for rendering)
| Purpose | URL |
|---|---|
| Polyfiller (legacy) | `//assets.squarespace.com/@sqs/polyfiller/1.6/legacy.js` |
| Polyfiller (modern) | `//assets.squarespace.com/@sqs/polyfiller/1.6/modern.js` |
| Extract CSS Runtime | `//assets.squarespace.com/universal/scripts-compressed/extract-css-runtime-17551b8eafb5a42e-min.en-US.js` |
| Extract CSS Moment JS Vendor | `//assets.squarespace.com/universal/scripts-compressed/extract-css-moment-js-vendor-6f2a1f6ec9a41489-min.en-US.js` |
| CLDR Resource Pack | `//assets.squarespace.com/universal/scripts-compressed/cldr-resource-pack-22c6db795661f68d-min.en-US.js` |
| Common Vendors Stable | `//assets.squarespace.com/universal/scripts-compressed/common-vendors-stable-b8d716935110c7b2-min.en-US.js` |
| Common Vendors | `//assets.squarespace.com/universal/scripts-compressed/common-vendors-88286999a7ee6fd5-min.en-US.js` |
| Common | `//assets.squarespace.com/universal/scripts-compressed/common-685e8299b71caa80-min.en-US.js` |
| Performance | `//assets.squarespace.com/universal/scripts-compressed/performance-b0b428cfbac6efcd-min.en-US.js` |
| Site Bundle | `https://static1.squarespace.com/static/ta/52a74d9ae4b0253945d2aee9/1055/scripts/site-bundle.js` |

### TypeKit / Adobe Fonts
| Purpose | URL |
|---|---|
| Font loader | `//use.typekit.net/ik/3Jt278hYA6ph_0UmhLUHetx9mw37xyjQg-BigbUdkjjfeTb2fFHN4UJLFRbh52jhWD9twDwUFDFRF2ZRwhwXZ26hwQyc52Fqwg7fMPG0-cNGdKuKjWFDOAwa-RS0SaBujW48Sagyjh90jhNlOeTz-etljcBDSkuRFhGaO1FUiABkZWF3jAF8OcFzdPUCdhFydeyzSabCdcmtSkoRdhXCiaiaOcTz-etljcBDSkuRFhGaO1FUiABkZWF3jAF8OcFzdPUaiaS0dcmtSkoRdhXKfhBqZAUCZPuDjAoDJ68ciWsuScIlSYbKgcmuScN3jPGHfV-IMsMMeMw6MKGHfVKIMsMMeMb6MKGHfVcIMsMMeMj6MKGHf5rIMsMMeMS6MKGHfVpIMsMMeMX6MKGHfVfIMsMMegI6MKG4fJZmIMIjMkMfH6qJyB9bMs6IJMJ7fbRxmgMgeM96MKG4f54oIMIjgKMfH6qJ6m9bMs6YJMJ7fbKMmsMgeMv6MKG4fJ4mIMIjIPMfH6qJ7WqbMy62JMJ7fbKGpsMfeMS6MKGHf55eMsMfeMX6MKGHf5AeMsMfegI6MTMgn57hD69.js` |

### Third-Party Analytics & Marketing
| Purpose | URL |
|---|---|
| Google Analytics | `https://www.googletagmanager.com/gtag/js?id=UA-88696069-1` |
| LuckyOrange | `https://d10lpsik1i8c69.cloudfront.net/w.js` |
| Mailchimp Popup | `//downloads.mailchimp.com/js/signup-forms/popup/embed.js` |
| Mailchimp Connected | `https://chimpstatic.com/mcjs-connected/js/users/4da9fc0a0aa67d35e1ef6d83b/9167c61b814cd6f713a80c050.js` |
| LinkedIn Insight | `https://snap.licdn.com/li.lms-analytics/insight.min.js` |

### NExS Embedded Apps
All loaded via: `https://static.nexs.com/js/nexs_embed.js`

| Demo | App URL |
|---|---|
| Calculator (EV efficiency) | `https://platform.nexs.com/app/b0c931fd-eff1-40c5-a2b6-63557448fca3` |
| Dashboard (sales data) | `https://platform.nexs.com/app/db4fa8a4-aa15-471d-9923-9e55b4d47b1c` |
| Smart Forms (appointments) | `https://platform.nexs.com/app/1108be35-22ff-43d3-a548-abff35f2e516` |
| Interactive Graphics (stats) | `https://platform.nexs.com/app/15ef4b87-ea09-432d-9554-07a2dc343c24` |

---

## Fonts

### Primary Fonts (Adobe Fonts / TypeKit)
| Font Family | Usage |
|---|---|
| `proxima-nova` | Primary body/heading font (Squarespace default) |
| `futura-pt` | Secondary font, used in some elements |
| `adelle-sans` | Available in template font stack |
| `europa` | Available in template font stack |

### Fallback Font Stack
```
font-family: "proxima-nova", "Helvetica Neue", Helvetica, Arial, sans-serif;
font-family: "Helvetica Neue", Arial, sans-serif;
font-family: Georgia, "Times New Roman", serif;
```

### Icon Fonts
| Font | Usage |
|---|---|
| `squarespace-ui-font` | Squarespace UI icons |
| `social-icon-font` | Social media icons |

### SVG Icons
- Twitter icon rendered as inline SVG (`<symbol id="twitter-unauth-icon">`, `<symbol id="twitter-unauth-mask">`)
- Social icons also reference `/universal/svg/social-accounts.svg`

---

## Key Visual / Layout Patterns

### Color Scheme
- **Header:** Transparent, overlays the hero banner (class: `transparent-header`)
- **Hero:** Dark overlay on background image, white text
- **Body:** Light background, dark text
- **Buttons:** Solid style, pill-shaped corners
- **HR dividers:** #bbb color, 1px height
- **Newsletter form:** Dark theme (class: `newsletter-style-dark`)

### Layout System
- Squarespace 12-column grid (`sqs-grid-12`)
- Demo sections use 2-column layout: `sqs-col-6` + `sqs-col-6`
- Content is left-aligned within columns, headings centered
- Max content width constrained by Squarespace template settings

### Responsive Behavior
- Mobile navigation in sidecar (`#sidecarNav`)
- Touch-styles class added to `<html>` (removed if no touch support)
- Breakpoint at 432px for mobile-specific hiding

### Animation & Interaction
- Gallery slider: autoplay at 5 seconds, arrow controls, square thumbnails
- Buttons use `data-animation-role="button"` for scroll-triggered animation
- Header: `show-on-scroll` behavior (appears on scroll)
- Font loading: `wf-loading` class with 3s transparent animation

### Squarespace-Specific Elements to Strip
- `data-content-field` attributes
- `data-block-type` attributes
- `SQUARESPACE_ROLLUPS` config
- `Static.SQUARESPACE_CONTEXT` JSON
- Cookie consent system
- Squarespace form submission handlers
- `Y.use('squarespace-form-submit', ...)` patterns
- `ImageLoader.bootstrap()` calls
- `Squarespace.afterBodyLoad(Y)` call

---

## Summary of External Domains

| Domain | Purpose |
|---|---|
| `images.squarespace-cdn.com` | Image CDN |
| `static1.squarespace.com` | CSS, JS, static assets |
| `assets.squarespace.com` | Universal JS bundles |
| `definitions.sqspcdn.com` | Component CSS/JS definitions |
| `use.typekit.net` / `p.typekit.net` | Adobe Fonts |
| `platform.nexs.com` | NExS app platform (embedded apps) |
| `static.nexs.com` | NExS embed script |
| `sheets.nexs.com` | NExS Sheets product |
| `www.googletagmanager.com` | Google Analytics |
| `d10lpsik1i8c69.cloudfront.net` | LuckyOrange analytics |
| `downloads.mailchimp.com` | Mailchimp popup |
| `chimpstatic.com` | Mailchimp connected JS |
| `snap.licdn.com` | LinkedIn Insight |
| `px.ads.linkedin.com` | LinkedIn tracking pixel |
