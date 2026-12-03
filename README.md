# ZhiwaTech Complete Pro
Distinctive responsive Express/EJS/Supabase marketplace with automatic WebP image optimization, dark mode, mobile navigation, compression, caching, Helmet, rate-limited login and administrator-only uploads.

## Setup
1. Use a clean Supabase project and run `sql/setup.sql`.
2. Create an Auth user with Auto Confirm enabled.
3. Run: `insert into public.profiles(id,full_name,role,is_active) select id,email,'admin',true from auth.users where email='YOUR_EMAIL' on conflict(id) do update set role='admin',is_active=true;`
4. Copy `.env.example` to `.env` and add keys.
5. Run `npm install`, `npm run check`, then `npm start`.
6. Login at `/admin/login`.

## Performance
Uploaded JPG/PNG/WebP images are auto-rotated, resized to maximum 1920x1920, converted to WebP quality 82, and served with one-year Supabase cache metadata. Listing images use lazy loading and async decoding. Express uses gzip/Brotli-capable compression, ETags, and seven-day production static caching.

## Theme
The theme button cycles System, Light, Dark. The choice is stored only in localStorage. Dark mode also follows `prefers-color-scheme` when System is selected.

## Render
Build `npm install`; start `npm start`; health `/health`. Add all `.env` variables except PORT, and set NODE_ENV=production.

## SEO and social sharing
Set `SITE_URL` to the final HTTPS domain. The app supplies canonical tags, robots directives, Open Graph, X/Twitter cards, dynamic sitemap.xml, robots.txt, WebSite SearchAction JSON-LD, and Product/Offer JSON-LD for listings. Replace `public/images/social-share.jpg` with a branded 1200x630 image if desired. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools after deployment.
