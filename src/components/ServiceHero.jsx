import React, {useEffect, useState} from 'react';
import {ArrowUpRight, ArrowRight, Check, Recycle, ShieldCheck, HeartHandshake, Leaf, Layers, Scale, FileCheck2, RefreshCw, Pause, Play, ChevronLeft, ChevronRight} from 'lucide-react';
import {advisoryServices} from '../navigation';
import {advisoryGalleries} from '../service-galleries';
import {AdvisoryVisual} from './AdvisoryVisual';
import {HeroMessages} from './HeroMessages';
import './service-hero.css';

export const heroServices = [
  {tab:'Waste Management', icon:Recycle, title:advisoryServices[0].label, href:advisoryServices[0].href, description:'Turn waste obligations into a considered plan. Navigate environmental policies and connect your waste management requirements with practical compliance advice.', points:['Construction, plastic & e-waste','Wastewater & battery waste','Global waste management'], steps:['Understand your waste streams','Map your compliance obligations','Move towards a circular economy']},
  {tab:'Compliance & Risk', icon:ShieldCheck, title:advisoryServices[1].label, href:advisoryServices[1].href, description:'Bring clarity to regulatory responsibilities. Connect policy, compliance and risk management through advice shaped around your business.', points:['Policy advocacy','Compliance advisory','Risk management & audit'], steps:['Understand the policy landscape','Identify responsibilities & risks','Plan your compliance approach']},
  {tab:'CSR Advisory', icon:HeartHandshake, title:advisoryServices[2].label, href:advisoryServices[2].href, description:'Give your social responsibility commitments a clear direction. Align your CSR approach with sustainability goals and meaningful stakeholder engagement.', points:['CSR planning','Stakeholder engagement','Sustainable Development Goals'], steps:['Define your CSR priorities','Align purpose with an action plan','Build meaningful engagement']},
  {tab:'ESG Advisory', icon:Leaf, title:advisoryServices[3].label, href:advisoryServices[3].href, description:'Make environmental, social and governance priorities part of your business approach. Build a clearer roadmap from sustainability commitments to action.', points:['Environmental responsibility','Social considerations','Governance & sustainability'], steps:['Understand your ESG priorities','Shape your sustainability roadmap','Connect commitments with action']},
  {tab:'EPR Credits', icon:Layers, title:advisoryServices[4].label, href:advisoryServices[4].href, description:'Navigate Extended Producer Responsibility with clarity. Understand your obligations and plan your approach to EPR compliance and credits.', points:['Extended Producer Responsibility','EPR compliance advisory','Credits advisory'], steps:['Understand your EPR obligations','Review your compliance requirements','Plan your approach to credits']},
];

