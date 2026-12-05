import './social-hover.css';
import React, {useState} from 'react';
import {ArrowUpRight, Facebook, Instagram, Linkedin, Youtube} from 'lucide-react';
import './cpcb-menu.css';

const commonPortal = 'https://epr.cpcb.gov.in/';
const portals = [
  ['EPR Portal for ELV', 'End-of-Life Vehicles', 'elv', 'https://eprelv.cpcb.gov.in/'],
  ['EPR Portal for Used Oil Management', 'Used Oil', 'used-oil', 'https://eprusedoil.cpcb.gov.in/'],
  ['EPR Portal for Plastic Waste Management', 'Plastic Waste', 'plastic', commonPortal],
  ['EPR Portal for Battery Waste Management', 'Battery Waste', 'battery', 'https://eprbattery.cpcb.gov.in/'],
  ['EPR Portal for Waste Tyre Management', 'Waste Tyres', 'tyre', 'https://eprtyres.cpcb.gov.in/'],
  ['EPR Portal for E-Waste Management', 'E-Waste', 'e-waste', 'https://eprewaste.cpcb.gov.in/'],
];

function WhatsApp({size}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.7a9 9 0 0 1-13.3 8L3 21l1.3-4.5A9 9 0 1 1 21 11.7Z"/>
      <path d="M9.1 7.3c-.3-.1-1.5.2-1.5 1.8 0 2.6 3.6 6.2 6.1 6.6 1.2.2 2.3-.4 2.5-1.4l-2.4-1.2-.9.9c-1.5-.6-2.7-1.8-3.4-3.4l.8-.9-1.2-2.4Z" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const socials = [
  ['LinkedIn', 'https://www.linkedin.com/company/anant-tattva-pvt-ltd/', Linkedin],
  ['WhatsApp', 'https://whatsapp.com/channel/0029Va9QtNQDeONChC6Juj0t', WhatsApp],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61576093871079', Facebook],
  ['Instagram', 'https://www.instagram.com/ananttattva?utm_source=qr&igsh=MWc1YnM5ZXRzZGF2aw==', Instagram],
  ['YouTube', 'https://www.youtube.com/@AnantTattvaPrivateLimited', Youtube],
];

export function HeaderSocialLinks() {
  return (
    <ul className="header-social-links" aria-label="Social media">
      {socials.map(([label, href, Icon]) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
            <Icon size={17} aria-hidden="true" /><span className="social-hover-label" aria-hidden="true">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function CpcbMenu() {
  const [active, setActive] = useState(0);
  const [, category, image] = portals[active];

  return (
    <section id="cpcb-links" className="cpcb-menu" aria-labelledby="cpcb-menu-title" data-lenis-prevent>
      <div className="cpcb-menu-intro">
        <h2 id="cpcb-menu-title">Single Sign-On (SSO) for existing EPR Portals</h2>
        <a className="cpcb-sso" href={commonPortal} target="_blank" rel="noopener noreferrer">
          Open Common EPR Portal <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <ul className="cpcb-portal-list">
        {portals.map(([label, , slug, href], index) => (
          <li key={slug}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={index === active ? 'is-previewed' : undefined} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <img src={'/assets/cpcb/' + slug + '.jpg'} alt="" width="52" height="52" />
              <span>{label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <figure key={image} className="cpcb-preview" aria-hidden="true">
        <img src={'/assets/cpcb/' + image + '.jpg'} alt="" width="300" height="230" />
        <figcaption>{category}</figcaption>
      </figure>
    </section>
  );
}
