import fs from 'node:fs/promises';
const response=await fetch('https://ananttattva.com/about-us/');const html=await response.text();await fs.writeFile('scripts/about-reference.html',html);
for(const match of html.matchAll(/<img\b[^>]*>/gi)){const tag=match[0];console.log(JSON.stringify({src:tag.match(/\bsrc=["']([^"']+)/i)?.[1],alt:tag.match(/\balt=["']([^"']*)/i)?.[1]}));}
