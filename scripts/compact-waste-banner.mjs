import fs from 'node:fs';const p='src/components/ServiceHero.jsx';let s=fs.readFileSync(p,'utf8');s=s.replace('<p className="waste-banner-description">{service.description}</p>','');fs.writeFileSync(p,s);
fs.appendFileSync('src/components/service-hero.css',`\n/* Compact waste showcase after removing the advisory paragraph. */
.waste-banner-body{min-height:475px;padding-top:27px;padding-bottom:25px}
.waste-heading-line{margin-bottom:8px}
.waste-object-row{padding-top:28px}
.waste-carousel-stage{height:200px}
.waste-carousel-caption{min-height:125px}
@media(min-width:1700px){.waste-banner-body{min-height:525px;padding-top:32px;padding-bottom:30px}.waste-carousel-stage{height:225px}}
@media(max-width:1000px){.waste-banner-body{min-height:455px}.waste-carousel-stage{height:185px}}
@media(max-width:800px){.waste-banner-body{min-height:0;gap:24px}.waste-carousel-stage{height:205px}.waste-carousel-caption{min-height:0}}
@media(max-width:600px){.waste-banner-body{padding-top:21px;padding-bottom:21px;gap:20px}.waste-object-row{padding-top:20px;margin-top:0}.waste-carousel-stage{height:205px}.waste-carousel-caption{min-height:125px}}
`);
