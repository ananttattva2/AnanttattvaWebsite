import React,{useEffect,useRef,useState} from 'react';
export function CountUp({value,suffix='',duration=1600}){
 const ref=useRef(null);const [display,setDisplay]=useState(value);
 useEffect(()=>{const element=ref.current;if(matchMedia('(prefers-reduced-motion: reduce)').matches){setDisplay(value);return}let frame=0;const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;observer.disconnect();setDisplay(0);let start;const tick=time=>{if(start===undefined)start=time;const progress=Math.min((time-start)/duration,1);setDisplay(Math.round(value*(1-Math.pow(1-progress,3))));if(progress<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)},{threshold:.35});observer.observe(element);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[value,duration]);
 return <span ref={ref} className="count-up" aria-label={value.toLocaleString('en-IN')+suffix}><span aria-hidden="true">{display.toLocaleString('en-IN')}{suffix}</span></span>
}
