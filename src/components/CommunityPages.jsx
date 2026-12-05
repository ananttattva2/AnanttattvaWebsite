import React,{lazy,Suspense,useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowDown,Search,X,MapPin,BriefcaseBusiness,FileText,CalendarDays,ArrowRight,Mail,Pause,Play} from 'lucide-react';
import {SiteHeader} from './SiteHeader';
import {SiteFooter} from './SiteFooter';
import {CountUp} from './CountUp';
import {useSmoothPageScroll} from './useSmoothPageScroll';
import {filterRoles,newsArticles,companyEvents,filterUpdates} from '../community-content';
import {archivedCareerRoles} from '../career-archive';
import './community-pages.css';
import './news-banner.css';
import './careers-page.css';
function usePageTitle(title){useEffect(()=>{const previous=document.title;document.title=title+' | Ananttattva';return()=>{document.title=previous}},[title])}
function PageLayout({children,path,navigate,user,onAccount}){return <div className="community-page"><SiteHeader light currentPath={path} user={user} onNavigate={navigate} onAccount={onAccount}/><main>{children}</main><SiteFooter onNavigate={navigate} showEnquiry={false}/></div>}
function SearchField({value,onChange,label,placeholder}){return <div className="cm-search"><Search size={17}/><input type="search" value={value} onChange={event=>onChange(event.target.value)} aria-label={label} placeholder={placeholder}/>{value&&<button type="button" aria-label="Clear search" onClick={()=>onChange('')}><X size={15}/></button>}</div>}
function EmptyResults({reset}){return <div className="cm-empty"><Search size={28}/><h3>No matching results</h3><p>Try another search or clear the selected filters.</p><button onClick={reset}>Show all results <ArrowRight size={16}/></button></div>}
function ConnectPanel({title='Have a question behind the update?',navigate}){return <section className="cm-connect cm-shell"><div><span className="cm-eyebrow">LET’S TAKE IT FORWARD</span><h2>{title}</h2><p>Connect with our team to discuss what matters to your business.</p></div><a className="cm-primary" href="/contact-us" onClick={event=>{if(navigate&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();navigate('/contact-us')}}}>Talk to our team <ArrowUpRight size={17}/></a></section>}
const CareersGlobe = lazy(() => import('./OfficeGlobe'));
const careerLocations = ['Mumbai', 'Ahmedabad'];
const initialRoleLimit = 8;
const careerValues = [
  { image: 'fieldwork', title: 'Purpose in the everyday', text: 'Connect your expertise with practical environmental and business challenges.' },
  { image: 'collaboration', title: 'Different skills. Shared direction.', text: 'Work across policy, operations, advisory, and business functions.' },
  { image: 'ideas', title: 'Ideas that become action', text: 'Bring thoughtful questions and a practical mindset to the work ahead.' },
];

