import React, {useEffect, useState} from 'react';
import {Pause, Play} from 'lucide-react';
import './hero-messages.css';

export const heroMessages = [
  {
    lead: 'Sustainability and Circular Economy Market Creators',
    description: 'From compliance to circularity, we deliver end-to-end solutions that power your environmental goals.',
    image: '/assets/home-hero/earthrise.png',
  },
  {
    lead: 'Rooted in Values. Driven by Purpose.',
    description: 'Inspired by the five elements, Anant Tattva leads India’s transition to responsible waste and EPR management.',
    image: '/assets/home-hero/earth-balance.png',
  },
  {
    lead: 'We Don’t Talk,',
    accent: 'We Deliver.',
    description: 'From compliance strategy to execution, we turn sustainability goals into measurable action with practical, business-ready delivery.',
    image: '/assets/home-hero/sustainability-delivery.jpg',
    theme: 'delivery',
  },
];

export function HeroMessages({renderActions}) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setPaused(media.matches);
    const visibility = () => setVisible(!document.hidden);

    preference();
    visibility();
    media.addEventListener('change', preference);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused) return;
    const timer = setTimeout(() => {
      setActive(index => (index + 1) % heroMessages.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [active, visible, paused]);

  const isDelivery = heroMessages[active].theme === 'delivery';

  return (
    <div className={isDelivery ? 'hero-messages hero-messages-delivery' : 'hero-messages'} role="region" aria-roledescription="carousel" aria-label="Our sustainability commitments">
      <div className="hero-message-images" aria-hidden="true">
        {heroMessages.map((message, index) => (
          <img
            key={message.image}
            className={[message.theme, index === active && 'is-active'].filter(Boolean).join(' ')}
            src={message.image}
            alt=""
            fetchPriority={index === 0 ? 'high' : undefined}
          />
        ))}
      </div>
      <div className="hero-message-panels" aria-live={paused ? 'polite' : 'off'}>
        {heroMessages.map((message, index) => {
          const current = index === active;
          const Heading = current ? 'h1' : 'div';
          const isDeliveryPanel = message.theme === 'delivery';
          return (
            <div className={['hero-message-panel', message.theme, current && 'is-active'].filter(Boolean).join(' ')} key={message.lead} aria-hidden={!current}>
              {isDeliveryPanel && <span className="hero-delivery-eyebrow">Sustainability delivery</span>}
              <Heading id={current ? 'service-hero-title' : undefined} className="hero-message-heading">{message.accent
                ? <>{message.lead}{' '}<span>{message.accent}</span></>
                : message.lead}</Heading>
              <p>{message.description}</p>
            </div>
          );
        })}
      </div>
      {renderActions(isDelivery)}
      <div className="hero-message-controls">
        {heroMessages.map((message, index) => (
          <button
            type="button"
            key={message.lead}
            className={index === active ? 'hero-message-dot is-active' : 'hero-message-dot'}
            aria-label={'Show slide ' + (index + 1)}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => {
              setActive(index);
              setPaused(true);
            }}
          />
        ))}
        <button type="button" className="hero-message-toggle" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
    </div>
  );
}
