import {getClientArcPosition} from '../src/client-arc.js';
import {createServer} from 'vite';import React from 'react';import {renderToStaticMarkup} from 'react-dom/server';import fs from 'node:fs';import {clientLogos} from '../src/client-logos.js';
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
// Check actual rendered bounds throughout a slide and across the loop boundary.
for(const width of [390,600,768,1200,1900,2560]){
 for(const start of [0,clientLogos.length-1]){
  for(let frame=0;frame<=60;frame++){
   const positions=clientLogos.map((_,index)=>getClientArcPosition(index,start+frame/60,clientLogos.length,width))
    .filter(position=>position.visible).sort((a,b)=>a.x-b.x);
   for(let index=1;index<positions.length;index++){
    const previous=positions[index-1],current=positions[index];
    const gap=current.x-current.size*current.scale/2-(previous.x+previous.size*previous.scale/2);
    if(gap<12)throw Error('Client cards need a clear gap throughout animation: '+width+'px viewport, '+gap.toFixed(2)+'px gap');
   }
  }
 }
}
try{const {Clientele}=await server.ssrLoadModule('/src/components/Clientele.jsx');const html=renderToStaticMarkup(React.createElement(Clientele));if(clientLogos[0].number!==1||clientLogos.at(-1).number!==54)throw Error('Incorrect client sequence');for(let n=1;n<=54;n++)if(!clientLogos.some(logo=>logo.number===n))throw Error('Missing client number '+n);for(const logo of clientLogos){if(!fs.existsSync('public'+logo.src)||!fs.existsSync('dist'+logo.src))throw Error('Missing client image '+logo.src)}if((html.match(/class="client-logo-card/g)||[]).length!==clientLogos.length)throw Error('Incomplete client arc');const centre=getClientArcPosition(0,0,clientLogos.length,1900),left=getClientArcPosition(clientLogos.length-3,0,clientLogos.length,1900),right=getClientArcPosition(3,0,clientLogos.length,1900);if(centre.scale<=left.scale||centre.y>=left.y)throw Error('Centre must be larger and higher');if(Math.abs(left.y-right.y)>.001||Math.abs(left.scale-right.scale)>.001)throw Error('Arc must be symmetrical');const loop=getClientArcPosition(0,clientLogos.length,clientLogos.length,1900);if(Math.abs(loop.x-centre.x)>.001)throw Error('Loop must wrap seamlessly');if(!html.includes('id="clientele"')||!html.includes('Pause animation'))throw Error('Missing clientele navigation or pause control');for(const old of ['Sell where your customers shop','TikTok','sell-where-your-customers-shop'])if(html.includes(old))throw Error('Old social section remains');console.log(clientLogos.length+' local client images verified; full 1–54 sequence, curved positions, centre emphasis, seamless wrap and pause controls verified.')}finally{await server.close()}
