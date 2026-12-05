import fs from 'node:fs';const p='src/components/service-hero.css';let s=fs.readFileSync(p,'utf8').replaceAll('.service-hero h1','.hero.service-hero h1');fs.writeFileSync(p,s);
