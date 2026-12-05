const job=(title,location,department,slug)=>({title,location,department,slug,type:'Full time',href:'https://ananttattva.com/career/'+slug+'/'});
export const careerRoles=[
 job('MRF & Waste Supply Chain Coordinator','Mumbai','Operations','mrf-waste-supply-chain-coordinator'),
 job('Business Development Executive – C&D Waste & Sustainability','Mumbai','Business development','business-development-executive-cd-waste-sustainability'),
 job('Operations Executive – C&D Waste','Mumbai','Operations','operations-executive-cd-waste-construction-demolition'),
 job('Policy Advocacy Advisor','Ahmedabad','Advisory','policy-advocacy-advisor'),
 job('Compliance & Risk Management Analyst','Mumbai','Advisory','compliance-risk-management-analyst'),
 job('Environmental Data Operator & Analyst','Mumbai','Operations','environmental-data-operator-analyst'),
 job('EPR Operations Specialist','Mumbai','Operations','epr-operations-specialist-with-3-years-experience'),
 job('IT Manager','Mumbai','Technology','it-manager-2'),
 job('Business Development Executive – Sustainable Polymer Solutions','Mumbai','Business development','business-development-executive-sustainable-polymer-solutions'),
 job('Business Development Manager – EPR & Sustainability','Mumbai','Business development','business-development-manager-epr-sustainability'),
 job('Sales Executive – EPR Compliance & Risk Management','Ahmedabad','Business development','sales-executive-epr-compliance-risk-management'),
 job('Procurement, Contracts & Accounts Executive','Mumbai','Corporate','procurement-contracts-accounts-executive'),
 job('Professional Digital Marketing Manager','Mumbai','Corporate','professional-digital-marketing-manager'),
 job('Operations Executive – EPR Battery Waste','Mumbai','Operations','operations-executive-epr-battery-waste'),
 job('Operations Executive – EPR Plastic Waste','Mumbai','Operations','operations-executive-epr-plastic-waste'),
 job('CTE / CTO Regulatory Specialist','Mumbai | Ahmedabad','Advisory','cte-cto-regulatory-specialist'),
 job('Business Development Support Executive','Mumbai','Business development','business-development-support-executive'),
 job('Sustainability Auditor','Mumbai','Advisory','sustainability-auditor'),
 job('Business Development Executive','Mumbai','Business development','business-development-executive')
];
export const filterRoles=(query='',department='All teams',location='All locations',source=careerRoles)=>source.filter(role=>[role.title,role.department,role.location].join(' ').toLowerCase().includes(query.trim().toLowerCase())&&(department==='All teams'||role.department===department)&&(location==='All locations'||role.location.includes(location)));
const pdfRoot='https://ananttattva.com/wp-content/uploads/2025/08/';
export const newsArticles=[
 {id:'packaging-information',title:'Plastic packaging information: CPCB notice',authority:'CPCB',date:'2025-04-28',displayDate:'28 Apr 2025',description:'Archived reference on information printed on plastic packaging.',image:'/assets/menu/rigid-packaging.png',href:pdfRoot+'cpcb-issues-notice-regarding-printing-of-information-on-plastic-packaging-as-per-plastic-waste-management-rules-2016-as-amended.pdf'},
 {id:'epr-registration',title:'EPR portal registration: manufacturers, importers and small producers',authority:'CPCB',date:'2025-04-28',displayDate:'28 Apr 2025',description:'A published registration notice for stakeholders in plastic packaging and raw materials.',image:'/assets/menu/packaging-categories.png',href:pdfRoot+'cpcb-issues-notice-regarding-registration-of-manufacturers-and-importers-of-raw-materials-micro-and-small-producers-and-sellers-on-centralized-epr-portal-for-plastic-packaging.pdf'},
 {id:'assam-registration',title:'Assam PCB: plastic EPR registration notice',authority:'Assam PCB',date:'2025-03-21',displayDate:'21 Mar 2025',description:'An archived public notice relating to registration under the plastic EPR framework.',image:'/assets/menu/epr-categories.png',href:pdfRoot+'assam-pollution-control-board-issued-a-public-notice-mandating-epr-registration-under-the-plastic-waste-management-rules-2022.pdf'}
];
const event=(title,date,displayDate,category,slug,image)=>({title,date,displayDate,category,href:'https://ananttattva.com/'+slug+'/',image});
export const companyEvents=[
 event('ETP: Electronic Trading Platform','2026-07-02','2–5 Jul 2026','Conference','etp-electronic-trading-platform-the-new-stock-market-of-india','/assets/advisory/governance.png'),
 event('World Environment Day · GREENS Expo & Summit','2026-06-05','5 Jun 2026','Industry event','reflections-from-world-environment-day-2026-greens-expo-summit-2026','/assets/services/esg.jpg'),
 event('6th Plastic Recycling Conference Asia','2026-04-29','29 Apr 2026','Conference','plastic-recycling-conference-asia-2026','/assets/menu/rigid-packaging.png'),
 event('Indian Packaging Summit','2026-03-17','17 Mar 2026','Conference','indian-packaging-summit-2026','/assets/menu/packaging-categories.png'),
 event('ICC–ICT: Safety & Environment for MSMEs','2026-02-10','10–11 Feb 2026','Learning','icc-ict-certificate-course-on-safety-and-environment-for-msmes-in-the-chemical-sector-held-on-10-11-february-2026-in-vadodara-gujarat','/assets/advisory/education.png'),
 event('Pen & Stationery Association · 58th Foundation Day','2025-06-26','26 Jun 2025','Industry event','58th-foundation-day-celebration-of-the-pen-stationery-association-of-india','/assets/services/compliance.jpg'),
 event('RESPack International Conference','2025-06-03','3 Jun 2025','Conference','ananttattva-private-limited-as-a-speaker-at-the-respack-international-conference','/assets/services/csr.jpg'),
 event('GPCB consultation on the Common EPR Portal','2025-01-28','28 Jan 2025','Industry event','gpcb-stakeholders-consultation-on-common-epr-portal','/assets/advisory/obligations.png')
];
export function filterUpdates(items,query='',category='All',year='All years'){return items.filter(item=>[item.title,item.description||'',item.authority||'',item.category||''].join(' ').toLowerCase().includes(query.trim().toLowerCase())&&(category==='All'||item.category===category||item.authority===category)&&(year==='All years'||item.date.startsWith(year))).sort((a,b)=>b.date.localeCompare(a.date))}
