# About Us content provenance

Source: https://ananttattva.com/about-us/
Retrieved: 2026-11-16

The user requested the full content of their existing About Us page in the local website. src/about-content.js retains its story, expertise, SDG statement, capability labels and leadership descriptions. The 97% satisfaction and 6000 employee statements are reproduced from that source, not independently asserted or recalculated. Leadership biographies and LinkedIn destinations were recovered from the public page’s teamData. Six portraits and two original editorial photos are stored locally in public/assets/about/.

The redesigned page is src/components/AboutPage.jsx. Home and About Us use local SPA navigation; /about-us, /about-us/ and /abou-us render the page. Other service destinations are preserved. Source navigation and contact information are retained in the About Us footer.

Checks: build, shared UI checks, rendered-content verification and local HTTP route/asset verification passed. Visual comparison could not run because the available browser session rejected the preview tab.
