import {useEffect} from 'react';
import Lenis from 'lenis';
export function useSmoothPageScroll() {
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');let lenis,frame;
    const configure=()=>{cancelAnimationFrame(frame);lenis?.destroy();if(motion.matches)return;lenis=new Lenis({duration:1.1,anchors:true,prevent:node=>!!node.closest('[data-lenis-prevent]')});const tick=time=>{lenis.raf(time);frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);};
    configure();motion.addEventListener('change',configure);
    return()=>{motion.removeEventListener('change',configure);cancelAnimationFrame(frame);lenis?.destroy();};
  },[]);
}
