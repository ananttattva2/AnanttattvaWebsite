import fs from 'node:fs';
const html=fs.readFileSync('dist/index.html','utf8');
for(const asset of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)){
 if(!fs.existsSync('dist'+asset[1]))throw Error('Missing build asset');
}
const output=fs.readdirSync('dist/assets',{withFileTypes:true}).filter(f=>f.isFile() && /\.(js|css)$/.test(f.name)).map(f=>fs.readFileSync('dist/assets/'+f.name,'utf8')).join('');
if(output.includes('mongodb+srv')||output.includes('3KM5kj'))throw Error('Secret leaked');
console.log('Build assets verified; no database credentials in client bundle.');