function CareerRoleDialog({ role, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const node = dialog.current;
    if (role && !node.open) node.showModal();
    if (!role && node.open) node.close();
  }, [role]);

  return (
    <dialog
      ref={dialog}
      className="cr-role-dialog"
      aria-labelledby="cr-role-title"
      data-lenis-prevent
      onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}
    >
      {role && (
        <div className="cr-role-panel">
          <div className="cr-role-header">
            <button className="cr-role-close" type="button" aria-label="Close job details" autoFocus onClick={() => dialog.current.close()}><X size={20} aria-hidden="true" /></button>
            <span className="cm-job-team">{role.department}</span>
            <h2 id="cr-role-title">{role.title}</h2>
            <div className="cm-job-meta">
              <span><MapPin size={16} aria-hidden="true" />{role.location}</span>
              <span><BriefcaseBusiness size={16} aria-hidden="true" />{role.type}</span>
            </div>
          </div>
          <div className="cr-role-content">
            <h3>Role overview</h3>
            <p>{role.overview}</p>
            {role.responsibilities?.length > 0 && (
              <section><h3>What you’ll do</h3><ul>{role.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></section>
            )}
            {role.requirements?.length > 0 && (
              <section><h3>What you’ll bring</h3><ul>{role.requirements.map(item => <li key={item}>{item}</li>)}</ul></section>
            )}
            <a className="cr-role-contact" href={`mailto:info@ananttattva.com?subject=${encodeURIComponent('Careers enquiry: ' + role.title)}`}>Ask about this role <Mail size={16} aria-hidden="true" /></a>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function CareersPage(props) {
  usePageTitle('Careers');
  useSmoothPageScroll();
  const [query, setQuery] = useState('');
  const [team, setTeam] = useState('All teams');
  const [location, setLocation] = useState('All locations');
  const [limit, setLimit] = useState(initialRoleLimit);
  const [selectedRole, setSelectedRole] = useState(null);
  const [catalog, setCatalog] = useState(archivedCareerRoles);
  const careerDepartments = [...new Set(catalog.map(role => role.department))];
  const roles = filterRoles(query, team, location, catalog);

  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalog() {
      try {
        const response = await fetch('/api/careers', { signal: controller.signal });
        if (!response.ok) return;
        const { roles } = await response.json();
        if (!controller.signal.aborted && Array.isArray(roles) && roles.length) setCatalog(roles);
      } catch {
        // Keep the bundled archive available if the local API is offline.
      }
    }
    loadCatalog();
    return () => controller.abort();
  }, []);

  const reset = () => {
    setQuery('');
    setTeam('All teams');
    setLocation('All locations');
    setLimit(initialRoleLimit);
  };

  return (
    <PageLayout {...props} path="/careers">
      <section className="cm-career-hero cr-hero" aria-labelledby="cr-title">
        <div className="cm-shell cm-career-hero-grid">
          <div className="cr-hero-copy">
            <span className="cm-eyebrow">CAREERS AT ANANTTATTVA</span>
            <h1 id="cr-title">Your next chapter.<br /><span>A circular tomorrow.</span></h1>
            <p>Bring your curiosity, skills, and ambition to work that connects policy, business, and a more sustainable future.</p>
            <div className="cm-hero-actions">
              <a href="#open-roles" className="cm-primary">Explore opportunities <ArrowDown size={17} /></a>
              <a href="#life-at-ananttattva" className="cm-text-link">Life at Ananttattva <ArrowRight size={16} /></a>
            </div>
            <div className="cm-career-stats">
              {[[catalog.length, 'listed roles'], [careerLocations.length, 'office locations'], [careerDepartments.length, 'teams']].map(([value, label]) => (
                <div key={label}><b><CountUp value={value} /></b><span>{label}</span></div>
              ))}
            </div>
          </div>
          <div className="cr-globe">
            <Suspense fallback={<div className="cr-globe-loading" />}>
              <CareersGlobe office={0} showOffices={false} />
            </Suspense>
          </div>
        </div>
      </section>

      <section id="life-at-ananttattva" className="cm-life cr-life cm-shell" aria-labelledby="cr-life-title">
        <div className="cm-section-heading">
          <span className="cm-eyebrow">LIFE AT ANANTTATTVA</span>
          <h2 id="cr-life-title">Bring your perspective.<br /><span>Build something meaningful.</span></h2>
        </div>
        <div className="cm-values">
          {careerValues.map(({ image, title, text }) => (
            <article key={image}>
              <div className="cr-value-image"><img src={`/assets/careers/${image}.webp`} alt="" width="720" height="720" loading="lazy" decoding="async" /></div>
              <div className="cr-value-copy"><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="cm-jobs-section cr-jobs" id="open-roles" aria-labelledby="cr-roles-title">
        <div className="cm-shell">
          <div className="cm-directory-heading">
            <h2 id="cr-roles-title">Where could you make an impact?</h2>
          </div>
          <div className="cm-job-filters">
            <SearchField value={query} onChange={value => { setQuery(value); setLimit(initialRoleLimit); }} label="Search career roles" placeholder="Search roles or skills…" />
            <label>Team
              <select value={team} onChange={event => { setTeam(event.target.value); setLimit(initialRoleLimit); }}>
                <option>All teams</option>
                {careerDepartments.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Location
              <select value={location} onChange={event => { setLocation(event.target.value); setLimit(initialRoleLimit); }}>
                <option>All locations</option>
                {careerLocations.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <p className="cm-result-count" role="status">{roles.length} matching {roles.length === 1 ? 'role' : 'roles'}</p>
          <div className="cm-job-list">
            {roles.slice(0, limit).map(role => (
              <article key={role.slug} className="cm-job-card">
                <span className="cm-job-team">{role.department}</span>
                <h3>{role.title}</h3>
                <div className="cm-job-meta">
                  <span><MapPin size={14} aria-hidden="true" />{role.location}</span>
                  <span><BriefcaseBusiness size={14} aria-hidden="true" />{role.type}</span>
                </div>
                <button className="cm-job-view cr-job-open" type="button" aria-label={`View details for ${role.title}`} aria-haspopup="dialog" onClick={() => setSelectedRole(role)}>View details <ArrowRight size={17} aria-hidden="true" /></button>
              </article>
            ))}
          </div>
          {roles.length === 0 && <EmptyResults reset={reset} />}
          <div className="cm-list-end">
            {limit < roles.length && <button className="cm-secondary-button" onClick={() => setLimit(previous => previous + initialRoleLimit)}>Show more roles <ArrowDown size={16} /></button>}
          </div>
        </div>
      </section>

      <CareerRoleDialog role={selectedRole} onClose={() => setSelectedRole(null)} />
      <section className="cm-career-next cm-shell">
        <div><h2>Stay curious.<br /><span>Start a conversation.</span></h2><p>Tell us about your experience and the kind of work you’d like to do.</p></div>
        <a className="cm-primary" href="mailto:info@ananttattva.com?subject=Careers%20enquiry">Write to our team <Mail size={17} /></a>
      </section>
    </PageLayout>
  );
}
const newsActions = [
  {
    image: 'compliance-advisory',
    title: 'What does the update mean for your business?',
    description: 'Understand how regulatory changes apply to your operations.',
    label: 'Explore compliance advisory',
    href: '/compliance-risk-management-advisory',
  },
  {
    image: 'talk-to-our-team',
    title: 'Have a question behind the update?',
    description: 'Talk through the notice and your next steps with our team.',
    label: 'Talk to our team',
    href: '/contact-us',
  },
];

function NewsActions({ navigate }) {
  const grid = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = [];
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reducedMotion.matches) continue;
        animations.push(target.animate(
          [{ opacity: .78, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' },
        ));
      }
    });

    for (const card of grid.current.children) observer.observe(card);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, []);

  return (
    <section className="cm-news-actions" aria-label="Compliance guidance and contact">
      <div className="cm-shell cm-news-actions-grid" ref={grid}>
        {newsActions.map(({ image, title, description, label, href }) => (
          <article className="cm-news-action" key={href}>
            <div className={`cm-news-action-media cm-news-action-media--${image}`}>
              <img
                src={`/assets/news/${image}.webp`}
                alt=""
                width="1536"
                height="768"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cm-news-action-copy">
              <h2>{title}</h2>
              <p>{description}</p>
              <a className="cm-primary" href={href} onClick={event => {
                if (!navigate || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigate(href);
              }}>
                {label} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const packagingSlides = [
  { image: 'packaging-banner', label: 'Packaging materials', alt: 'Plastic bottles, flexible pouches, and molded fiber trays' },
  { image: 'packaging-rigid', label: 'Rigid plastic', alt: 'Rigid plastic bottles, a jar, and a food container' },
  { image: 'packaging-flexible', label: 'Flexible plastic', alt: 'Flexible refill pouches and a roll of packaging film' },
  { image: 'packaging-multilayer', label: 'Multilayer packaging', alt: 'A beverage carton and laminated packaging pouches' },
  { image: 'packaging-fiber', label: 'Molded fiber', alt: 'Molded fiber trays, kraft cups, and a protective insert' },
];

function NewsPackagingSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      if (preference.matches) setPaused(true);
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(index => (index + 1) % packagingSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = packagingSlides[active];

  return (
    <div
      className="cm-packaging-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label="Packaging materials"
    >
      <div className="cm-packaging-slides">
        {packagingSlides.map(({ image, alt }, index) => (
          <img
            key={image}
            className={`cm-news-banner-image${index === active ? ' is-active' : ''}`}
            src={`/assets/news/${image}.webp`}
            alt={alt}
            aria-hidden={index !== active}
            width="1536"
            height="1024"
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="cm-packaging-controls">
        <span>{slide.label}</span>
        <button type="button" className="cm-packaging-pause" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={15} fill="currentColor" aria-hidden="true" /> : <Pause size={15} fill="currentColor" aria-hidden="true" />}
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </div>
  );
}

export function NewsPage(props){
 useSmoothPageScroll();
 usePageTitle('News Articles');const [query,setQuery]=useState(''),[authority,setAuthority]=useState('All');const items=filterUpdates(newsArticles,query,authority);const reset=()=>{setQuery('');setAuthority('All')};
 return <PageLayout {...props} path="/news-articles">
   <section className="cm-news-banner" aria-labelledby="cm-news-title">
     <div className="cm-shell cm-news-banner-layout">
       <div className="cm-news-banner-copy">
         <span className="cm-eyebrow">NEWS &amp; REGULATORY RESOURCES</span>
         <h1 id="cm-news-title">Know the update.<br /><span>See the bigger picture.</span></h1>
         <p>Published notices and reference material, organized for a clearer starting point.</p>
         <div className="cm-hero-footnote"><FileText size={15} aria-hidden="true" /><CountUp value={newsArticles.length} /> published resources</div>
       </div>
       <NewsPackagingSlider />
     </div>
   </section>
   <section className="cm-news-library cm-shell"><div className="cm-directory-heading"><div><span className="cm-eyebrow">THE RESOURCE LIBRARY</span><h2>News articles & notices</h2></div><SearchField value={query} onChange={setQuery} label="Search news articles" placeholder="Search notices…"/></div><div className="cm-filter-row" aria-label="Filter by issuing authority">{['All','CPCB','Assam PCB'].map(item=><button key={item} aria-pressed={authority===item} onClick={()=>setAuthority(item)}>{item==='All'?'All notices':item}</button>)}<span role="status">{items.length} resources</span></div><div className="cm-news-grid">{items.map(item=><article className="cm-news-card" key={item.id}><a href={item.href} target="_blank" rel="noopener noreferrer" className="cm-news-image" aria-label={'Open PDF: '+item.title}><img src={item.image} alt="Plastic packaging reference illustration" width="600" height="400" loading="lazy"/><span><FileText size={13}/>PDF RESOURCE</span></a><div className="cm-news-copy"><div className="cm-card-meta"><span>{item.authority}</span><time dateTime={item.date}>{item.displayDate}</time></div><h3>{item.title}</h3><p>{item.description}</p><a href={item.href} target="_blank" rel="noopener noreferrer">View original PDF <ArrowUpRight size={17}/></a></div></article>)}</div>{items.length===0&&<EmptyResults reset={reset}/>}<div className="cm-resource-note"><FileText size={21}/><p>Publication dates are shown for reference. These are archived resources; consult the issuing authority and current requirements before acting.</p></div></section>
   <NewsActions navigate={props.navigate} />
 </PageLayout>
}
export function EventsPage(props){
 usePageTitle('Events');const [query,setQuery]=useState(''),[category,setCategory]=useState('All'),[year,setYear]=useState('All years');const items=filterUpdates(companyEvents,query,category,year);const reset=()=>{setQuery('');setCategory('All');setYear('All years')};const featured=companyEvents[0];
 return <PageLayout {...props} path="/events"><section className="cm-page-hero cm-events-hero"><span className="cm-eyebrow"><span/>EVENTS & INDUSTRY CONVERSATIONS</span><h1>Meet. Learn.<br/><span>Move forward, together.</span></h1><p>Explore the conversations and gatherings<br/>connecting policy, industry, and sustainability.</p><a className="cm-text-link" href="#event-library">Explore event highlights <ArrowDown size={16}/></a></section><section className="cm-event-feature cm-shell"><a href={featured.href} target="_blank" rel="noopener noreferrer"><div className="cm-event-feature-art"><img src="/assets/waste-services/global.svg" alt="Illustration of connected business communities" width="800" height="600"/><span><CalendarDays size={15}/>EVENT SPOTLIGHT</span></div><div className="cm-event-feature-copy"><span className="cm-past-tag">Past event</span><time dateTime={featured.date}>{featured.displayDate}</time><h2>{featured.title}</h2><p>Explore the published event highlights and original coverage.</p><span className="cm-feature-link">Read the highlights <ArrowUpRight size={17}/></span></div></a></section><section className="cm-events-library cm-shell" id="event-library"><div className="cm-directory-heading"><div><span className="cm-eyebrow">CONVERSATIONS THAT CONNECT US</span><h2>Events & highlights</h2></div><SearchField value={query} onChange={setQuery} label="Search events" placeholder="Search event highlights…"/></div><div className="cm-event-filterbar"><div className="cm-filter-row" aria-label="Event type">{['All','Conference','Industry event','Learning'].map(item=><button key={item} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item==='All'?'All events':item}</button>)}</div><label>Year<select value={year} onChange={event=>setYear(event.target.value)}><option>All years</option><option>2026</option><option>2025</option></select></label></div><p className="cm-result-count" role="status">{items.length} event highlights</p><div className="cm-event-grid">{items.map(item=><a className="cm-event-card" key={item.href} href={item.href} target="_blank" rel="noopener noreferrer"><div className="cm-event-image"><img src={item.image} alt="Illustrative sustainability and industry artwork" width="600" height="400" loading="lazy"/><span className="cm-past-tag">Past event</span></div><div className="cm-event-copy"><div className="cm-card-meta"><span>{item.category}</span><time dateTime={item.date}>{item.displayDate}</time></div><h3>{item.title}</h3><span className="cm-feature-link">Read highlights <ArrowUpRight size={17}/></span></div></a>)}</div>{items.length===0&&<EmptyResults reset={reset}/>}<p className="cm-source-note">Dates follow the original event listings. Cover artwork is illustrative; original event pages contain the published coverage.</p></section><ConnectPanel title="Let’s start the next conversation." navigate={props.navigate}/></PageLayout>
}
