import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Recycle, ShieldCheck, Scale, ClipboardCheck, MessagesSquare, Globe2, Linkedin, Mail, Phone, Sprout, Check, Plus, Minus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {CountUp} from './CountUp';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { AnimatedLink } from './AnimatedLink';
import { leadership, companyStory, sdgApproach, balanceStatement, expertiseCopy, companyDescription, capabilities } from '../about-content';
import { advisoryServices, wasteServices } from '../navigation';
import { AboutHero } from './AboutHero';
import './about.css';

gsap.registerPlugin(ScrollTrigger);
const capabilityIcons = [Scale, ShieldCheck, ClipboardCheck, Recycle, MessagesSquare];

export function AboutPage({ navigate, user, onAccount }) {
  const root = useRef(null);
  const [active, setActive] = useState('Our story');
  const [openProfile, setOpenProfile] = useState(null);

  useEffect(() => {
    const oldTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const oldDescription = meta?.content;
    document.title = 'About Us | Ananttattva';
    if (meta) meta.content = companyDescription;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis, frame;
    if (!reduced) {
      lenis = new Lenis({ duration: 1.1, anchors: true, prevent: node => !!node.closest('[data-lenis-prevent]') });
      const tick = time => { lenis.raf(time); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    }
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.from('.about-hero-copy > *', { y: 24, opacity: 0, duration: .85, stagger: .1, ease: 'power3.out' });
        gsap.utils.toArray('.about-reveal').forEach(element => gsap.from(element, { y: 28, opacity: 0, duration: .75, scrollTrigger: { trigger: element, start: 'top 94%', once: true } }));
      }
      document.querySelectorAll('[data-about-section]').forEach(element => ScrollTrigger.create({ trigger: element, start: 'top 40%', end: 'bottom 40%', onEnter: () => setActive(element.dataset.aboutSection), onEnterBack: () => setActive(element.dataset.aboutSection) }));
    }, root);
    return () => {
      ctx.revert();
      lenis?.destroy();
      cancelAnimationFrame(frame);
      document.title = oldTitle;
      if (meta) meta.content = oldDescription || '';
    };
  }, []);

  return <div ref={root} className="about-page">
    <SiteHeader light user={user} onAccount={onAccount} onNavigate={navigate} currentPath="/about-us"/>
    <main id="about-main">
      <AboutHero/>
      <div className="about-hero-facts">
          <div><Globe2 size={22}/><span><strong><CountUp value={20000}/></strong><small>Stakeholders globally</small></span></div>
          <div><Recycle size={23}/><span><strong>Circular economy</strong><small>At the heart of our approach</small></span></div>
          <div><ShieldCheck size={23}/><span><strong>EPR · CSR · ESG</strong><small>End-to-end policy expertise</small></span></div>
      </div>
      <nav className="about-section-dock" aria-label="About Us sections">{[['Our story','our-story'],['Our expertise','our-expertise'],['Leadership','leadership'],['Get in touch','get-in-touch']].map(([label,id])=><a key={id} href={'#'+id} className={active===label?'selected':''} onClick={()=>setActive(label)}>{label}</a>)}</nav>
      <section className="about-story about-section" id="our-story" data-about-section="Our story">
        <div className="about-story-heading about-reveal"><div><div className="about-eyebrow">OUR STORY</div><h2>A vision for waste.<br/><span>A future of possibility.</span></h2></div><p>Founded on expertise.<br/>Connected by a shared purpose.</p></div>
        <div className="about-story-grid">
          <div className="about-story-photo about-reveal"><img src="/assets/about/circular-economy.webp" alt="Waste management professionals collecting materials for responsible processing" width="2048" height="1365"/><div><Recycle size={30}/><span>Transforming liabilities<br/><b>into assets.</b></span></div></div>
          <div className="about-story-copy about-reveal">{companyStory.map(p=><p key={p.slice(0,30)}>{p}</p>)}<a href="/contact-us" className="about-inline-link">Contact us <ArrowUpRight size={18}/></a></div>
        </div>
        <div className="about-sdg about-reveal"><span className="about-sdg-icon"><Recycle size={32}/></span><div><small>THE ANANTTATTVA SDG TOOLS</small><p>{sdgApproach}</p></div><span className="about-sdg-mark" aria-hidden="true">✦</span></div>
      </section>
      <section className="about-balance about-section" data-about-section="Our story"><div className="about-eyebrow about-reveal">OUR BELIEF</div><h2 className="about-reveal">An infinite balance.<br/><span>A lasting impact.</span></h2><p className="about-balance-statement about-reveal">{balanceStatement}</p><div className="about-capabilities about-reveal">{capabilities.map((label,i)=>{const Icon=capabilityIcons[i];return <div key={label}><span><Icon size={26}/></span><h3>{label}</h3></div>})}</div></section>
      <section className="about-expertise about-section" id="our-expertise" data-about-section="Our expertise"><div className="about-expertise-grid"><div className="about-expertise-copy about-reveal"><div className="about-eyebrow">OUR EXPERTISE</div><h2>Whoever The Waste Needs Are, We’ve Got A Solution That Will Suit You!!</h2><p>{expertiseCopy}</p><a href="https://ananttattva.com/waste-management-compliance-advisory/" className="purple">Explore our solutions <ArrowUpRight size={17}/></a></div><div className="about-expertise-photo about-reveal"><img src="/assets/about/expertise.jpg" alt="Waste collection vehicle on a tree-lined road" width="1200" height="800" loading="lazy"/><div className="about-expertise-caption"><span>POLICY TO PRACTICE</span><Recycle size={25}/></div></div></div><div className="about-trust-grid about-reveal"><article><div className="about-trust-number"><CountUp value={97}/><span>%</span><ShieldCheck size={28}/></div><h3>Trusted 97% Satisfaction</h3><p>We understand that we must lead by example are committed to further improving health.</p></article><article><div className="about-trust-number"><CountUp value={6000}/><span>+</span><Globe2 size={28}/></div><h3>Sustainable Management</h3><p>Our team of more than 6000 employees carry out all essential operations to support economy.</p></article></div></section>
      <section className="about-leadership about-section" id="leadership" data-about-section="Leadership"><div className="about-eyebrow about-reveal">THE PEOPLE BEHIND THE PURPOSE</div><h2 className="about-reveal">Leadership Driving<br/><span>India’s Green Transition</span></h2><p className="about-section-intro about-reveal">Pioneering change through expertise in sustainability, compliance, and innovation</p><div className="about-team-grid">{leadership.map((person,index)=><article className={'about-person about-reveal '+(openProfile===index?'profile-expanded':'')} key={person.name}><div className="about-person-photo"><img src={person.image} alt={person.name} loading="lazy" width="433" height="577"/><span className="about-person-role">{person.role}</span>{person.linkedin&&<a href={person.linkedin} target="_blank" rel="noreferrer" aria-label={person.name+' on LinkedIn'} className="about-linkedin"><Linkedin size={19}/></a>}</div><div className="about-person-copy"><h3>{person.name}</h3><p>{person.specialty}</p><button aria-expanded={openProfile===index} aria-controls={'person-bio-'+index} onClick={()=>setOpenProfile(openProfile===index?null:index)}>About {person.name.replace(/^(Mr\.|Dr\.) /,'').split(' ')[0]}{openProfile===index?<Minus size={17}/>:<Plus size={17}/>}</button><div className="about-person-bio" id={'person-bio-'+index} hidden={openProfile!==index}>{person.bio}</div></div></article>)}</div></section>
      <section className="about-contact about-section" id="get-in-touch" data-about-section="Get in touch" aria-labelledby="about-contact-title">
        <Sprout className="about-contact-leaf" size={42} aria-hidden="true"/>
        <div className="about-eyebrow about-reveal">A CLEANER, GREENER FUTURE</div>
        <h2 className="about-reveal" id="about-contact-title">Sustainability starts<br/><span>with a conversation.</span></h2>
        <p className="about-reveal">{companyDescription}</p>
        <a className="about-contact-button about-reveal" href="/contact-us">Contact us <ArrowUpRight size={20} aria-hidden="true"/></a>
        <div className="about-direct-contact">
          <a href="mailto:info@ananttattva.com"><Mail size={20} aria-hidden="true"/>info@ananttattva.com</a>
          <a href="tel:+918169727341"><Phone size={20} aria-hidden="true"/>+91 8169727341</a>
        </div>
      </section>
    </main>
    <SiteFooter onNavigate={navigate}/>
  </div>;
}

