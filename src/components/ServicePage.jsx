import React,{useEffect,useRef} from 'react';
import Lenis from 'lenis';
import {ArrowUpRight,ArrowDown,ArrowRight,ChevronDown,Settings,TrendingUp,Users,Check,Phone,ShieldCheck,Leaf,ClipboardCheck,Route,Activity,FileCheck2,HardHat,Recycle,Cpu,Droplets,Battery,Globe2,Landmark,Layers} from 'lucide-react';
import {SiteHeader} from './SiteHeader';
import {SiteFooter} from './SiteFooter';
import {FaqAccordion} from './FaqAccordion';
import {servicePages} from '../service-page-content';
import {wastePages} from '../waste-page-content';
import {wasteServices} from '../navigation';
import {ComplianceTopics} from './ComplianceTopics';
import {AdvisoryProcess} from './advisory/AdvisoryProcess';
import './service-page.css';
const process=[{icon:ClipboardCheck,title:'Understand your starting point',text:'Review your activities, priorities, and available records.'},{icon:Route,title:'Shape the right roadmap',text:'Agree a practical scope, responsibilities, and next steps.'},{icon:Activity,title:'Put your plan into action',text:'Work together on the processes and information you need.'},{icon:FileCheck2,title:'Review and move forward',text:'Track progress, address gaps, and refine the approach.'}];
const streamIcons=[HardHat,Recycle,Cpu,Droplets,Battery,Globe2];
const wasteDeliverableDetails = [
 'Review the waste your business generates, how it is handled, and which obligations apply.',
 'Agree on the next steps, who will take them, and in what order.',
 'Identify the records, supporting evidence, and reporting information you need to maintain.',
 'Review progress, address gaps, and adjust the plan as priorities change.',
];
function RecyclingOrbit() {
 return (
  <svg className="sp-recycling-orbit" viewBox="0 0 320 320" aria-hidden="true" focusable="false">
   <defs>
    <linearGradient id="sp-recycling-gradient" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
     <stop stopColor="#dff8ae" stopOpacity=".32" />
     <stop offset="1" stopColor="#6ecb29" />
    </linearGradient>
    <path id="sp-recycling-arrow" d="M40.37 104.21A132 132 0 0 1 194.16 32.50L197.79 18.97L231.01 65.76L183.55 72.10L186.92 59.54A104 104 0 0 0 65.74 116.05Z" />
   </defs>
   <circle cx="160" cy="160" r="137" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="2" />
   <g fill="url(#sp-recycling-gradient)">
    <use href="#sp-recycling-arrow" />
    <use href="#sp-recycling-arrow" transform="rotate(120 160 160)" />
    <use href="#sp-recycling-arrow" transform="rotate(240 160 160)" />
   </g>
  </svg>
 );
}
export function ServicePage({service,navigate,user,onAccount}){
 const root=useRef(null);
 const isCompliance=service.slug==='compliance-risk-management-advisory';
 const isCsr=service.slug==='csr-advisory';
 const isWasteAdvisory=service.slug==='waste-management-compliance-advisory';
 const isEsg=service.slug==='esg-advisory';
 const isEpr=service.slug==='epr-credits-advisory';
 const hasSmoothScroll=isCompliance || isCsr || isWasteAdvisory || isEsg || isEpr;
 useEffect(() => {
  if (!hasSmoothScroll) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let lenis, frame;
  const configure = () => {
   cancelAnimationFrame(frame);
   lenis?.destroy();
   lenis = undefined;
   if (motion.matches) return;
   lenis = new Lenis({duration: 1.1, anchors: true, prevent: node => !!node.closest('[data-lenis-prevent]')});
   const tick = time => {
    lenis.raf(time);
    frame = requestAnimationFrame(tick);
   };
   frame = requestAnimationFrame(tick);
  };
  configure();
  motion.addEventListener('change', configure);
  return () => {
   motion.removeEventListener('change', configure);
   cancelAnimationFrame(frame);
   lenis?.destroy();
  };
 }, [hasSmoothScroll]);
 const pageNavigation=service.kind==='waste'?[servicePages[0],...wastePages]:servicePages;
 const relatedPages=(service.kind==='waste'?[servicePages[0],...wastePages]:servicePages).filter(item=>item.slug!==service.slug);
 const localClick=event=>{if(navigate&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();navigate(event.currentTarget.getAttribute('href'))}};
 useEffect(()=>{const previous=document.title;document.title=service.name+' | Ananttattva';return()=>{document.title=previous}},[service.slug]);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cards=root.current.querySelectorAll('[data-service-reveal]');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('sp-visible');observer.unobserve(entry.target)}}),{threshold:.08});cards.forEach(card=>{card.classList.add('sp-will-reveal');observer.observe(card)});return()=>observer.disconnect()},[service.slug]);
 return <div className={'service-page sp-tone-'+service.tone+(service.kind==='waste'?' sp-waste-page':'')+(isWasteAdvisory?' sp-waste-advisory':'')+(isCompliance || isCsr || isEsg || isEpr?' sp-compliance-reference':'')+(isCsr || isEsg || isEpr?' sp-csr-reference':'')+(isEsg?' sp-esg-reference':'')+(isEpr?' sp-epr-reference':'')} ref={root}><SiteHeader light user={user} onAccount={onAccount} onNavigate={navigate} currentPath={'/'+service.slug}/><main>
 {isCsr || isEsg || isEpr ? (
  <section className="sp-hero sp-csr-hero" aria-labelledby="sp-title">
   <div className="sp-csr-copy">
    <nav className="sp-breadcrumb" aria-label="Breadcrumb"><a href="/" onClick={localClick}>Home</a><span>/</span><span>Advisory Services</span></nav>
    <div className="sp-csr-label"><Leaf size={24} aria-hidden="true"/>{service.name}</div>
    <h1 id="sp-title">{service.lead}<br/><span>{service.accent}</span></h1>
    <p>{service.intro}</p>
    <ul className="sp-csr-benefits">
     {isEpr ? <><li><ShieldCheck size={30} aria-hidden="true"/><span>Verified<br/>Credits</span></li><li><Layers size={30} aria-hidden="true"/><span>Compliant<br/>Documentation</span></li><li><TrendingUp size={30} aria-hidden="true"/><span>End-to-End<br/>Reporting</span></li></> : isEsg ? <><li><Leaf size={30} aria-hidden="true"/><span>Environmental<br/>Excellence</span></li><li><Users size={30} aria-hidden="true"/><span>Social<br/>Impact</span></li><li><Landmark size={30} aria-hidden="true"/><span>Governance<br/>&amp; Compliance</span></li></> : <><li><Users size={30} aria-hidden="true"/><span>Community<br/>Engagement</span></li>
     <li><Leaf size={30} aria-hidden="true"/><span>Sustainability<br/>Alignment</span></li>
     <li><TrendingUp size={30} aria-hidden="true"/><span>Impact<br/>Planning</span></li></>}
    </ul>
    <div className="sp-hero-actions"><a className="sp-button" href="#quick-enquiry">Discuss your requirements <ArrowRight size={19}/></a><a className="sp-secondary" href="#service-scope">Explore the service <ArrowRight size={19}/></a></div>
    <div className="sp-hero-note"><ShieldCheck size={20} aria-hidden="true"/>Practical guidance. Business-specific planning.</div>
   </div>
   <div className="sp-csr-partner"><Leaf size={30} aria-hidden="true"/><div><small>YOUR PARTNER IN PROGRESS</small><b>{service.caption}</b></div></div>
  </section>
 ) : isCompliance ? ( <section className="sp-hero sp-compliance-hero" aria-labelledby="sp-title">
  <div className="sp-compliance-copy">
   <div className="sp-compliance-label"><Leaf size={23} aria-hidden="true"/>{service.name}</div>
   <h1 id="sp-title">Greater Clarity.<br/><span>Stronger Compliance.</span></h1>
   <p>{service.intro}</p>
   <div className="sp-hero-actions">
    <a className="sp-button" href="#quick-enquiry">Discuss Your Requirements <ArrowUpRight size={20}/></a>
    <a className="sp-compliance-explore" href="#service-scope">Explore the Service <ArrowUpRight size={20}/></a>
   </div>
   <ul className="sp-compliance-benefits">
    <li><ShieldCheck size={30}/><span>Regulatory<br/>Readiness</span></li>
    <li><Settings size={30}/><span>Risk<br/>Mitigation</span></li>
    <li><TrendingUp size={30}/><span>Structured<br/>Business Advisory</span></li>
   </ul>
  </div>
 </section>) : ( <section className="sp-hero" aria-labelledby="sp-title"><div className="sp-hero-inner"><div className="sp-hero-copy"><nav className="sp-breadcrumb" aria-label="Breadcrumb"><a href="/" onClick={localClick}>Home</a><span>/</span><span>{service.kind==='waste'?'Waste management':'Advisory services'}</span></nav><span className="sp-eyebrow">{service.name}</span><h1 id="sp-title">{service.lead}<br/><span>{service.accent}</span></h1><p>{service.intro}</p><div className="sp-hero-actions"><a className="sp-button" href="#quick-enquiry">Discuss your requirements <ArrowUpRight size={18}/></a><a className="sp-secondary" href="#service-scope">Explore the service <ArrowDown size={16}/></a></div><div className="sp-hero-note"><ShieldCheck size={15}/> Practical guidance. Business-specific planning.</div></div><div className="sp-hero-art">{isWasteAdvisory ? <RecyclingOrbit/> : <><span className="sp-art-orbit sp-orbit-one"/><span className="sp-art-orbit sp-orbit-two"/></>}<div className="sp-art-chip"><span/><span>Ananttattva advisory</span></div><img src={service.artSrc||'/assets/advisory/'+service.art+'.png'} alt={service.name+' — '+service.caption} width="600" height="600" fetchPriority="high" decoding="async"/><div className="sp-art-caption"><span><Leaf size={20}/></span><div><small>YOUR PARTNER IN PROGRESS</small><b>{service.caption}</b></div><ArrowUpRight size={19}/></div></div></div></section>)}
 <nav className="sp-service-switcher" aria-label="Advisory service pages">{pageNavigation.map(item=><a href={'/'+item.slug} onClick={localClick} key={item.slug} aria-current={item.slug===service.slug?'page':undefined}>{item.short}</a>)}</nav>
 <section className="sp-overview sp-shell"><div className={'sp-overview-photo'+(service.overviewArt?' sp-overview-diagram':'')} data-service-reveal><img src={isCompliance ? '/assets/services/compliance-overview.jpg' : service.overviewSrc||'/assets/services/'+service.photo+'.jpg'} alt={service.name+(service.overviewArt?' — four-step planning diagram':' sustainability concept')} width="1000" height="667" loading="lazy" decoding="async"/><span className="sp-photo-note"><Leaf size={15}/>Purpose-led. Business-focused.</span></div><div className="sp-overview-copy" data-service-reveal><span className="sp-eyebrow">A CLEARER WAY FORWARD</span><h2>{isCompliance ? <>Turn complex requirements into a <span>practical way forward.</span></> : service.overviewTitle}</h2><p>{service.overview}</p><h3>Designed around your organization</h3><div className="sp-audiences">{service.audiences.map(label=><span key={label}>{label}</span>)}</div></div></section>
 {isCompliance || isCsr || isEpr || isEsg ? <ComplianceTopics areas={service.areas} label={service.name}/> : ( <section className="sp-scope" id="service-scope"><div className="sp-shell"><div className="sp-section-heading">{isWasteAdvisory && <Leaf className="sp-scope-leaf" size={30} aria-hidden="true"/>}<span className="sp-eyebrow">WHERE WE CAN HELP</span><h2>Expertise that meets<br/>your business needs.</h2><p>A focused scope, shaped around your operations and priorities.</p></div><div className={'sp-scope-grid '+(service.areas.length===4?'sp-four':'')}>{service.areas.map((area,index)=><article key={area.title} data-service-reveal><span className="sp-area-number">0{index+1}</span><div className="sp-area-image"><img src={area.image} alt="" width="200" height="200" loading="lazy" decoding="async"/></div><h3>{area.title}</h3><p>{area.text}</p></article>)}</div></div></section>)}
 {service.streams&&<section className="sp-streams sp-shell" aria-labelledby="sp-stream-title"><div className="sp-section-heading"><span className="sp-eyebrow">ACROSS THE WASTE ECOSYSTEM</span><h2 id="sp-stream-title">Different streams.<br/>One considered approach.</h2></div><div className="sp-stream-grid">{wasteServices.map((item,index)=>{const Icon=streamIcons[index];return <a href={item.href} key={item.label} onClick={item.href.startsWith('/')?localClick:undefined}><span><Icon size={23}/></span><h3>{item.label}</h3><ArrowUpRight size={17}/></a>})}</div></section>}
 {service.kind === 'waste' ? ( <section className="sp-working sp-shell"><div className="sp-section-heading"><h2>From your first question<br/>to a clear next step.</h2></div><ol className="sp-process">{process.map((step,index)=><li key={step.title} data-service-reveal><div className="sp-process-top"><span>0{index+1}</span><step.icon size={20}/></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></section>) : <AdvisoryProcess service={service}/>}
 <section className="sp-outcomes"><div className="sp-shell sp-outcome-grid"><div data-service-reveal>{!isWasteAdvisory && <span className="sp-eyebrow">CLARITY YOU CAN BUILD ON</span>}<h2>A practical engagement.<br/><span>A stronger way forward.</span></h2><ul>{service.outcomes.map(text=><li key={text}><span><Check size={15}/></span>{text}</li>)}</ul><a href="#quick-enquiry" className="sp-secondary">Let’s define your scope {isWasteAdvisory ? <ArrowRight size={21} aria-hidden="true"/> : <ArrowUpRight size={17}/>}</a></div><div className="sp-deliverables" data-service-reveal><div className="sp-deliverable-title"><ClipboardCheck size={22}/><h3>What your engagement can include</h3></div>{service.deliverables.map((text,index) => isWasteAdvisory ? (
   <details className="sp-deliverable-detail" key={text}>
    <summary><span aria-hidden="true">0{index+1}</span>{text}<ChevronDown size={20} aria-hidden="true"/></summary>
    <p>{wasteDeliverableDetails[index]}</p>
   </details>
  ) : <div className="sp-deliverable" key={text}><span>0{index+1}</span><p>{text}</p><Check size={15}/></div>)}<small>Deliverables are agreed around your business needs and engagement scope.</small></div></div></section>
 {!isWasteAdvisory && !isCompliance && !isCsr && <section className="sp-faq sp-shell"><div><span className="sp-eyebrow">GOOD QUESTIONS. CLEAR ANSWERS.</span><h2>Before we get started.</h2><p>Need to discuss something specific?<br/>Our team is here to help.</p><a href="tel:+918169727341"><Phone size={16}/>+91 8169727341</a></div><FaqAccordion items={service.faq.map(([question,answer])=>({question,answer}))}/></section>}
 <section className="sp-related"><div className="sp-shell"><div className="sp-related-heading"><div><span className="sp-eyebrow">A CONNECTED APPROACH</span><h2>Explore our other services.</h2></div><a href="#quick-enquiry" className="sp-secondary">Find your starting point <ArrowUpRight size={16}/></a></div><div className={'sp-related-grid'+(service.kind==='waste'?' sp-waste-related':'')}>{relatedPages.map(item=><a key={item.slug} href={'/'+item.slug} onClick={localClick}><div><img src={item.artSrc||'/assets/services/'+item.photo+'.jpg'} alt="" width="400" height="267" loading="lazy"/></div><span>{item.name}<ArrowUpRight size={18}/></span></a>)}</div></div></section>
 </main><SiteFooter onNavigate={navigate}/></div>
}