export const wasteSlides = [
 {id:'plastic',title:'Plastic waste',label:'Plastic',image:'/assets/waste/plastic.png',description:'Segregate plastic waste and understand the responsibilities around collection, recycling and EPR compliance.',detail:'PET bottles and plastic packaging can be directed into appropriate collection and recycling streams.',href:'/plastic-waste-management'},
 {id:'ewaste',title:'E-waste',label:'E-waste',image:'/assets/waste/ewaste.png',description:'Give end-of-life electronics a responsible next step through segregation and appropriate recycling partners.',detail:'Damaged phones and electronic devices need a separate e-waste collection and recovery pathway.',href:'/e-waste-management'},
 {id:'battery',title:'Battery waste',label:'Batteries',image:'/assets/waste/battery.png',description:'Understand battery waste obligations and plan a separate collection and recovery approach for used batteries.',detail:'Used cells and battery packs should be kept separate from general waste and handled through suitable collection channels.',href:'/battery-waste-management'},
 {id:'tyres',title:'End-of-life tyres',label:'Tyres',image:'/assets/waste/tyres.png',description:'Explore a circular approach to end-of-life tyres, connecting waste responsibilities with material recovery.',detail:'End-of-life tyres can enter appropriate recovery and recycling streams instead of becoming unmanaged waste.',href:'/global-waste-management'},
 {id:'drum',title:'Industrial waste',label:'Industrial',image:'/assets/waste/drum.png',description:'Bring clarity to industrial waste streams through waste classification and compliance-focused advisory.',detail:'Used industrial containers need assessment based on their contents and condition before reuse or recovery.',href:'https://ananttattva.com/waste-management-compliance-advisory/'},
];
export const serviceGalleries=[{heading:'WASTE IN FOCUS',kicker:'RESPONSIBLE RECOVERY STARTS HERE',linkLabel:'Explore this waste stream',slides:wasteSlides},...advisoryGalleries];
export function ServiceHero({initialService=0}){
 const [selected,setSelected]=useState(initialService);
 const [slide,setSlide]=useState(0);
 const [hovered,setHovered]=useState(null);
 const [pointerPaused,setPointerPaused]=useState(false);
 const [focusPaused,setFocusPaused]=useState(false);
 const [playing,setPlaying]=useState(true);
 const [reduced,setReduced]=useState(false);
 const [visible,setVisible]=useState(true);
 const service=heroServices[selected];const Icon=service.icon;
 const gallery=serviceGalleries[selected];const slides=gallery.slides;
 const waste=slides[slide];
 const selectService=index=>{setSelected(index);setSlide(0);setHovered(null)};
 const paused=pointerPaused||focusPaused||hovered!==null||!playing||reduced||!visible;
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(media.matches);const visibility=()=>setVisible(!document.hidden);update();visibility();media.addEventListener('change',update);document.addEventListener('visibilitychange',visibility);return()=>{media.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)}},[]);
 useEffect(()=>{if(paused)return;const timer=setInterval(()=>setSlide(current=>(current+1)%slides.length),3000);return()=>clearInterval(timer)},[paused,slide,selected,slides.length]);
 const move=direction=>{setSlide(current=>(current+direction+slides.length)%slides.length);setHovered(null)};
 return <section className="hero service-hero" aria-labelledby="service-hero-title">
  <div className="service-hero-glow" aria-hidden="true"/>
  <div className="hero-copy"><HeroMessages renderActions={isDelivery => <div className="service-hero-actions">
    <a className="claim-button" href={isDelivery ? '/contact-us' : '#advisory-services-showcase'}>{isDelivery ? 'Discuss your requirements' : 'Explore our services'} {isDelivery ? <ArrowUpRight size={19}/> : <ArrowRight size={19}/>}</a>
    <a className="service-contact-link" href={isDelivery ? '/waste-management-compliance-advisory' : '/contact-us'}>{isDelivery ? 'Explore the service' : 'Talk to an expert'} <ArrowUpRight size={19}/></a>
  </div>}/></div>
  <div className="service-showcase waste-showcase" id="advisory-services-showcase">
   <div className="service-showcase-top"><span className="service-showcase-brand">ANANTTATTVA <span> / ADVISORY</span></span><span className="service-showcase-caption">A CLEARER PATH TO SUSTAINABILITY <span aria-hidden="true">✦</span></span></div>
   <div className="service-showcase-tabs" role="tablist" aria-label="Explore advisory services">{heroServices.map((item,index)=>{const TabIcon=item.icon;return <button key={item.title} id={'hero-service-tab-'+index} role="tab" aria-selected={selected===index} aria-controls="hero-service-panel" tabIndex={selected===index?0:-1} onClick={()=>selectService(index)} onKeyDown={event=>{let next;if(event.key==='ArrowRight')next=(index+1)%heroServices.length;else if(event.key==='ArrowLeft')next=(index+heroServices.length-1)%heroServices.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=heroServices.length-1;if(next!==undefined){event.preventDefault();selectService(next);document.getElementById('hero-service-tab-'+next)?.focus()}}}><TabIcon size={20}/>{item.tab}</button>})}</div>
   <div className="waste-banner-body" id="hero-service-panel" role="tabpanel" aria-labelledby={'hero-service-tab-'+selected}>
    <div className="waste-wave wave-left" aria-hidden="true"/><div className="waste-wave wave-right" aria-hidden="true"/>
    <div className="waste-banner-left"><Icon className="waste-banner-icon" size={38}/><h2>{service.title.includes('Advisory')?<>{service.title.replace(' Advisory','')} <span>Advisory</span></>:service.title}</h2><div className="waste-heading-line"/>
     <div className={'waste-object-row '+(selected!==0?'advisory-object-row':'')} aria-label={service.tab+': hover or tap a dot for details'}>{slides.map((item,index)=><div className={'waste-object '+(slide===index?'current':'')} key={item.id}><button className={'waste-hotspot '+(slide===index?'is-active':'')} aria-current={slide===index?'true':undefined} aria-label={'Learn about '+item.title} aria-expanded={hovered===index} aria-controls={'waste-tooltip-'+index} onMouseEnter={()=>setHovered(index)} onMouseLeave={()=>setHovered(null)} onFocus={()=>setHovered(index)} onBlur={()=>setHovered(null)} onClick={()=>{setSlide(index);setHovered(index)}} onKeyDown={event=>{if(event.key==='Escape')setHovered(null)}}><span/></button><div className={'waste-tooltip '+(hovered===index?'open':'')} id={'waste-tooltip-'+index} role="tooltip"><b>{item.title}</b><p>{item.detail}</p></div><AdvisoryVisual item={item}/><span className="waste-object-label">{item.label}</span></div>)}</div>
    </div>
    <div className="waste-carousel" aria-roledescription="carousel" aria-label={service.tab+' gallery'} onMouseEnter={()=>setPointerPaused(true)} onMouseLeave={()=>setPointerPaused(false)} onFocusCapture={()=>setFocusPaused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setFocusPaused(false)}}>
     <div className="waste-carousel-top"><span>{gallery.heading}</span><span>{String(slide+1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}</span></div>
     <div className="waste-carousel-stage">{slides.map((item,index)=><div className={'waste-carousel-image '+(slide===index?'active':'')} key={item.id} aria-hidden={slide!==index}><AdvisoryVisual item={item}/></div>)}<button className="waste-hotspot carousel-hotspot is-active" aria-label={'Details about '+waste.title} aria-expanded={hovered==='carousel'} aria-controls="carousel-waste-tooltip" onMouseEnter={()=>setHovered('carousel')} onMouseLeave={()=>setHovered(null)} onFocus={()=>setHovered('carousel')} onBlur={()=>setHovered(null)} onClick={()=>setHovered('carousel')} onKeyDown={e=>{if(e.key==='Escape')setHovered(null)}}><span/></button><div className={'waste-tooltip carousel-tooltip '+(hovered==='carousel'?'open':'')} id="carousel-waste-tooltip" role="tooltip"><b>{waste.title}</b><p>{waste.detail}</p></div></div>
     <div className="waste-carousel-caption" key={waste.id}><span className="waste-carousel-kicker">{gallery.kicker}</span><h3>{waste.title}</h3><p>{waste.description}</p><a href={waste.href}>{gallery.linkLabel} <ArrowUpRight size={16}/></a></div>
     <div className="waste-carousel-controls"><div className="waste-slide-dots">{slides.map((item,index)=><button key={item.id} className={slide===index?'active':''} aria-label={'Show '+item.title} aria-current={slide===index?'true':undefined} onClick={()=>{setSlide(index);setHovered(null)}}/>)}</div><div><button aria-label="Previous advisory image" onClick={()=>move(-1)}><ChevronLeft size={16}/></button><button aria-label={playing?'Pause slideshow':'Play slideshow'} aria-pressed={!playing} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>}</button><button aria-label="Next advisory image" onClick={()=>move(1)}><ChevronRight size={16}/></button></div></div>
    </div>
   </div>
  </div>
 </section>
}
