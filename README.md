# Deep Enterprise — React Construction Website

Premium responsive React + Vite website for a construction and civil engineering business.

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP and open the folder in VS Code.
3. Open terminal in the project folder:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
Upload the generated `dist` folder to your hosting provider, or connect this project to Vercel/Netlify.

## Before publishing — important edits
Search in `src/main.jsx` and replace:
- `+91 XXXXX XXXXX` with the real business phone number.
- `info@deepenterprise.in` with the real email address.
- `India` with the full business address / service area.
- `https://wa.me/?text=` with `https://wa.me/91YOURNUMBER?text=` (include country code, digits only) so enquiries open the business WhatsApp directly.
- Replace illustrative Unsplash photos with actual company/project photographs and update their alt text.
- Confirm that all listed services match the actual work offered.

## SEO included
- Page title and meta description in `index.html`
- `public/robots.txt`
- `public/sitemap.xml`
- Semantic section headings, image alt text, responsive layout and lazy-loaded project images.

## Domain setup
The sitemap and robots file currently use `https://www.deepenterprise.in/` as a sample domain. Change this to the exact live website domain in both files before deployment. Also add the verified domain in Google Search Console and submit `/sitemap.xml`.

## Note
No false claims about years of experience, project count, certifications or client names are included. Add only verified business information.
