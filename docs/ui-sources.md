# UI component sources

## Screenshot target
The user supplied 13 Hostinger Ecommerce screenshots and explicitly requested the same names, labels, colors and layout. This revision replaces the previous original Ananttattva visual identity with the supplied Hostinger presentation. Header, offer ticker, hero, pricing names/prices, channel artwork, product cards, customer stories/reviews, AI panel, dashboard accordion, footer, cookie dialog, language selector and login/register views follow those references.

## Vengeance UI
The FAQ/accordion implementation in src/components/FaqAccordion.jsx is adapted from the public registry component: https://raw.githubusercontent.com/Ashutoshx7/VengeanceUI/main/public/r/faq-accordion.json . Tailwind classes were converted to the project stylesheet, and the appearance adjusted to the supplied screenshot. Source: https://www.vengenceui.com/components/faq-accordion .

## Skiper UI
The animated footer links in src/components/AnimatedLink.jsx adapt Link000 from https://skiper-ui.com/r/skiper40.json . Next.js Link was replaced with a normal React anchor and Tailwind styles with equivalent CSS. Author: @gurvinder-singh02 / https://gxuri.me . Skiper UI free-version attribution is present in the component, this document and the footer. Source/license guidance: https://skiper-ui.com/docs/quick-start .

## Animmaster Lib
https://animmasterlib.dev/ was consulted for scroll-reveal, smooth-scroll and slider behavior. Its component source is gated by Pro access; no licensed/private Animmaster component code was obtained or bundled. GSAP and Lenis implement the corresponding motion. Full direct integration requires access to the user's licensed source files.

## Media
Matching public Hostinger Ecommerce illustrations, customer-story photography and DM Sans font files were saved locally under public/assets. Reproduction target: https://www.hostinger.com/in/ecommerce . Original user screenshots take priority when the live site differs. No screenshot is used as a full-page image; layout, controls and forms are React elements.
