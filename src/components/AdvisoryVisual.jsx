import React from 'react';
// All advisory galleries use locally generated, photorealistic transparent images.
export function AdvisoryVisual({item}){
 return <img src={item.image} alt={item.title+' — realistic advisory illustration'} width="600" height="600" decoding="async"/>;
}
