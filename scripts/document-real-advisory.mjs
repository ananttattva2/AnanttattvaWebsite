import fs from 'node:fs';const p='README.md';let s=fs.readFileSync(p,'utf8');s=s.replace('Compliance, CSR, ESG and EPR use original React/SVG advisory illustrations; Waste Management retains the generated product cutouts.','Compliance, CSR, ESG and EPR now each use five individually generated photorealistic product images, matching the Waste Management cutout style.');fs.writeFileSync(p,s);
fs.writeFileSync('scripts/verify-advisory-assets.mjs',`import fs from 'node:fs';
const files=['policy','obligations','risk','audit','legal','csr-strategy','community','education','environment','csr-impact','environmental','social','governance','esg-reporting','roadmap','epr-obligations','epr-plastic','epr-electronics','epr-credits','epr-records'];
for(const name of files){for(const folder of ['public','dist']){const path=folder+'/assets/advisory/'+name+'.png';if(!fs.existsSync(path))throw Error('Missing '+path);const bytes=fs.readFileSync(path);if(bytes.length<20000||bytes[25]!==6)throw Error('Expected full-resolution transparent PNG: '+name)}}
console.log('All 20 realistic advisory images exist as transparent PNGs in source and production output.');
`);
