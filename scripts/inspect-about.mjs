import fs from 'node:fs';const html=fs.readFileSync('scripts/about-reference.html','utf8');
for(const key of ['Founded by','Anand Padhya','const members','const team','bio:','description:','Whoever','6000','20,000']){let pos=html.indexOf(key);console.log('\nKEY '+key+'\n'+html.slice(Math.max(0,pos-150),pos+3000));}
console.log('\nBACKGROUNDS\n'+[...new Set(html.match(/https?:[^\s"'<>]+\.(?:webp|jpg|png)/gi))].join('\n'));
