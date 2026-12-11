# Shams al Jabel Security Solutions

Static website for security and electronics installation in Ras Al Khaimah (شمس الجبل).

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `gallery.html`
- `how-it-works.html`
- `index.html`
- `services/automatic-gates.html`
- `services/cctv-cameras.html`
- `services/intercoms.html`
- `services/networking-cabling.html`
- `services/satellite-dish.html`
- `services.html`
- `where.html`

Vercel serves `404.html` at missing URLs.

## Deployment

Import the repository into Vercel. Select the Other framework preset, use the repository root and set the output directory to `.`. Leave the install and build commands empty. The site origin is https://shams-al-jabel.vercel.app/.

To update the origin in all HTML files, the sitemap, robots.txt and this README, run the command below and redeploy. Running it again with the same origin leaves the files unchanged.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading

Responsive WebP images declare `srcset`, `sizes`, width and height. Each photo hero and its matching preload use high fetch priority. Below-hero images load lazily and decode asynchronously. Pages preload the self-hosted WOFF2 fonts used above the fold and use `font-display: swap`. Each page loads one shared stylesheet and defers its script.

## Publication details

The WhatsApp number **052 629 9786** awaits owner confirmation. The Google rating could not be read live, so the closing section shows “Read our reviews on Google” without a star rating. Pictures labelled “Style inspiration” illustrate installation ideas and do not depict the client’s work. No camera or device brand is named.
