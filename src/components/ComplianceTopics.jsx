import React, {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';

export function ComplianceTopics({areas, label = "Compliance advisory services"}) {
  const [active, setActive] = useState(null);

  return (
    <section className="compliance-hover-services" id="service-scope" aria-label={label}>
      <div className="compliance-hover-list" onMouseLeave={() => setActive(null)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}>
        {areas.map((area, index) => (
          <a key={area.title} className={'compliance-hover-row' + (active === index ? ' is-active' : '')} href="#quick-enquiry" onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
            <span className="compliance-hover-index">{String(index + 1).padStart(2, '0')}</span>
            <h2>{area.title}</h2>
            <ArrowUpRight size={27} aria-hidden="true"/>
            <img className="compliance-mobile-art" src={area.image} alt="" width="180" height="180" loading="lazy"/>
          </a>
        ))}
        <div className={'compliance-hover-preview' + (active !== null ? ' is-visible' : '')} aria-hidden="true">
          {areas.map((area, index) => (
            <div key={area.title} className={'compliance-preview-panel' + (active === index ? ' is-active' : '')}>
              <div className="compliance-preview-art"><img src={area.image} alt="" width="600" height="600" loading="lazy"/></div>
              <div className="compliance-preview-copy"><h3>{area.title}</h3><p>{area.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
