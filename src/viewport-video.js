// Start the film only when enough of the player is visible; respect manual pauses.
export function attachViewportPlayback(video,{Observer=globalThis.IntersectionObserver,page=globalThis.document}={}){
 let inView=false,manuallyPaused=false,ignoredPauses=0,disposed=false;
 const pause=()=>{if(!video.paused){ignoredPauses++;video.pause()}};
 const sync=()=>{if(disposed)return;if(!inView||page.hidden){pause();return}if(manuallyPaused||!video.paused)return;const attempt=video.play();attempt?.then(()=>{if(disposed||!inView||page.hidden)pause()}).catch(()=>{})};
 const onPause=()=>{if(ignoredPauses){ignoredPauses--;return}if(inView&&!page.hidden)manuallyPaused=true};
 const onPlay=()=>{if(!inView||page.hidden){pause();return}manuallyPaused=false};
 video.addEventListener('pause',onPause);video.addEventListener('play',onPlay);page.addEventListener('visibilitychange',sync);
 const observer=new Observer(entries=>{const entry=entries[0];inView=entry.isIntersecting&&entry.intersectionRatio>=.45;sync()},{threshold:[0,.45]});
 observer.observe(video);
 return()=>{disposed=true;observer.disconnect();page.removeEventListener('visibilitychange',sync);video.removeEventListener('pause',onPause);video.removeEventListener('play',onPlay);video.pause()};
}
