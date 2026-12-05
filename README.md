# Hostinger Ecommerce reference recreation

React/Vite frontend, Express/Node API and MongoDB/Mongoose. The supplied Hostinger screenshots are the visual target, including original displayed brand, text, prices, sections, illustrations and account screens.

## Run

1. npm install
2. Configure .env using .env.example. The existing local .env contains the user's supplied MongoDB connection and is ignored by Git.
3. npm run dev
4. Open the Local URL printed by Vite (normally http://localhost:5173).

Production: npm run build, then npm start. Express serves dist and /api on port 4000. Use HTTPS, NODE_ENV=production and a persistent JWT_SECRET.

## Implemented

- Hostinger reference UI: red offer ticker, dark hero, sticky header and section navigation, pricing cards, sales channels, product tabs, customer stories, reviews, AI tabs, dashboard accordion, footer, cookie controls and searchable country selector.
- Separate /login and /register screens with reference typography, fields, social buttons and password visibility.
- Local email registration/login/logout and authenticated MongoDB store-project dashboard.
- GSAP reveals and Lenis scrolling, with reduced-motion support.
- Adapted public Vengeance FAQ and Skiper animated-link source. Animmaster public examples informed motion; Pro source was not available. See docs/ui-sources.md.

## Integration boundaries

This is a local recreation, not an integration with Hostinger accounts or infrastructure. External footer/product links open official destinations. Local social OAuth, recovery email, payments, AI actions and public store publishing are not connected; relevant actions explain this. Language selection updates the displayed locale; page translation is not connected.

## Verification

- Production build passes.
- Server JavaScript syntax passes.
- Build asset references and client secret isolation checked.
- Initial npm audit: zero vulnerabilities.
- MongoDB remains unverified: DNS SRV lookup returned ECONNREFUSED in this environment. Check DNS and Atlas network access.
- Browser visual QA could not complete: Chrome control was not approved; the in-app browser returned a session error. Exact pixel comparison is therefore pending.

Latest UI checks: 22 reference images, 10 SVG assets, six section targets, 59 footer labels and screenshot plan prices passed. Frontend and /login returned HTTP 200. API health returned database unavailable.

## Local About Us page

About Us now opens /about-us in this application. /about-us/ and /abou-us are also supported. Home and logo links return to the local homepage. Original story, expertise, SDG copy, six leadership profiles and photos, contact details and footer links were brought across from https://ananttattva.com/about-us/. The new page follows the existing dark/white/purple visual design. Profile details expand in place. Other service pages remain linked to their original destinations.

Verification: npm run build, npm run check:ui and npm run check:about passed. localhost:5173 returned HTTP 200 for all three route variants and a leadership photo. In-app visual review remains unavailable due to a browser session mismatch.

## Advisory homepage hero

The old ecommerce offer and dashboard banner were replaced with an Anant Tattva service hero. It preserves the dark background, purple emphasis, white CTA and rounded presentation of the reference UI. Five accessible tabs cover Waste Management Compliance, Compliance & Risk, CSR, ESG and EPR Credits advisory. Explore services scrolls to the interactive panel, service links preserve the original destinations, and Talk to an expert opens the provided contact page. No new sales or performance statistics are shown. Run npm run check:hero to verify rendering and removal of the old banner. The remainder of the homepage is outside this banner-only revision.

## Waste banner carousel

The advisory panel now follows the white/lavender reference, with generated transparent waste objects and a right-side gallery. Five images and their captions cycle every 3000 ms. Hover/focus pauses rotation; previous/next, direct slide dots and pause/play controls are available. White product hotspots show waste information on hover, focus or tap. Reduced-motion preferences and hidden tabs suspend autoplay. Generated asset prompts are in docs/waste-image-prompts.md.

Each advisory tab now has its own five-slide gallery and tooltip content. Compliance, CSR, ESG and EPR now each use five individually generated photorealistic product images, matching the Waste Management cutout style. Active gallery and item hotspots are purple. Service switching resets the image and tooltip, while the 3-second cycling and pause controls remain available. All five galleries are covered by npm run check:hero.


## Core service cards and scroll width

The former ecommerce pricing section is now a five-card core services section. It uses the original five service photographs from ananttattva.com, the requested service titles and their existing destinations. Styling follows the previous pale background, rounded white cards, purple buttons and highlighted purple centre card. The section dock now links Services to /#core-services.

The advisory gallery shrinks smoothly as its bottom scrolls from the viewport bottom toward the header. GSAP animates its actual width, keeping it centered rather than stretching the artwork. Desktop width decreases to 86% of its natural width, mobile to 96%; reduced-motion users retain the original width. The animation reverses when scrolling up and is cleaned up during local page navigation. Browser visual review is still pending because the existing browser integration is unavailable. Build and rendered-content checks pass; run npm run check:services for the content/asset check.

## Compact service cards and clientele loop

Service cards now show a replacement realistic product image, title and Read More link. Long descriptions, metadata and repeated bullet lists were removed to reduce card height. All five stay in one row, with horizontal scrolling on narrow screens.

The previous sales-channel illustration section was replaced by Clientele. It uses 55 distinct source images covering the full numbered 1–54 sequence; the August and later November number-45 files are distinct logos. Assets are saved under public/assets/clients and source URLs are preserved in src/client-logos.js. Two matching logo groups create a continuous loop, advancing one logo-width every three seconds. Hover/focus or the pause button stops motion; reduced-motion preference exposes a static scrollable strip. Section navigation now links to /#clientele. Run npm run check:clients after building.

## Curved client showcase

The client strip now follows the supplied arched reference: a larger, raised centre logo and progressively smaller, lower cards toward each side. All 55 logos follow the same continuous curved path, advancing one position per three seconds. The position model wraps offscreen for a seamless loop and uses actual contain-fitted logo images to avoid clipping tall brands. Hover/focus and pause controls stop motion; arrow controls remain available with reduced motion. Animation suspends offscreen and in hidden tabs. Geometry checks cover centre emphasis, left/right symmetry and seamless phase wrap.
