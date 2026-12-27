# Combined KUKU website design

This static release combines the approved Netlify presentation reference with the production SEO release. It retains all 64 existing public .html routes and the root canonical URL, robots.txt and sitemap.xml. The homepage and manufacturing page title/H1 now target India nationwide, while business location remains in copy and organization schema. The original 64 meta descriptions and structured-data types are retained, plus buyer sections and product/category breadcrumb navigation.

## Frontend
- The local theme stylesheet, shared enhancement CSS and vanilla UI script support the sticky navigation, category dropdown, mobile menu, product tabs and carousel with pause and reduced motion support.
- All 52 product routes remain linked from seven category hubs. Homepage category counts include waterless face wash and the two intimate hygiene pages.
- Added optimized WebP assets for product photos, certificates and manufacturing visuals; original images remain available for existing links and social cards. The reference assets are same-brand publicly served visuals. Verify reuse permission before publishing any borrowed creative or design assets.
- The contact form uses the existing WhatsApp draft flow, with labels and clear review-before-sending copy; no pretend CAPTCHA or automatic customer message.
- The legacy product generator is guarded to prevent overwriting the new markup. Maintain pages with the current HTML templates and shared stylesheet/script; run verification after every change.

## Check
Run `python3 scripts/verify-site.py` and `node --check js/kuku-ui.js`. The verification checks 64 local HTTP responses, canonical self URLs, unique page titles/descriptions, one H1 per route, JSON-LD, local links/assets, fragment targets, duplicate IDs and forms. Browser check at desktop viewport and a 390px mobile iframe covered homepage, category dropdown, category, product and enquiry navigation. Real WhatsApp sending and field Core Web Vitals aren’t tested; obtain actual field data after deployment. This is a draft release, not a production deployment.
