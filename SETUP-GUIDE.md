# Pristine Headlight Heroes — Website Setup Guide

Your site is built and ready. Before it goes live, there are 3 things to connect and a few placeholders to swap out. Everything below is written for someone with no coding background — just text editing.

---

## ✅ What's already done

- 4 pages: Home, Services, Gallery, Get a Quote (booking.html)
- Your real logo (pulled from your uploaded file) in dark and light versions
- Your 4 real before/after photos, compressed for fast loading, wired into an interactive drag-to-compare slider
- "Heroes for Your Headlights" worked into the homepage hero
- Mobile-friendly, fast-loading, no frameworks required
- Basic SEO: meta tags, sitemap.xml, robots.txt, Bay Area city mentions, structured data for Google

---

## 🔧 3 things YOU need to connect before launch

### 1. Calendly (for "Book an Appointment")

1. Create a free account at [calendly.com](https://calendly.com) if you don't have one.
2. Set up an event type called something like "Headlight Restoration Appointment."
3. Copy your scheduling link — it looks like `https://calendly.com/your-name/headlight-restoration`.
4. Open **booking.html** in a text editor, find this line (near the bottom):
   ```
   data-url="https://calendly.com/your-business-handle/headlight-restoration?..."
   ```
5. Replace `your-business-handle/headlight-restoration` with your actual Calendly link path.

### 2. Formspree (for the photo upload + quote form)

1. Create a free account at [formspree.io](https://formspree.io).
2. Create a new form — Formspree will give you a unique endpoint like `https://formspree.io/f/abc12345`.
3. Open **booking.html**, find this line:
   ```
   <form id="quote-form" class="quote-form" action="https://formspree.io/f/yourFormID" ...>
   ```
4. Replace `yourFormID` with your real ID (e.g. `abc12345`).
5. **Important:** Formspree's free plan caps file upload size — check their current limits before launch. If your customers' phone photos are large, you may want their paid plan ($10/mo) for reliable uploads, or ask me to add automatic image compression in the browser before upload.

### 3. Real contact info

Search every `.html` file for these placeholders and replace with your real info:

| Placeholder | Replace with |
|---|---|
| `(555) 555-0123` | Your real phone number |
| `hello@pristineheadlightheroes.com` | Your real email |
| `https://www.pristineheadlightheroes.com` | Your real domain (once you pick one) |

Tip: most text editors (or even Notepad/TextEdit) have a "Find and Replace All" feature — use it across each file.

---

## 🌐 Uploading to GoDaddy (static files via cPanel/FTP)

Since this is a static HTML/CSS/JS site (no WordPress, no database), here's how to get it live on GoDaddy hosting:

### Option A: GoDaddy File Manager (easiest, no extra software)
1. Log into your GoDaddy account → **My Products** → find your hosting plan → **Manage**.
2. Open **cPanel** (or GoDaddy's "Hosting Dashboard" if you're on their newer Managed Hosting).
3. Find **File Manager**.
4. Navigate to the `public_html` folder (this is your site's root).
5. Delete or back up any default placeholder files already there.
6. Upload **all files and folders** from the site package (the `.html` files, plus the `css/`, `js/`, and `images/` folders) directly into `public_html`. Keep the folder structure exactly as-is.
7. Visit your domain — your site should now be live.

### Option B: FTP (if you prefer an FTP client like FileZilla)
1. In GoDaddy's cPanel, find your **FTP credentials** (host, username, password) under "FTP Accounts."
2. Open FileZilla (free) → enter those credentials → connect.
3. On the right side (your server), navigate to `public_html`.
4. On the left side (your computer), navigate to the site folder I've given you.
5. Drag all files and folders across, keeping the same structure.

### A note on file structure
Your upload must preserve this exact layout inside `public_html`:
```
public_html/
├── index.html
├── services.html
├── gallery.html
├── booking.html
├── robots.txt
├── sitemap.xml
├── css/
│   ├── style.css
│   ├── home.css
│   ├── services.css
│   ├── gallery.css
│   └── booking.css
├── js/
│   ├── main.js
│   ├── ba-slider.js
│   └── booking.js
└── images/
    └── (logo, favicon, and gallery photos)
```
If the folders end up in the wrong place, images/styles won't load.

---

## ✏️ Making text or photo edits later

- **Text:** Open any `.html` file in a plain text editor, find the sentence you want to change, edit it, save, and re-upload that one file via File Manager/FTP.
- **Photos:** Add new images to the `images/` folder, then update the `src="images/your-new-photo.jpg"` reference in the relevant `.html` file.
- You do **not** need to touch the CSS or JS files for routine text/photo updates.

---

## 📈 SEO notes

- Update `sitemap.xml` and the `<link rel="canonical">` tags once you have your real domain.
- Bay Area city names are already worked into page copy, meta descriptions, and the FAQ/structured data for Google.
- Once live, submit your site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml` there for faster indexing.

---

## Questions?

If anything in this setup trips you up, just paste the specific error or describe what's not working, and I (or another Claude session) can walk through the fix.
