import fs from 'node:fs';
const files=['policy','obligations','risk','audit','legal','csr-strategy','community','education','environment','csr-impact','environmental','social','governance','esg-reporting','roadmap','epr-obligations','epr-plastic','epr-electronics','epr-credits','epr-records'];
for(const name of files){for(const folder of ['public','dist']){const path=folder+'/assets/advisory/'+name+'.png';if(!fs.existsSync(path))throw Error('Missing '+path);const bytes=fs.readFileSync(path);if(bytes.length<20000||bytes[25]!==6)throw Error('Expected full-resolution transparent PNG: '+name)}}
console.log('All 20 realistic advisory images exist as transparent PNGs in source and production output.');
