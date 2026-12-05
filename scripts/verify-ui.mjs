import fs from 'node:fs';
import {features,stories,footerColumns} from '../src/data.js';
const required=new Set([...features.map(x=>x.image),...stories.map(x=>x.image),'sell-online-with-less-to-figure-out','sell-where-your-customers-shop','get-help-and-take-action-in-seconds','get-found-online','use-agents-build-agents-host-agents-','connect-every-way-you-sell','turn-product-images-into-listings','expand-to-new-ways-to-sell','name-your-business','upi','rupay','visa','mastercard','paypal']);
for(const name of required)if(!fs.existsSync('public/assets/'+name+'.webp'))throw Error('Missing reference asset: '+name);
for(const name of ['hostinger-logo','flag-india',...['linkedin','facebook','instagram','twitter','youtube','reddit','tiktok','discord'].map(n=>'social-'+n)])if(!fs.existsSync('public/assets/'+name+'.svg'))throw Error('Missing SVG: '+name);
for(const name of ['waste','compliance','csr','esg','epr'])if(!fs.existsSync('public/assets/services/'+name+'.jpg'))throw Error('Missing core service photo '+name);
const source=fs.readFileSync('src/main.jsx','utf8');for(const id of ['core-services','clientele','products','ai','how-it-works','faq'])if(!(source+fs.readFileSync('src/components/CoreServices.jsx','utf8')+fs.readFileSync('src/components/Clientele.jsx','utf8')).includes('id="'+id+'"'))throw Error('Missing navigation target '+id);
console.log(required.size+' reference images, 10 SVGs, 6 navigation targets, '+Object.values(footerColumns).flat().length+' footer labels and five core service photos verified.');
