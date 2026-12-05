import React,{useEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {heroServices} from './ServiceHero';
import './core-services.css';
export const coreServicePhotos=['waste','compliance','csr','esg','epr'].map(name=>'/assets/service-cards/'+name+'.png');
const descriptions=[
 'Smart compliance solutions for waste and recycling operations.',
 'Proactive compliance support, risk assessment, and regulatory advisory for your business.',
 'Strategic guidance for planning, compliance, and impact-driven CSR initiatives.',
 'End-to-end support for Environmental, Social, and Governance (ESG) strategy, reporting, and compliance.',
 'End-to-end advisory for EPR credit procurement, compliance, and regulatory reporting.'
];
gsap.registerPlugin(ScrollTrigger);
export function CoreServices(){
 const heading=useRef(null);const underline=useRef(null);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.fromTo(underline.current,{strokeDashoffset:1},{strokeDashoffset:0,duration:1.4,ease:'power2.inOut',scrollTrigger:{trigger:heading.current,start:'top 88%',toggleActions:'play none none reverse'}})},heading);return()=>ctx.revert()},[]);
 return <section id="core-services" data-section="Services" className="core-services section">
  <div className="section-title motion-reveal"><h2 ref={heading}>Innovating for a<br/>cleaner <span className="future-accent">future<svg viewBox="0 0 200 28" fill="none" aria-hidden="true" focusable="false"><path ref={underline} pathLength="1" d="M5 20C48 4 132 2 193 14" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg></span></h2></div>
  <div className="core-services-grid">{heroServices.map((service,index)=><article key={service.title} className="core-service-card motion-reveal">
   <a className="core-service-artwork" href={service.href} aria-labelledby={'core-service-title-'+index} aria-describedby={'core-service-description-'+index}>
    <img src={coreServicePhotos[index]} alt="" width={index===0?1122:1098} height={index===0?1402:1432} loading="lazy" decoding="async"/>
    <span className="core-service-accessible"><h3 id={'core-service-title-'+index}>{service.title}</h3><span id={'core-service-description-'+index}>{descriptions[index]}</span><span>Read More</span></span>
   </a>
  </article>)}</div>
 </section>
}
