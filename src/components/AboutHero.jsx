import React, {useEffect, useState} from 'react';
import {ArrowRight, ArrowUpRight, Pause, Play} from 'lucide-react';
import './about-hero.css';

const slides = [
  {
    title: 'Transforming waste.',
    accent: 'Creating value.',
    description: 'An infinite balance of elements for a sustainable future.',
    image: '/assets/about/recycling-valley.jpg',
  },
  {
    title: 'Driving sustainability.',
    accent: 'Building impact.',
    description: 'Rooted in purpose, we help shape a cleaner, greener future.',
    image: '/assets/about/sustainability-impact.jpg',
  },
];

export function AboutHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [canRotate, setCanRotate] = useState(false);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanRotate(!motion.matches && !document.hidden);
    update();
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (paused || !canRotate) return;
    const timer = setTimeout(() => setActive(index => (index + 1) % slides.length), 5000);
    return () => clearTimeout(timer);
  }, [active, paused, canRotate]);

  return (
    <section className={'about-hero' + (active === 1 ? ' is-impact' : '')} aria-label="About Ananttattva" aria-roledescription="carousel" style={{position: 'relative', isolation: 'isolate', overflow: 'hidden'}}>
      {slides.map((slide, index) => (
        <div className={'about-hero-image' + (index === active ? ' is-active' : '')} key={slide.image} aria-hidden="true" style={{position: 'absolute', inset: 0, opacity: index === active ? 1 : 0, pointerEvents: 'none'}}>
          <img style={{width: '100%', height: '100%', objectFit: 'cover'}} src={slide.image} alt="" fetchPriority={index === 0 ? 'high' : undefined}/>
        </div>
      ))}
      <div className="about-hero-copy">
        <div className="about-eyebrow">ABOUT US · ANANTTATTVA</div>
        <div style={{display: 'grid'}} className="about-hero-slides" aria-live={paused || !canRotate ? 'polite' : 'off'}>
          {slides.map((slide, index) => {
            const current = index === active;
            const Heading = current ? 'h1' : 'div';
            return (
              <div className={'about-hero-slide' + (current ? ' is-active' : '')} key={slide.title} aria-hidden={!current} style={{gridArea: '1 / 1', visibility: current ? 'visible' : 'hidden', opacity: current ? 1 : 0}}>
                <Heading className="about-hero-heading">{slide.title}<br/><span className="about-hero-impact">{slide.accent}</span></Heading>
                <p>Policy. Compliance. Circular economy.<br/> {slide.description}</p>
              </div>
            );
          })}
        </div>
        <div className="about-hero-actions">
          <a className="about-story-link" href="#our-story">Discover our story <ArrowRight size={18} aria-hidden="true"/></a>
          <a className="about-quiet-link" href="#leadership">Meet our leadership <ArrowUpRight size={18} aria-hidden="true"/></a>
        </div>
        <div className="about-hero-controls about-hero-controls-hidden">
          {slides.map((slide, index) => (
            <button type="button" key={slide.title} aria-label={'Show slide ' + (index + 1)} aria-current={active === index ? 'true' : undefined} onClick={() => {
              setActive(index);
              setPaused(true);
            }}/>
          ))}
          {canRotate && <button type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}
          </button>}
        </div>
      </div>
    </section>
  );
}
