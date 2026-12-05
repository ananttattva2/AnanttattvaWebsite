import fs from 'node:fs';const p='src/service-galleries.js';let s=fs.readFileSync(p,'utf8');s=s.replace("=>({id,title,label,icon,description,detail,href:advisoryServices[service].href,tone})","=>({id,title,label,icon,description,detail,image:'/assets/advisory/'+id+'.png',href:advisoryServices[service].href,tone})");fs.writeFileSync(p,s);
fs.writeFileSync('src/components/AdvisoryVisual.jsx',`import React from 'react';
// All advisory galleries use locally generated, photorealistic transparent images.
export function AdvisoryVisual({item}){
 return <img src={item.image} alt={item.title+' — realistic advisory illustration'} width="600" height="600" decoding="async"/>;
}
`);
const css='src/components/service-hero.css';s=fs.readFileSync(css,'utf8');const marker=s.indexOf('.advisory-product-render{');if(marker<0)throw Error('Old vector styles not found');s=s.slice(0,marker)+`/* Realistic product artwork for the four advisory galleries. */
.advisory-object-row{grid-template-columns:repeat(5,minmax(0,1fr));gap:9px}
.advisory-object-row .waste-object>img{object-fit:contain;object-position:center bottom;width:112%;max-width:none;margin-left:-6%}
@media(max-width:600px){.advisory-object-row{gap:3px}.advisory-object-row .waste-object>img{width:114%;margin-left:-7%}}
`;fs.writeFileSync(css,s);
