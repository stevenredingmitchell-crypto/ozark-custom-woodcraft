# Ozark Custom Woodcraft

Website for **Ozark Custom Woodcraft, LLC** — hand crafted, small batch woodworking from the Missouri Ozarks: cabinetry, custom furniture, specialty pieces and seasonal gifts.

## How the site is put together

A plain static website: no build step, no database.

| File | What it is |
| --- | --- |
| `index.html` | The homepage: every section, product card and the contact form |
| `thanks.html` | The page people see after sending the contact form |
| `css/style.css` | Colors, fonts and layout |
| `js/main.js` | The gallery filter and the mobile menu |
| `images/` | Product and shop photos |
| `favicon.svg` | The logo in the browser tab |
| `netlify.toml` | Netlify hosting settings |

## Hosting

Hosted on **Netlify**, connected to this repository. Every change to `main` goes live automatically in about a minute. The contact form uses Netlify Forms.

## Adding a product

Each gallery item is one `<article class="product">` block in `index.html`. Copy one, change the name, price, description and status, set `data-category` to `cabinetry`, `furniture`, `specialty` or `seasonal`, and point the image at a photo in `images/`.

Placeholders still needing real information are in [square brackets].
