import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X, ArrowUpRight } from 'lucide-react';
import {clientReviews, googleReviewsUrl} from '../sustainability-content';
import './review-ticker.css';
import {MenuShowcase} from './MenuShowcase';
import {CpcbMenu, HeaderSocialLinks} from './CpcbMenu';
import { navigationLinks, advisoryServices, wasteServices } from '../navigation';

export function SiteHeader({ light, user, onAccount, onNavigate, currentPath = "/" }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [cpcbOpen, setCpcbOpen] = useState(false);
  const [wasteOpen, setWasteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const servicesButton = useRef(null);
  const cpcbButton = useRef(null);

  useEffect(() => {
    const closeOutside = event => {
      if (!headerRef.current?.contains(event.target)) {
        setServicesOpen(false);
        setCpcbOpen(false);
        setWasteOpen(false);
        setMobileOpen(false);
      }
    };
    const closeWithEscape = event => {
      if (event.key !== 'Escape') return;
      if (cpcbOpen) {
        setCpcbOpen(false);
        cpcbButton.current?.focus();
      } else if (wasteOpen) {
        setWasteOpen(false);
        headerRef.current?.querySelector('.waste-toggle')?.focus();
      } else {
        setServicesOpen(false);
        setMobileOpen(false);
        servicesButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeWithEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeWithEscape);
    };
  }, [cpcbOpen, wasteOpen]);

  const toggleServices = () => {
    setServicesOpen(open => !open);
    setCpcbOpen(false);
    setWasteOpen(false);
  };
  const followLocal = event => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setMobileOpen(false);
    setServicesOpen(false);
    setCpcbOpen(false);
    setWasteOpen(false);
    onNavigate(event.currentTarget.getAttribute('href'));
  };
  const renderLink = link => <a key={link.label} href={link.href} onClick={link.href.startsWith('/') ? followLocal : undefined} aria-current={link.href === currentPath ? 'page' : undefined}>{link.label}</a>;

  return <div ref={headerRef} className={'site-header advisory-header ' + (light ? 'light' : 'dark')}>
    <div className="sale-ticker advisory-ticker" aria-label="Google reviews">
      <div>{[0, 1, 2].map(copy => <div className="advisory-ticker-copy" key={copy} aria-hidden={copy > 0}>
        {clientReviews.map(review => <a className="header-review" key={review.name} href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" tabIndex={copy > 0 ? -1 : undefined}><span className="header-review-source">Google review</span><span>{review.name} — {review.text}</span></a>)}
        <a className="header-review-all" href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" tabIndex={copy > 0 ? -1 : undefined}>Read all Google reviews ↗</a>
      </div>)}</div>
    </div>
    <header>
      <a className="anant-brand" href="/" onClick={followLocal} aria-label="Ananttattva home"><img className="anant-logo" src="/assets/ananttattva-logo.png" alt="Ananttattva"/></a>
      <nav className={'advisory-nav ' + (mobileOpen ? 'is-open' : '')} aria-label="Main navigation">
        {navigationLinks.slice(0, 2).map(renderLink)}
        <div className="services-nav-item">
          <button ref={servicesButton} className="services-toggle" aria-expanded={servicesOpen} aria-controls="advisory-services" onClick={toggleServices} onKeyDown={event => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              setServicesOpen(true);
              setCpcbOpen(false);
              requestAnimationFrame(() => headerRef.current?.querySelector('.waste-toggle')?.focus());
            }
          }}>Services <ChevronDown size={16} className={servicesOpen ? 'rotated' : ''}/></button>
          {servicesOpen && <div id="advisory-services" className="services-dropdown has-submenu" data-lenis-prevent>
            <div className="services-primary-list">
              <button className={'waste-toggle ' + (wasteOpen ? 'selected' : '')} aria-expanded={wasteOpen} aria-controls="waste-services" onClick={() => setWasteOpen(open => !open)}>
                <span>{advisoryServices[0].label}</span><ChevronRight size={17} className={wasteOpen ? 'rotated' : ''}/>
              </button>
              {advisoryServices.slice(1).map(service => <a key={service.label} href={service.href} onClick={service.href.startsWith('/')?followLocal:undefined}><span>{service.label}</span><ArrowUpRight size={15}/></a>)}
            </div>
            {!wasteOpen && <div className="waste-submenu"><p>ADVISORY SERVICES</p>{advisoryServices.map(service=><a key={service.label} href={service.href} onClick={service.href.startsWith('/')?followLocal:undefined}><span>{service.label}</span><ArrowUpRight size={15}/></a>)}</div>}
            {wasteOpen && <div id="waste-services" className="waste-submenu">
              <p>WASTE MANAGEMENT SERVICES</p>
              {wasteServices.map(service => <a key={service.label} href={service.href} onClick={service.href.startsWith('/')?followLocal:undefined}><span>{service.label}</span><ArrowUpRight size={15}/></a>)}
              <a className="all-waste-services" href={advisoryServices[0].href} onClick={followLocal}>View all waste management services <ArrowUpRight size={15}/></a>
            </div>}
            <MenuShowcase/>
          </div>}
        </div>
        {navigationLinks.slice(2).map(renderLink)}
        <div className="cpcb-nav-item">
          <button type="button" ref={cpcbButton} className="services-toggle cpcb-toggle" aria-expanded={cpcbOpen} aria-controls={cpcbOpen ? 'cpcb-links' : undefined} onClick={() => {
            setCpcbOpen(open => !open);
            setServicesOpen(false);
            setWasteOpen(false);
          }}>CPCB Links <ChevronDown size={16} aria-hidden="true" /></button>
          {cpcbOpen && <CpcbMenu />}
        </div>
        <HeaderSocialLinks />
      </nav>
      <div className="advisory-header-actions">
        <button className="advisory-mobile-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => {
          setMobileOpen(open => !open);
          setServicesOpen(false);
          setCpcbOpen(false);
          setWasteOpen(false);
        }}>{mobileOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
  </div>;
}
