# SEO Setup & Next Steps

This document explains what was implemented and what you need to do for maximum impact.

---

## ✅ Implemented

### 1. **Meta Tags & Indexing** (`index.html`)
- SEO title with keywords: "Interior Design, Painting & Renovation in Pune"
- Meta description for search snippets
- Keywords meta
- Open Graph tags (better sharing on Facebook, WhatsApp, LinkedIn)
- Canonical URL
- `robots: index, follow` so search engines can index

### 2. **robots.txt** (`public/robots.txt`)
- Allows all crawlers
- Points to sitemap for faster discovery

### 3. **sitemap.xml** (`public/sitemap.xml`)
- Lists your Home and Gallery pages
- Submit to [Google Search Console](https://search.google.com/search-console) after deploy

### 4. **JSON-LD Structured Data** (Google Rich Results)
- **Organization** – Business identity
- **LocalBusiness** – Local SEO (Pune, address, phone, hours)
- **Service** – Your 8 service types
- **FAQPage** – Can show FAQ rich snippets in Google
- **WebSite** – Site-level schema

### 5. **Lead Generation**
- "Get a Free Quote" → scrolls to Contact form
- "View Our Portfolio" → goes to Gallery

---

## 🔧 Action Required

### Update Your Domain
In **3 places**, replace `https://vastudecor.com` with your real live URL:

1. **`index.html`** – `canonical` and `og:url`
2. **`public/robots.txt`** – `Sitemap:` line
3. **`public/sitemap.xml`** – all `<loc>` URLs
4. **`src/config.ts`** – `SITE_URL` constant (used by JSON-LD)

### Submit to Google
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (your domain)
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: `https://YOUR-DOMAIN.com/sitemap.xml`

### Optional: Improve Lead Quality
- Add WhatsApp quick-action button (common for Indian leads)
- Consider a phone click-to-call button in header
- Add Google Analytics 4 + Conversion tracking for the contact form

---

## Domain Examples
- If your site is `https://vastu-decor.vercel.app` → use that
- If you have `https://vastudecor.com` → use that
- Update all 4 locations consistently.
