# Pristine Headlight Heroes Website

Static marketing website for Pristine Headlight Heroes, a headlight restoration service.

## Pages

- `index.html` - Home page
- `services.html` - Service details and pricing
- `gallery.html` - Before/after gallery
- `booking.html` - Quote and appointment page

## Project Structure

```text
.
├── css/
├── images/
├── js/
├── index.html
├── services.html
├── gallery.html
├── booking.html
├── robots.txt
├── sitemap.xml
└── SETUP-GUIDE.md
```

## Run Locally

This is a static HTML/CSS/JS site, so no install step is required.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:8000/
```

## Before Launch

Update the placeholders described in `SETUP-GUIDE.md`, especially:

- Calendly booking link
- Formspree form endpoint
- Phone number, email address, and live domain

## Deployment

Upload the HTML files plus the `css/`, `js/`, and `images/` folders to any static hosting provider such as GoDaddy hosting, Netlify, GitHub Pages, or Cloudflare Pages.
