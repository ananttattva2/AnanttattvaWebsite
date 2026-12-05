import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import { companyStory, sdgApproach, balanceStatement, expertiseCopy, leadership, capabilities } from '../src/about-content.js';
import { navigationLinks } from '../src/navigation.js';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', ssr: { noExternal: ['gsap', 'lenis'] } });
try {
 const { AboutPage } = await server.ssrLoadModule('/src/components/AboutPage.jsx');
 const html = renderToStaticMarkup(React.createElement(AboutPage, { navigate() {}, onAccount() {} }));
 const encode = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
 for (const content of [...companyStory, sdgApproach, balanceStatement, expertiseCopy, ...leadership.flatMap(p => [p.name,p.role,p.specialty,p.bio]), ...capabilities, 'info@ananttattva.com', '+91 8169727341']) {
   if(!html.includes(encode(content))) throw Error('Missing rendered content: '+content.slice(0,60));
 }
 for(const p of leadership)if(!fs.existsSync('public'+p.image)||!fs.existsSync('dist'+p.image))throw Error('Missing portrait '+p.name);
 if(navigationLinks.find(n=>n.label==='About Us')?.href!=='/about-us')throw Error('About Us must remain local');
 if(!html.includes('href="/about-us"')||!html.includes('aria-current="page"'))throw Error('Missing active local navigation');
 console.log('About Us renders all source story paragraphs, 5 expertise areas, 6 full leadership profiles and contacts. Local navigation and packaged portraits verified.');
} finally { await server.close(); }
