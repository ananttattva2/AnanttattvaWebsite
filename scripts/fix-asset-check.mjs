import fs from 'node:fs';
const p='server/verify-build.js';let s=fs.readFileSync(p,'utf8').replace("fs.readdirSync('dist/assets').map(f=>fs.readFileSync('dist/assets/'+f,'utf8'))","fs.readdirSync('dist/assets',{withFileTypes:true}).filter(f=>f.isFile() && /\\.(js|css)$/.test(f.name)).map(f=>fs.readFileSync('dist/assets/'+f.name,'utf8'))");fs.writeFileSync(p,s);
