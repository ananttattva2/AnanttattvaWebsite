import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {UserRound,ChevronDown,ArrowUpRight,ShieldCheck,Headphones,CreditCard,Menu,X,Search,Sparkles,Server,Globe,PanelTop,ShoppingCart,Mail,Play,Check,Instagram,Facebook,Youtube,Linkedin,Plus} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {FaqAccordion} from './components/FaqAccordion';
import {AnimatedLink} from './components/AnimatedLink';
import {AuthPage} from './components/AuthPage';
import {Dashboard} from './components/Dashboard';
import {api} from './lib';
import {categories,plans,features,stories,reviews,footerColumns,countries,menuCategories,menuContent} from './data';
import {SiteHeader} from './components/SiteHeader';
import {AboutPage} from './components/AboutPage';
import {ClientelePage} from './components/ClientelePage';
import {ContactPage} from './components/ContactPage';
import {BlogPage} from './components/BlogPage';
import {BlogArticlePage} from './components/BlogArticlePage';
import {FaqPage} from './components/FaqPage';
import {ServicePage} from './components/ServicePage';
import {findServicePage} from './service-page-content';
import {ServiceHero} from './components/ServiceHero';
import {SustainabilityProcess} from './components/SustainabilityProcess';
import {Clientele} from './components/Clientele';
import {VideoStories,StoryVideoPlayer} from './components/VideoStories';
import {GoogleReviews} from './components/GoogleReviews';
import {BrandShowcase} from './components/BrandShowcase';
import {GettingStarted} from './components/GettingStarted';
import {SiteFooter} from './components/SiteFooter';
import {sustainabilityFaqs} from './sustainability-content';
import './style.css';
const CareersPage=React.lazy(()=>import('./components/CommunityPages').then(module=>({default:module.CareersPage})));
const NewsPage=React.lazy(()=>import('./components/CommunityPages').then(module=>({default:module.NewsPage})));
const EventsPage=React.lazy(()=>import('./components/CommunityPages').then(module=>({default:module.EventsPage})));
const PrivacyPage=React.lazy(()=>import('./components/UtilityPages').then(module=>({default:module.PrivacyPage})));
const SitemapPage=React.lazy(()=>import('./components/UtilityPages').then(module=>({default:module.SitemapPage})));
const KavachPage=React.lazy(()=>import('./components/KavachPage').then(module=>({default:module.KavachPage})));
gsap.registerPlugin(ScrollTrigger);
const image=n=>'/assets/'+n+'.webp';
function Logo(){return <img className="anant-logo" src="/assets/ananttattva-logo.png" alt="Ananttattva"/>}
function AgentIcon(){return <svg viewBox="0 0 28 28" fill="currentColor" aria-hidden="true"><path d="m3 2 8 5v8l-8-5Zm11 3 9 5-8 4-4-3Zm-1 10 12-3-2 8-9 3 3-6-5 1-3 8-5-4 3-9 6 3Z"/></svg>}
function App(){const root=useRef();const [route,setRoute]=useState(location.pathname),[user,setUser]=useState(null),[nav,setNav]=useState(null),[navCategory,setNavCategory]=useState('AI and automation'),[mobile,setMobile]=useState(false),[light,setLight]=useState(false),[active,setActive]=useState('Services'),[product,setProduct]=useState('Digital products'),[aiTab,setAiTab]=useState('Ask AI'),[growth,setGrowth]=useState(0),[language,setLanguage]=useState(false),[query,setQuery]=useState(''),[locale,setLocale]=useState({flag:'🇮🇳',code:'EN'}),[cookie,setCookie]=useState(()=>!localStorage.getItem('hostinger-cookie-choice')),[cookieSettings,setCookieSettings]=useState(false),[analytics,setAnalytics]=useState(false),[marketing,setMarketing]=useState(false),[modal,setModal]=useState(null),[plan,setPlan]=useState('Unlimited');
const navigate=path=>{history.pushState({},'',path);setRoute(path);window.scrollTo(0,0);setNav(null);setMobile(false)};
useEffect(()=>{const f=()=>setRoute(location.pathname);addEventListener('popstate',f);api('/auth/me').then(setUser).catch(()=>{});return()=>removeEventListener('popstate',f)},[]);
useEffect(()=>{if(route!=='/')return;let lenis,raf;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduced){lenis=new Lenis({duration:1.1,anchors:true,prevent:node=>!!node.closest('[data-lenis-prevent]')});const tick=t=>{lenis.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}const scroll=()=>setLight(scrollY>Math.min(innerHeight*.65,650));addEventListener('scroll',scroll,{passive:true});scroll();const ctx=gsap.context(()=>{if(!reduced){gsap.from('.hero-copy>*',{y:20,opacity:0,duration:.7,stagger:.07,ease:'power2.out'});const showcase=root.current?.querySelector('.waste-showcase');if(showcase){const naturalWidth=()=>{const parent=showcase.parentElement;const style=getComputedStyle(parent);return Math.min(innerWidth>=1700?1440:1250,parent.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight))};gsap.fromTo(showcase,{width:naturalWidth},{width:()=>naturalWidth()*(innerWidth<=700?.96:.86),ease:'none',scrollTrigger:{trigger:showcase,start:'bottom bottom',end:()=> 'bottom top+='+((document.querySelector('.site-header')?.offsetHeight||122)+35),scrub:.8,invalidateOnRefresh:true}});} gsap.utils.toArray('.motion-reveal').forEach(el=>gsap.from(el,{y:25,opacity:0,duration:.65,scrollTrigger:{trigger:el,start:'top 95%',once:true}}))}document.querySelectorAll('section[data-section]').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 40%',end:'bottom 40%',onEnter:()=>setActive(el.dataset.section),onEnterBack:()=>setActive(el.dataset.section)}));},root);return()=>{ctx.revert();lenis?.destroy();cancelAnimationFrame(raf);removeEventListener('scroll',scroll)}},[route]);
useEffect(()=>{if(!modal)return;const previous=document.activeElement;document.body.style.overflow='hidden';const timer=setTimeout(()=>document.querySelector('.modal button,.modal input')?.focus(),20);const key=e=>{if(e.key==='Escape')setModal(null);if(e.key==='Tab'){const elements=[...document.querySelectorAll('.modal button,.modal input,.modal select,.modal a,.modal iframe')].filter(el=>!el.disabled);if(e.shiftKey&&document.activeElement===elements[0]){e.preventDefault();elements.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===elements.at(-1)){e.preventDefault();elements[0]?.focus()}}};addEventListener('keydown',key);return()=>{clearTimeout(timer);document.body.style.overflow='';removeEventListener('keydown',key);previous?.focus()}},[modal]);
useEffect(()=>{const key=e=>{if(e.key==='Escape'){setNav(null);setLanguage(false);setMobile(false)}};addEventListener('keydown',key);return()=>removeEventListener('keydown',key)},[]);
const start=name=>{setPlan(name||'Unlimited');if(user)setModal('dashboard');else navigate('/register')};
const saveCookies=value=>{localStorage.setItem('hostinger-cookie-choice',JSON.stringify({value,analytics:value==='all'||(value==='custom'&&analytics),marketing:value==='all'||(value==='custom'&&marketing)}));setCookie(false);setCookieSettings(false)};
const pageLink=(label)=>'https://www.hostinger.com/in/'+({'Web hosting':'web-hosting','Shared hosting':'web-hosting','Hosting for WordPress':'wordpress-hosting','VPS hosting':'vps-hosting','Business email':'business-email','Cloud hosting':'cloud-hosting','Domains':'domain-name-search','Buy a domain':'domain-name-search','Privacy policy':'legal/privacy-policy','Terms of service':'legal/universal-terms-of-service-agreement','Contact us':'contacts','Ecommerce Website Builder':'ecommerce','Pricing':'pricing','Templates':'templates','About Hostinger':'about','Blog':'blog','Tutorials':'tutorials','Hostinger Reviews':'reviews'}[label]||label.toLowerCase().replace(/[^a-z0-9]+/g,'-'));
const servicePage=findServicePage(route);
if(servicePage)return <ServicePage key={servicePage.slug} service={servicePage} navigate={navigate} user={user} onAccount={()=>navigate('/login')}/>;
if(route==='/login'||route==='/register')return <AuthPage key={route} mode={route.slice(1)} navigate={navigate} onSuccess={u=>{setUser(u);navigate('/');setModal('dashboard')}}/>;
const communityRoute=route.replace(/\/$/,'');
const CommunityPage=({'/careers':CareersPage,'/news-articles':NewsPage,'/events':EventsPage,'/privacy-policy':PrivacyPage,'/sitemap':SitemapPage,'/kavach':KavachPage})[communityRoute];
if(CommunityPage)return <React.Suspense fallback={<div role="status" style={{minHeight:'70vh',display:'grid',placeItems:'center',color:'#a18ab4'}}>Loading Ananttattva…</div>}><CommunityPage navigate={navigate} user={user} onAccount={()=>navigate('/login')}/></React.Suspense>;
if(/^\/(?:blog\/)?why-msmes-should-join-sustainability-drive\/?$/.test(route))return <BlogArticlePage navigate={navigate} user={user} onAccount={()=>navigate('/login')}/>;
if(/^\/faqs?\/?$/.test(route))return <FaqPage navigate={navigate} user={user} onAccount={()=>navigate('/login')}/>;
if(/^\/blog\/?$/.test(route))return <BlogPage navigate={navigate} user={user} onAccount={()=>navigate('/login')}/>;
if(/^\/contact-us\/?$/.test(route))return <ContactPage navigate={navigate} user={user} onAccount={()=>navigate('/login')}/>;
if(/^\/clientele\/?$/.test(route))return <ClientelePage navigate={navigate} user={user} onAccount={()=>navigate('/login')}/>;
if(/^\/(?:about-us|abou-us)\/?$/.test(route))return <AboutPage navigate={navigate} user={user} onAccount={()=>{if(user){navigate('/');setModal('dashboard')}else navigate('/login')}}/>;
return <div ref={root} className="home-page"><SiteHeader light={true} user={user} onAccount={()=>user?setModal('dashboard'):navigate('/login')} onNavigate={navigate} currentPath="/"/>

<main><ServiceHero/>
<div className="subnav-wrap"><nav className="section-nav" aria-label="Page sections">{['Services','Clientele','Our approach','Our expertise','How it works','FAQ'].map(n=><a key={n} href={n==='Services'?'#advisory-services-showcase':n==='Our approach'?'#products':n==='Our expertise'?'#ai':'#'+n.toLowerCase().replaceAll(' ','-')} className={active===n?'active':''} onClick={()=>setActive(n)}>{n}</a>)}</nav></div>
{/* Advisory card section hidden as requested. */}
<Clientele/>
<SustainabilityProcess/>
<section className="stories-section" data-section="Products"><h2>Stories from businesses like<br/>yours</h2><VideoStories paused={modal?.type==='story'} onPlay={video=>setModal({type:'story',...video})}/><GoogleReviews/></section>
<BrandShowcase/>
<GettingStarted/>
<section id="faq" data-section="FAQ" className="faq-section section"><h2>Your sustainability questions, answered</h2><FaqAccordion items={sustainabilityFaqs}/></section>
</main><SiteFooter onNavigate={navigate} onCookies={()=>{setCookie(true);setCookieSettings(true)}}/>
{cookie&&<div className="cookie-banner" role="region" aria-label="Cookie consent"><h3>We care about your privacy</h3><p>This website uses cookies that are needed for the site to work properly and to get data on how you interact with it, as well as for marketing purposes. By accepting, you agree to store cookies on your device for ad targeting, personalization, and analytics as described in our <button onClick={()=>navigate('/privacy-policy')}>Cookie policy</button>.</p>{cookieSettings&&<div className="cookie-options"><label><input type="checkbox" checked disabled/>Essential cookies</label><label><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/>Analytics</label><label><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/>Marketing</label></div>}<div className="cookie-buttons"><button className="purple" onClick={()=>saveCookies('all')}>Accept all</button><button className="cookie-reject" onClick={()=>saveCookies('essential')}>Reject all</button><button onClick={()=>cookieSettings?saveCookies('custom'):setCookieSettings(true)}>{cookieSettings?'Save settings':'Cookie settings'}</button></div></div>}
{modal&&<div className="modal-backdrop" onClick={e=>{if(e.target===e.currentTarget)setModal(null)}}><div className={'modal '+(modal==='dashboard'?'wide':modal.type==='story'?'video-modal':'')} role="dialog" aria-modal="true" aria-label={modal==='dashboard'?'Your dashboard':modal.title||modal.name||'Cookie policy'} data-lenis-prevent><button className="modal-close" onClick={()=>setModal(null)} aria-label="Close dialog"><X/></button>{modal==='dashboard'?<Dashboard user={user} plan={plan} category={product} onLogout={async()=>{try{await api('/auth/logout',{})}finally{setUser(null);setModal(null)}}}/>:modal.type==='story'?<StoryVideoPlayer video={modal}/>:<><h2>Cookie policy</h2><p>This local recreation uses an essential login session cookie. Your cookie preference is saved on your device. Analytics and marketing services are not connected.</p><button className="purple" onClick={()=>{setModal(null);setCookieSettings(true)}}>Cookie settings</button></>}</div></div>}</div>
}
createRoot(document.getElementById('root')).render(<App/>);

