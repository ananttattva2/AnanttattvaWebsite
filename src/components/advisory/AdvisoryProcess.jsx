import React, {useEffect, useRef} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import './advisory-process.css';

const steps = [
  {title: 'Understand', text: 'Start with your activities, priorities and available records.'},
  {title: 'Plan', text: 'Agree the scope, responsibilities and practical next steps.'},
  {title: 'Implement', text: 'Bring the right people, processes and information together.'},
  {title: 'Improve', text: 'Review progress, address gaps and refine the approach.'},
];

function ProcessStep({step, index}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target: ref, offset: ['start 78%', 'start 50%']});
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [35, 0]);

  return (
    <div className="advisory-process-step-slot" ref={ref}>
      <motion.div className="advisory-process-step" style={reduced ? {} : {opacity, y}}>
        <span>0{index + 1}</span>
        <div><h3>{step.title}</h3><p>{step.text}</p></div>
      </motion.div>
    </div>
  );
}

export function AdvisoryProcess({service}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target: ref, offset: ['start 70%', 'end 70%']});
  useEffect(() => {
    const node = ref.current;
    const page = node.closest('.service-page');
    const header = page?.querySelector('.site-header');
    const navigation = page?.querySelector('.sp-service-switcher');
    const update = () => {
      const offset = (header?.getBoundingClientRect().height || 0) + (navigation?.getBoundingClientRect().height || 0) + 24;
      node.style.setProperty('--process-sticky-top', offset + 'px');
    };
    const observer = new ResizeObserver(update);
    if (header) observer.observe(header);
    if (navigation) observer.observe(navigation);
    update();
    return () => observer.disconnect();
  }, []);
  const image = service.slug === 'compliance-risk-management-advisory'
    ? '/assets/services/compliance-overview.jpg'
    : '/assets/services/' + service.photo + '.jpg';

  return (
    <section className="advisory-process" ref={ref} aria-labelledby="advisory-process-title">
      <div className="advisory-process-inner">
        <div className="advisory-process-intro">
          <span className="advisory-process-eyebrow">FROM INTENT TO ACTION</span>
          <h2 id="advisory-process-title">A clear plan.<br/><span>Progress together.</span></h2>
          <p>{service.caption}</p>
          <a href="#quick-enquiry">Find your starting point <ArrowUpRight size={17}/></a>
          <div className="advisory-process-image"><img src={image} alt={service.name + ' in practice'} width="800" height="450" loading="lazy"/></div>
        </div>
        <div className="advisory-process-steps">
          <motion.div className="advisory-process-line" style={{scaleY: reduced ? 1 : scrollYProgress}}/>
          {steps.map((step, index) => <ProcessStep key={step.title} step={step} index={index}/>)}
        </div>
      </div>
    </section>
  );
}
