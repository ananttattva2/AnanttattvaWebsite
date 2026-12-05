import fs from 'node:fs';const p='src/components/Clientele.jsx';let s=fs.readFileSync(p,'utf8').replace("loading={index<8?'eager':'lazy'}",'loading="eager"');fs.writeFileSync(p,s);
