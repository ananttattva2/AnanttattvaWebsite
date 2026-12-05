import fs from 'node:fs';const p='src/components/ServiceHero.jsx';let s=fs.readFileSync(p,'utf8').replace('setSlide(index);setHovered(hovered===index?null:index)','setSlide(index);setHovered(index)').replace("onClick={()=>setHovered(hovered==='carousel'?null:'carousel')}","onClick={()=>setHovered('carousel')}");fs.writeFileSync(p,s);
fs.mkdirSync('docs',{recursive:true});fs.writeFileSync('docs/waste-image-prompts.md',`# Waste product image assets

Generated using the built-in Imagegen tool. Transparent PNGs were copied to public/assets/waste/ and integrated in the advisory banner. Original generated files remain in the Codex generated_images directory.

Shared prompt: Create a premium photorealistic 3D product cutout for a waste management advisory website. Single centered composition, object fills 75 percent of square image with generous clear padding, entire object visible. Front three-quarter camera at product height, soft studio illumination from upper left, realistic materials, subtle contact shadow. Transparent background. Match polished ecommerce product render quality. No text, no logos, no white dots, no infographic, no surrounding objects. Image will appear on a white and pale lavender website.

Distinct subject prompts:
- plastic.png: one clear used PET plastic water bottle with blue cap, upright, subtly crumpled but clean, no label.
- ewaste.png: one upright black smartphone with a visibly cracked screen, three-quarter view, no brand or interface.
- battery.png: a compact cluster of lithium ion batteries: one black rectangular battery pack and three bright blue cylindrical cells, no legible text or brand.
- tyres.png: three used black rubber vehicle tyres, two stacked flat and one leaning upright against them, detailed tread.
- drum.png: one upright cobalt blue steel industrial drum with lid, slightly weathered edges, no label, no hazard markings.

All five images were visually inspected before delivery. Timer, tooltip dots, text, controls and background curves are React/CSS elements rather than baked into the images.
`);
fs.appendFileSync('README.md','\n## Waste banner carousel\n\nThe advisory panel now follows the white/lavender reference, with generated transparent waste objects and a right-side gallery. Five images and their captions cycle every 3000 ms. Hover/focus pauses rotation; previous/next, direct slide dots and pause/play controls are available. White product hotspots show waste information on hover, focus or tap. Reduced-motion preferences and hidden tabs suspend autoplay. Generated asset prompts are in docs/waste-image-prompts.md.\n');
