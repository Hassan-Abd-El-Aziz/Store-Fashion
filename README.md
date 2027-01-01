# HASSAN — Interactive Fashion Website

**[دليل إضافة المنتجات وتعديل المتجر بالعربي](PRODUCTS-AR.md)**

The current build extends the original brief below. Browse T-shirts, shirts, jackets, trousers and shoes via the homepage or `products.html`. Each category links to a filtered catalog using `?category=` and the category ID from `js/products.js`. Catalog items need only a front image. The four additional products use illustrative generated previews and sample prices.

### Interactive displays

Open the homepage displays for [shirts](index.html#shirts), [jackets](index.html#jackets), [trousers](index.html#trousers) and [shoes](index.html#shoes), or open the corresponding category pages. Each display has independent navigation. Hover or focus to turn an item forward, drag hanging garments to swing them, then click or press Enter to inspect the three views. Swipe or use the angle buttons in the dialog.

The displays use `tees`, `shirts`, `jackets`, `trousers` and `shoes` records from `js/products.js`. Include a matching side view to display each variant. The gallery uses the available angles. For real merchandise, replace the generated previews with square transparent photos from the same angles, keeping the hanger hook centered or shoe sole aligned with the reference images. The original single-view assets are preserved.

WhatsApp checkout supersedes the original demo checkout. Both chat links read the number in `js/whatsapp.js`. Checkout prepares a draft in the selected language, preserves the cart and leaves sending to the customer.
## Implementation brief for Codex

You are a senior creative frontend developer, UI/UX designer, and animation specialist. Implement a complete original luxury fashion e-commerce website for the sample brand HASSAN, featuring an interactive image-based 3D-style hanging clothes rack.

**Execute the project now.** Inspect the existing files in this workspace, build every required file, launch a local preview, test the website, fix issues, and document the result. Do not merely return a plan or code snippets. Preserve supplied assets.

## 1. Technology stack

- HTML5, semantic multi-page architecture.
- CSS3, CSS Grid, Flexbox, custom properties and CSS 3D transforms.
- Vanilla JavaScript (ES6+) organized into reusable modules.
- GSAP for sophisticated animation; include a locally usable fallback for essential functionality if GSAP is unavailable. If using a CDN, pin a known compatible version and document the internet requirement.
- No React, Vue, Tailwind CSS, Bootstrap, bundler, Node.js build step or backend. The final site must run through VS Code Live Server or any static HTTP server. Do not require npm install.

## 2. Art direction

Design an original premium fashion storefront with a cinematic full-viewport hero. Use an elegant identity for HASSAN: ivory, charcoal, muted warm neutrals, restrained accent colors, editorial typography and realistic shadows. Make the layout visually distinctive, without copying any existing commercial template. Construct an elegant horizontal clothes rail, with hanging garments aligned at their hook positions. Add atmospheric layers and subtle drifting clouds or light gradients, pointer parallax and depth, without disrupting readability.

Use a clean navigation bar, clear calls to action and tasteful editorial product photography. Avoid unnecessary decorative text.

## 3. Product image assets

Inspect the supplied images inside `assets/images/products/`. The sample garment is a plain ivory shirt with a small English HASSAN chest mark.

- Preferred separate filenames: `hassan-front.png`, `hassan-side.png`, `hassan-back.png`.
- Alternatively, `hassan-views.png` is a transparent landscape atlas containing three equal-width columns in this order: FRONT, SIDE, BACK. If supplied as an atlas, use the three panels without stretching or clipping the garment; implement a reusable image-frame component with CSS background-position or split the panels losslessly during development and save three PNG files. Keep the original atlas.
- Carefully inspect the alpha channel, crop boundaries and hook alignment, and set each garment's transform-origin at its hook. Keep proportions consistent between angles. Do not distort the product images to fake 3D geometry.
- If assets are absent, clearly report which assets need to be copied into the folder and use a visible, styled temporary product state that can be replaced. Do not fabricate production photos.
- Build a configurable rack supporting 7 garments or more. As only one sample product is supplied, show it in the initial rack and allow the user to expand the collection. If repeating the sample to demonstrate motion, mark it as a demo; do not misrepresent identical pictures as distinct real products.
- Keep all products configurable in `js/products.js`, including ID, name (AR/EN), description, currency, demo price, variants, stock status, size options and front, side and back image paths or atlas metadata. Use EGP and clearly label sample prices as demonstration data.

## 4. Realistic clothing physics

- Sequential entrance: garments gently descend and settle onto the rail on first load.
- Simulate pendulum-style swing using spring/damping physics: angle, angular velocity, restoring force and friction.
- Set pivot/transform-origin at the top hook on each hanger.
- Allow mouse/touch dragging with pointer events, release inertia, damping and gradual recovery. Distinguish dragging from clicking using a movement threshold.
- On hover/focus, smoothly reveal front view, gently swing, lift or scale the garment, and allow neighboring garments to respond subtly.
- Use CSS perspective and GSAP timelines for transitions. Use requestAnimationFrame only while physics is active; avoid competing transforms by nesting elements for swing, yaw and scaling. Respect reduced-motion settings.
- Do not claim the product is a true 3D model; it is a three-view image-based 3D-style interaction.

## 5. Interactive product rotation and quick view

- Default rack presentation: strict side view.
- Hover or keyboard focus: rotate toward front view and crossfade between views at an appropriate angle, avoiding flicker or distortion.
- Click/tap: open a smooth animated product showcase with larger image, front/side/back controls, name, description, EGP demo price, colors, available sizes, quantity, add-to-cart and close.
- Implement accessible modal dialog behavior: focus trap, Escape to close, restore focus, descriptive button labels, keyboard navigation, and responsive layout.
- Touch interactions: swipe to explore garment views; maintain normal page scrolling; do not require mouse hover.

## 6. Pages and sections

Create functional pages:
- `index.html`: navigation, interactive hero, collection highlights, featured products, brand section and footer.
- `products.html`: catalog with search, size/color filters, sorting, product preview and meaningful empty states.
- `about.html`: original editable brand profile.
- `contact.html`: accessible form with validation; since no backend is available, clearly mark it as a demo and do not claim messages were sent.
- `cart.html`: cart contents, product thumbnails, quantities, remove, subtotal and total.

Implement consistent navigation and footer across pages, active links, mobile menu, language switch, cart badge, and back-to-top control on long pages. Keep all commercial facts and contact details configurable; do not invent real addresses, phone numbers or contact information.

## 7. Frontend shopping cart

Implement a functional shopping cart using LocalStorage. Store product IDs and variants (size and color) with quantities. Add, remove and update items; derive prices from the current product configuration, validate quantities, calculate totals, persist after refresh, and synchronize the cart badge across pages. Provide empty-cart feedback and a clear-cart action. Checkout must be explicitly a demo until a real authorized payment/order backend is configured; do not collect payment credentials.

## 8. Arabic and English

Support Arabic and English throughout, including all labels, metadata where practical, product details and cart. Set document lang and dir correctly, provide RTL/LTR layout, use proper logical CSS properties, select suitable open or system fonts, and persist selected language via LocalStorage. Test both orientations.

## 9. Responsive and accessible

Test mobile, tablet, laptop and desktop widths. Avoid horizontal overflow outside the intentionally scrollable rack. Provide swipe and drag interactions, keyboard controls, visibly focused elements, readable contrast, alt text, proper heading structure, accessible forms, and reduced-motion behavior. On small screens, use a horizontally scrollable rack with snap points or buttons. Prioritize functional browsing without animation.

## 10. Performance and SEO

- Use semantic HTML, descriptive titles, meta descriptions, Open Graph metadata and appropriate image alt text.
- Create `robots.txt` and `sitemap.xml`. Use a clearly documented production domain placeholder; do not pretend a domain is already configured.
- Optimize image file sizes and reserve dimensions; use lazy loading for below-fold assets only. Keep the hero visible quickly.
- Use transform/opacity animations and avoid expensive per-frame layout changes. Gracefully handle offline/missing GSAP or images.
- No tracking scripts, secrets or hard-coded credentials. Validate localStorage parsing. Use safe DOM text rendering for data.

## 11. Expected project structure

```
Hassan-Fashion/
├── README.md
├── index.html
├── products.html
├── about.html
├── contact.html
├── cart.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── animations.js
│   ├── products.js
│   ├── cart.js
│   └── translations.js
├── assets/
│   ├── images/
│   │   ├── products/
│   │   └── backgrounds/
│   └── fonts/
├── sitemap.xml
└── robots.txt
```

Add helpers/components as needed. Keep paths relative so static hosting works in subdirectories.

## 12. Testing and delivery

1. Inspect supplied asset filenames, image views and dimensions; wire them into the product configuration.
2. Implement the complete pages and animation using HTML, CSS and JS.
3. Launch via a local static server. Verify each page, menu, links, filters, modal, rotation controls, drag behavior, cart totals and persistence, AR/EN switch, layout and keyboard navigation.
4. Verify at approximately 390, 768, 1280 and 1920 px widths, and with reduced motion enabled.
5. Check console errors, network errors, missing assets, focus management and broken links. Resolve them before reporting completion.
6. Update this README with actual setup, customization paths, test results, remaining limitations and static deployment instructions.
7. Provide a concise completion summary and the local preview instructions. Do not stop at planning.

### Start locally on Windows

Open the extracted project folder in VS Code, open Codex, and tell it to read this README and implement the brief. After implementation, right-click `index.html` and choose **Open with Live Server**. No build command is required.


## Running the implementation

Serve the project root with VS Code Live Server and open `index.html`. Alternatively run `python -m http.server 8765 --bind 127.0.0.1` with Python 3 and visit http://127.0.0.1:8765/. ES modules require HTTP. There is no install or build step. GSAP 3.12.5 is served from `js/gsap.min.js` with its license notice intact. No external scripts or web fonts are required.

### Editing and deployment

- Edit the bilingual product records in `js/products.js`. Use unique stable product and color IDs, EGP prices, nonempty sizes and colors, and transparent square front, side and back images with aligned hooks. Keep at least one product. The first record is featured. Update the editorial copy and photography references in `index.html` when changing the feature.
- The three supplied 724 × 724 RGBA files are separate views of one shirt. The original 2172 × 724 atlas is preserved. The repeated hangers demonstrate the interaction. The perspective effect uses photographs, with no 3D model.
- Edit static English copy and Arabic data attributes in the pages. Shared navigation lives in `js/main.js`, language selection in `js/translations.js`, and shopping labels in `js/shop.js`. Cart and language use browser storage under `hassan.cart.v1` and `hassan.lang`. Clearing site data resets both.
- Publish the HTML, CSS, JS, assets, robots.txt and sitemap.xml together to static hosting with JavaScript MIME types enabled. Replace https://example.com in all Open Graph image URLs, robots.txt and sitemap.xml with the public site base URL, including any subdirectory. Serve robots.txt at the domain root. The personal cart is omitted from the sitemap.
- Contact validation is local. WhatsApp opens an editable request without creating a server-side order or taking payment. Verify pricing, availability and shipping before confirming a request.

### Verification

Tested in Chrome on Windows using a local static server. All five pages were checked at 390, 768, 1280 and 1920 CSS pixels in English and Arabic, including RTL with reduced motion. Checks covered overflow, internal links and anchors, browser errors and image loading. A transient localhost connection failure during a repeated wide-screen run cleared on rerun.

Browser checks passed for the mobile menu, language persistence, hover, drag versus click, keyboard opening, Tab containment, Escape and focus return, all three product views, touch emulation with swipe and rack paging without GSAP, search, filter reset, size and color selection, cart badge, refresh persistence, totals, removal, clear cart, demo checkout and contact validation. An extra test-only product verified both price orders, name sorting, incompatible filters and sold-out behavior. Storage tests covered malformed JSON, invalid variants, merging and quantity limits. No test products were saved to the catalog.

Physical touch devices, Safari, Firefox and a public deployment were not tested.


### Color variants and WhatsApp

The Daily Tee retains its original product ID for existing carts. The rack displays all seven colors. Six are digital previews rendered from the original ivory PNGs by JS and SVG filters in `js/tints.js`. A color can use a six-digit hex swatch and `tint: true`, or its own `images` object with front, side and back paths in `js/products.js`. Use actual variant photos to represent exact shades.

The fixed chat shortcut uses `whatsappNumber` in `js/whatsapp.js` with international digits only. The destination was checked locally by intercepting the navigation without contacting the recipient. All seven variants were added as separate cart lines in Chrome, and mobile Arabic color selection persisted after reload.

### Category and order checks

Chrome checks with the final assets covered English and Arabic category navigation, reloads, selecting colors, the three-view tee and single-view galleries. Tested home and collection widths from 320 through 1920 px. A cart containing two tees and one of each other item generated the expected EGP 8,600 draft in both languages. The test intercepted WhatsApp navigation locally. It verified the URL and decoded draft, without sending messages or checking delivery on a phone. The example in PRODUCTS-AR.md was injected into a temporary browser session and yielded EGP 2,700 for two units.

### Interactive display checks

The new rails and two-level shoe shelf were tested in Chrome at 320, 390, 768, 844, 1280 and 1920 CSS pixels in Arabic and English. Verified front, side and back views using the twelve new transparent product images. Checked keyboard selection, focus restoration, garment dragging, category navigation, and a mobile cart containing all four new items with GSAP disabled. The decoded WhatsApp draft contained the selected colors, sizes, quantities and EGP 6,700 total. No message was sent.
