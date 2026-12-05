import React,{useState,useId} from 'react';
// Adapted from Vengeance UI faq-accordion: public/r/faq-accordion.json.
// Original layout simplified to match the supplied Hostinger reference.
export function FaqAccordion({items,className='',initialIndex=null,onChange}){
 const [activeIndex,setActiveIndex]=useState(initialIndex);const id=useId();
 return <div className={'faq-accordion '+className}><ul>{items.map((item,index)=>{const open=activeIndex===index;return <li key={item.question}><button id={`${id}-button-${index}`} aria-expanded={open} aria-controls={`${id}-${index}`} onClick={()=>{setActiveIndex(open?null:index);onChange?.(open?null:index)}}><span>{item.question}</span><span className="faq-sign">{open?'−':'+'}</span></button><div id={`${id}-${index}`} role="region" aria-labelledby={`${id}-button-${index}`} aria-hidden={!open} className={'faq-answer '+(open?'expanded':'')}><div><p>{item.answer}</p></div></div></li>})}</ul></div>
}
