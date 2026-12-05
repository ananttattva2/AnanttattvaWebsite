import React,{useEffect,useRef} from 'react';
import {attachViewportPlayback} from '../viewport-video';
import './inline-film.css';
export function InlineFilm({src,title}){const ref=useRef(null);useEffect(()=>attachViewportPlayback(ref.current),[src]);return <div className="inline-film"><video ref={ref} controls muted loop playsInline preload="metadata" aria-label={title}><source src={src} type="video/mp4"/>Your browser does not support this video. <a href={src}>Watch {title}</a>.</video></div>}
