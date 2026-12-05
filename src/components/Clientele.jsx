import React,{useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react';
import {clientLogos} from '../client-logos';
import {getClientArcPosition} from '../client-arc';
import './clientele.css';
export function Clientele(){
 const [paused,setPaused]=useState(false);
 const stage=useRef(null);const cards=useRef([]);const phase=useRef(0);
 const state=useRef({paused:false,hovered:false,focused:false,visible:true,reduced:false,width:1200});
 useEffect(()=>{state.current.paused=paused},[paused]);
 useEffect(()=>{
  const element=stage.current;let frame,last=0;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const preference=()=>{state.current.reduced=media.matches};preference();
  const resize=new ResizeObserver(entries=>{state.current.width=entries[0].contentRect.width});resize.observe(element);
  const observer=new IntersectionObserver(entries=>{state.current.visible=entries[0].isIntersecting});observer.observe(element);
  const visibility=()=>{last=0};document.addEventListener('visibilitychange',visibility);
  media.addEventListener('change',preference);
  const tick=time=>{
   const s=state.current;const elapsed=last?Math.min(time-last,80):0;last=time;
   if(!s.paused&&!s.hovered&&!s.focused&&!s.reduced&&s.visible&&!document.hidden)phase.current=(phase.current+elapsed/3000)%clientLogos.length;
   cards.current.forEach((card,index)=>{if(!card)return;const p=getClientArcPosition(index,phase.current,clientLogos.length,s.width);if(card.dataset.visible!==String(p.visible)){card.style.visibility=p.visible?'visible':'hidden';card.setAttribute('aria-hidden',p.visible?'false':'true');card.dataset.visible=String(p.visible)}if(!p.visible)return;card.style.width=p.size+'px';card.style.height=p.size+'px';card.style.zIndex=p.zIndex;card.style.transform='translate3d('+p.x+'px,'+p.y+'px,0) translate(-50%,-50%) scale('+p.scale+')';});
   frame=requestAnimationFrame(tick);
  };frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();media.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility)};
 },[]);
 const move=direction=>{phase.current=(phase.current+direction+clientLogos.length)%clientLogos.length;setPaused(true)};
 return <section id="clientele" data-section="Clientele" className="clientele-section section" aria-labelledby="clientele-heading">
  <div className="client-arc-stage" ref={stage} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Client logos on a curved carousel. Hover or focus to pause. Use arrow keys to change clients." onMouseEnter={()=>{state.current.hovered=true}} onMouseLeave={()=>{state.current.hovered=false}} onFocusCapture={()=>{state.current.focused=true}} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))state.current.focused=false}} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1)}}}>
   <div className="client-arc-glow" aria-hidden="true"/>
   {clientLogos.map((logo,index)=>{const p=getClientArcPosition(index,0,clientLogos.length,1200);return <div className="client-logo-card" ref={el=>{cards.current[index]=el}} key={logo.src} aria-hidden={!p.visible} style={{width:p.size,height:p.size,visibility:p.visible?'visible':'hidden',zIndex:p.zIndex,transform:'translate3d('+p.x+'px,'+p.y+'px,0) translate(-50%,-50%) scale('+p.scale+')'}}><img src={logo.src} alt={logo.number===1?'Panasonic':logo.alt} width="500" height="500" loading="eager" decoding="async"/></div>})}
  </div>
  <div className="client-animation-controls"><div className="client-arc-buttons"><button aria-label="Previous client" onClick={()=>move(-1)}><ChevronLeft size={16}/></button><button aria-label="Next client" onClick={()=>move(1)}><ChevronRight size={16}/></button></div></div>
  <div className="clientele-copy motion-reveal"><h2 id="clientele-heading">Our clients.<br/><span>A more sustainable future.</span></h2><p>Working together towards responsible business and a circular economy.</p><a href="/clientele" className="purple">Explore our clientele <ArrowUpRight size={17}/></a></div>
 </section>
}
