# VISCO VEE Website

A responsive static website for VISCO VEE, showcasing branding, printing, embroidery, workwear, signage, apparel, and printing equipment.

## Features

- Responsive navigation and hero section with WhatsApp and a dedicated quote form.
- Product category cards that open the related image gallery.
- Horizontal, keyboard- and touch-scrollable image galleries with arrow controls.
- Four-step "How It Works" section with staggered GSAP scroll animations.
- Mobile-friendly layouts and reduced-motion support.
- Opt-in Google Analytics and Google Tag Manager, including campaign-attributed visits and scroll-depth events.
- A Services dropdown linking to dedicated Uniforms, Printing, Branding, Marketing Materials, and Branding Equipment pages.
- Search metadata, canonical URLs, social sharing tags, and an organization schema on the homepage.
- Crawler guidance in `robots.txt` and a site URL index in `sitemap.xml`.

## Run locally

There is no build step or npm installation. From the project root, either open `index.html` in a browser or start a local server:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. Stop the server with `Ctrl+C`.

The quote form submits to Formspree and works on static hosting. Configure the Formspree endpoint to deliver submissions to `sales@viscovee.online` and complete any email verification required by Formspree.

Analytics tags load only after a visitor allows analytics cookies. Consent is saved in the browser, and advertising/remarketing storage remains denied. GA4 tracks page views, quote-form submissions, and scroll depth (25%, 50%, 75%, 90%, and 100%). Add campaign parameters such as `utm_source`, `utm_medium`, and `utm_campaign` to advertising links to distinguish paid campaign visits. The GTM container may also send GA4 events if configured to do so; avoid configuring duplicate page-view or event tags there.

The website uses relative paths for its images. Keep the image folders and filenames unchanged, or update the references in `index.html` and `script.js`.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html` | Page content, navigation, categories, process steps, and gallery dialog |
| `style.css` | Visual design, responsive layouts, and CSS animations |
| `script.js` | Navigation, category gallery controls, scroll animations, and consent-aware analytics |
| `terms.html` | Formatted Terms and Conditions page |
| `Uniforms.html`, `Printing.html`, `Branding.html` | Service detail pages |
| `Marketing Materials.html`, `Branding Equipment.html` | Service detail pages |
| `robots.txt`, `sitemap.xml` | Search crawler rules and canonical page index |
| `Terms and conditions.txt` | Source text for the published terms |
| `ViscoVee.mp4` | Muted, looping hero background video |
| `banner.jpeg` | Homepage printing services banner |
| `who we are1.jpeg` | About Visco Vee section image |
| `Background1.jpg` | Hero workshop image |
| `logoV.jpeg` | VISCO VEE logo and site icon |
| `Banners/` | Service-page banner images |
| `Machine Photos/` | Printing machine images |
| `Marketing Materials photos/` | Marketing and branded materials |
| `Plain apparel/` | Plain apparel images |
| `Print services photos/` | Printing service images |
| `Workwear photos/` | Workwear images |

## External resources

Google Fonts provides the Manrope, Fraunces, and Space Mono typefaces. GSAP and its ScrollTrigger plugin are loaded from jsDelivr for the scroll-triggered animations. No package manager is required.

## Deployment

This is a static site and can be hosted on any static web host. Upload `index.html`, `form.html`, `terms.html`, `Uniforms.html`, `Printing.html`, `Branding.html`, `Marketing Materials.html`, `Branding Equipment.html`, `robots.txt`, `sitemap.xml`, `style.css`, `script.js`, `ViscoVee.mp4`, `banner.jpeg`, `who we are1.jpeg`, the logo and hero images, and all image folders (including `Banners/`) while preserving their names and paths.

Canonical page URLs, social share URLs, and the sitemap currently use `https://thomas-motubatsi.github.io/Visco-Vee-V8-/`. Update these URLs in the HTML files, `robots.txt`, and `sitemap.xml` if the site moves to a different primary domain.
# Visco-Vee-V8-
# Visco-Vee-V8-
