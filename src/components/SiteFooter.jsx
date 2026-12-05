import './social-hover.css';
import React,{useState} from 'react';
import {ArrowUpRight,Mail,Phone,Linkedin,Facebook,Instagram,Youtube,MessageCircle} from 'lucide-react';
import {advisoryServices,wasteServices} from '../navigation';
import './site-footer.css';
import {PhoneDigits} from './PhoneDigits';
const email='info@ananttattva.com';
const quickLinks=[['Home','/'],['About Us','/about-us'],['Services','/waste-management-compliance-advisory'],['Events','/events'],['News Articles','/news-articles'],['Clientele','/clientele'],['Careers','/careers'],['Blog','/blog'],['FAQs','/faqs'],['Contact Us','/contact-us']];
const socials=[['LinkedIn','https://www.linkedin.com/company/anant-tattva-pvt-ltd/',Linkedin],['Whatsapp','https://wa.me/918169727341',MessageCircle],['Facebook','https://www.facebook.com/search/top/?q=Ananttattva',Facebook],['Instagram','https://www.instagram.com/explore/search/keyword/?q=Ananttattva',Instagram],['Youtube','https://www.youtube.com/results?search_query=Ananttattva',Youtube]];
function FooterLink({children, ...props}) {
 return <a {...props} className="at-animated-link" aria-label={children}>
  <span className="at-link-window" aria-hidden="true">
   <span className="at-link-original">{children}</span>
   <span className="at-link-repeat">{children}</span>
  </span>
 </a>;
}
function EmailForms(){
 const [status,setStatus]=useState('');
 const submit=event=>{event.preventDefault();const fields=new FormData(event.currentTarget);const body='Name: '+fields.get('name')+'\nEmail: '+fields.get('email')+'\nPhone: '+fields.get('phone')+'\n\nMessage:\n'+fields.get('message');window.location.href='mailto:'+email+'?subject='+encodeURIComponent('Website enquiry — '+fields.get('name'))+'&body='+encodeURIComponent(body);setStatus('Send your request from your email app, or contact '+email+' directly.');};
 return <form className="at-enquiry-form" onSubmit={submit}><div className="at-form-row"><label>Name*<input name="name" autoComplete="name" placeholder="Your name" required maxLength={120}/></label><label>Email*<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254}/></label></div><PhoneDigits/><label>Message<textarea name="message" rows={3} placeholder="Tell us about your requirements" maxLength={4000}/></label><button className="at-primary" type="submit">Submit Request <ArrowUpRight size={17}/></button><small className="at-form-hint">Opens your email app to send your request.</small><p className="at-form-status" role="status">{status}</p></form>
}
export function SiteFooter({onNavigate,onCookies,showEnquiry=true}){
 const localClick=event=>{if(onNavigate&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();onNavigate(event.currentTarget.getAttribute('href'));}};
 return <footer className="at-footer">
 {showEnquiry&&<section className="at-quote at-shell" id="quick-enquiry" aria-labelledby="at-quote-heading"><div className="at-quote-copy"><span className="at-kicker">RELIABLE CIRCULAR ECONOMY SOLUTIONS</span><h2 id="at-quote-heading">Transforming India’s Waste Ecosystem with Purpose and Expertise.</h2><p>With decades of domain experience and deep-rooted partnerships, Ananttattva has been transforming how industries, producers, and consumers engage with waste. Our initiatives have helped reduce landfill impact and carbon emissions across the nation.</p><a href="#at-enquiry" className="at-primary">Get Started Now <ArrowUpRight size={17}/></a><a className="at-call" href="tel:+918169727341"><span><Phone size={20}/></span><div><small>Contact us</small><b>+91 8169727341</b></div></a></div><div className="at-enquiry" id="at-enquiry"><h3>Quick Enquiry</h3><p>Please complete the form below, to request a quote, and we’ll be in touch. Or you can call us and our specialists will provide help!</p><EmailForms/></div></section>}
 <div className="at-footer-base"><div className="at-footer-grid at-shell"><div className="at-footer-brand"><a href="/" onClick={localClick} aria-label="Ananttattva home"><img src="/assets/ananttattva-logo.png" alt="Ananttattva" width="210" height="62" loading="lazy"/></a><p>Ananttattva Pvt. Ltd. is dedicated to advancing sustainable waste management through policy, compliance, and consulting. Rooted in the five elements, we drive circular economy solutions for a cleaner, greener future.</p><a className="at-contact" href={'mailto:'+email}><Mail size={15}/>{email}</a><a className="at-contact" href="tel:+918169727341"><Phone size={15}/>+91 8169727341</a><h3>Follow Us</h3><div className="at-socials">{socials.map(([label,href,Icon])=><a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon size={17} aria-hidden="true"/><span className="social-hover-label" aria-hidden="true">{label}</span></a>)}</div></div><nav aria-label="Footer quick links"><h3>Quick Links</h3>{quickLinks.map(([label,href])=><FooterLink key={label} href={href} onClick={href.startsWith('/')?localClick:undefined}>{label}</FooterLink>)}</nav><nav aria-label="Advisory solutions"><h3>Solutions</h3>{[advisoryServices[1],advisoryServices[3],advisoryServices[4],advisoryServices[2],advisoryServices[5]].map(item=><FooterLink key={item.label} href={item.href}>{item.label}</FooterLink>)}</nav><nav aria-label="Waste management solutions"><h3>Waste Management</h3>{wasteServices.map(item=><FooterLink key={item.label} href={item.href}>{item.label}</FooterLink>)}</nav></div><div className="at-footer-legal at-shell"><p>Copyright © 2026 by Ananttattva Pvt. Ltd.</p><div><FooterLink href="/privacy-policy">Privacy Policy</FooterLink><FooterLink href="/sitemap">Sitemap</FooterLink>{onCookies&&<button onClick={onCookies}>Cookie settings</button>}</div></div></div>
 </footer>
}
