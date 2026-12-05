// Continuous client-logo positions on a symmetric arch. Phase advances one logo every 3s.
export function getClientArcPosition(index,phase,count,width){
 const base=width<=600?132:Math.min(236,Math.max(164,width*.125));
 // Reserve space for the largest neighbouring cards, including between slides.
 // Scaling the tiles must never consume the gap at the top of the arch.
 const step=base*1.02;
 const distance=((index-phase+count/2)%count+count)%count-count/2;
 const depth=Math.abs(distance);
 const scale=.45+.55*Math.exp(-depth*.37);
 return {x:width/2+distance*step,y:base*.54+20+base*.78*(1-Math.exp(-depth*.5)),size:base,scale,distance,visible:Math.abs(distance*step)<width/2+base,zIndex:Math.round(100-depth*10)};
}
