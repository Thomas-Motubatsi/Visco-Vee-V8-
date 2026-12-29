# VISCO VEE Website

A responsive static website for VISCO VEE, showcasing branding, printing, embroidery, workwear, signage, apparel, and printing equipment.

## Features

- Responsive navigation and hero section with WhatsApp and a dedicated quote form.
- Product category cards that open the related image gallery.
- Horizontal, keyboard- and touch-scrollable image galleries with arrow controls.
- Four-step "How It Works" section with staggered GSAP scroll animations.
- Mobile-friendly layouts and reduced-motion support.

## Run locally

There is no build step or npm installation. From the project root, either open `index.html` in a browser or start a local server:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. Stop the server with `Ctrl+C`.

The quote form submits to Formspree and works on static hosting. Configure the Formspree endpoint to deliver submissions to `sales@viscovee.online` and complete any email verification required by Formspree.

The website uses relative paths for its images. Keep the image folders and filenames unchanged, or update the references in `index.html` and `script.js`.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html` | Page content, navigation, categories, process steps, and gallery dialog |
| `style.css` | Visual design, responsive layouts, and CSS animations |
| `script.js` | Navigation behavior, category gallery controls, and scroll animations |
| `Background1.jpg` | Hero workshop image |
| `logoV.jpeg` | VISCO VEE logo and site icon |
| `Machine Photos/` | Printing machine images |
| `Marketing Materials photos/` | Marketing and branded materials |
| `Plain apparel/` | Plain apparel images |
| `Print services photos/` | Printing service images |
| `Workwear photos/` | Workwear images |

## External resources

Google Fonts provides the Manrope, Fraunces, and Space Mono typefaces. GSAP and its ScrollTrigger plugin are loaded from jsDelivr for the scroll-triggered animations. No package manager is required.

## Deployment

This is a static site and can be hosted on any static web host. Upload `index.html`, `style.css`, `script.js`, the logo and hero images, and all image folders while preserving their names and paths.
# Visco-Vee-V8-
# Visco-Vee-V8-
