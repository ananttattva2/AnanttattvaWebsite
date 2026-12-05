import React, {lazy, Suspense, useEffect, useRef, useState} from 'react';
const OfficeGlobe = lazy(() => import('./OfficeGlobe'));

export function ContactJourneyGlobe({office,onSelect}) {
  const moving = useRef(null);
  const travelProgress = useRef(1);
  const [docked,setDocked]=useState(false);
  useEffect(() => {
    const element = moving.current, main = element.closest('main');
    const anchors = ['.ct-hero-globe-anchor','.ct-enquiry-globe-anchor','.ct-office-globe-anchor'].map(selector=>main.querySelector(selector));
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let stops=[], frame, lastScroll=-1, wasDocked=false;
    const measure=()=>{
      const mainTop=main.getBoundingClientRect().top+scrollY;
      stops=anchors.map((anchor,index)=>{
        const box=anchor.getBoundingClientRect();
        const width=Math.min(box.width,560);
        return {x:box.left+(box.width-width)/2-main.getBoundingClientRect().left,y:box.top+scrollY-mainTop,width,scroll:index===0?0:box.top+scrollY-innerHeight*.23};
      });
      lastScroll=-1;
    };
    const draw=()=>{
      frame=requestAnimationFrame(draw);
      if(lastScroll===scrollY||!stops.length)return;
      lastScroll=scrollY;
      let segment=scrollY<stops[1].scroll?0:1;
      const a=stops[segment],b=stops[segment+1];
      let t=Math.max(0,Math.min(1,(scrollY-a.scroll)/Math.max(1,b.scroll-a.scroll)));
      t=t*t*(3-2*t);
      if(motion.matches)t=t<.5?0:1;
      const mix=(x,y)=>x+(y-x)*t;
      const x=mix(a.x,b.x),y=mix(a.y,b.y),scale=mix(a.width,b.width)/560;
      const opacity=segment===0?mix(1,.14):mix(.14,1);
      const nextDocked=segment===1 && t>=.97;
      // Disperse before arrival; the white card belongs only to the office dock.
      const panel=nextDocked?1:0;
      const scatter=Math.max(0,Math.min(1,(t-.05)/.3));
      travelProgress.current=segment===0?1:1-scatter*scatter*(3-2*scatter);
      element.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale})`;
      element.style.opacity=opacity;
      element.style.setProperty('--journey-panel',panel);
      element.style.pointerEvents=panel>.95?'auto':'none';
      element.inert=panel<=.95;
      if(nextDocked!==wasDocked){wasDocked=nextDocked;setDocked(nextDocked);}
    };
    const observer=new ResizeObserver(measure);anchors.forEach(anchor=>observer.observe(anchor));
    window.addEventListener('resize',measure);motion.addEventListener('change',measure);measure();frame=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',measure);motion.removeEventListener('change',measure);};
  },[]);
  return <div className="ct-journey-globe" ref={moving}><Suspense fallback={null}><OfficeGlobe office={office} onSelect={onSelect} assemblyAtDock={docked} travelProgress={travelProgress}/></Suspense></div>;
}
