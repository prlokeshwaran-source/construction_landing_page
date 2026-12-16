import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { ArrowRight, Building2, Construction, Hammer, HardHat } from './ConstructionIcons.jsx';
import { useSiteContent } from '../data/siteContent.js';

const container = 'mx-auto max-w-7xl px-lg lg:px-2xl';
const heading = 'font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg lg:text-[42px]';
const services = [
  { Icon: Building2, category: 'Commercial', title: 'Commercial Construction', description: 'Grade-A office towers, retail hubs, and corporate campuses engineered for structural longevity.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85', alt: 'Modern commercial tower with a glass facade' },
  { Icon: HardHat, category: 'Residential', title: 'Residential Construction', description: 'High-rise apartments and bespoke residential communities built with refined architectural finishes.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85', alt: 'Contemporary residential architecture' },
  { Icon: Construction, category: 'Infrastructure', title: 'Infrastructure Development', description: 'Roads, bridges, and public infrastructure designed for dependable performance.', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85', alt: 'Large city infrastructure project' },
  { Icon: Hammer, category: 'Renovation', title: 'Renovation & Remodeling', description: 'Modern upgrades that improve functionality, efficiency, and long-term value.', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85', alt: 'Architectural renovation plans and materials' },
];
const projects = [
  ['Meridian Tech Park', 'Commercial', 'Chennai, India', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85', 'lg:col-span-7 lg:min-h-[420px]', 'A modern commercial campus planned for flexible workspaces, efficient building systems, and long-term growth.'],
  ['Verdant Heights Residences', 'Residential', 'Bengaluru, India', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85', 'lg:col-span-5 lg:min-h-[420px]', 'A residential community focused on thoughtful layouts, durable materials, and comfortable shared spaces.'],
  ['Coromandel Elevated Corridor', 'Infrastructure', 'Chennai, India', 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85', 'lg:col-span-6 lg:min-h-[340px]', 'An urban infrastructure project designed to improve traffic flow and connect growing neighborhoods.'],
  ['Sriperumbudur Logistics Hub', 'Industrial', 'Tamil Nadu, India', 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85', 'lg:col-span-6 lg:min-h-[340px]', 'A logistics and industrial facility designed to support dependable operations and future expansion.'],
];

function Eyebrow({ children, light = false }) {
  return <div className={`flex items-center gap-sm font-label text-[12px] font-semibold uppercase tracking-[1.8px] sm:text-[13px] lg:text-[14px] ${light ? 'text-accent' : 'text-on-surface'}`}>
    <span className="h-0.5 w-6 bg-accent" aria-hidden="true" />{children}
  </div>;
}

function CountUp({ value, suffix = '' }) {
  const [count, setCount] = useState(0);
  const element = useRef(null);

  useEffect(() => {
    let frame = 0;
    let observer;

    const startCounting = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCount(value);
        return;
      }

      let startTime;
      const duration = 1400;
      const tick = (time) => {
        if (startTime === undefined) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(Math.round(value * eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    if (!element.current || !('IntersectionObserver' in window)) {
      startCounting();
    } else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          startCounting();
        }
      }, { threshold: 0.6 });
      observer.observe(element.current);
    }

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={element}>{count}{suffix}</span>;
}

function Stat({ value, suffix, label }) {
  return <div className="flex flex-col gap-xs">
    <span className="font-display text-[24px] font-bold leading-tight tabular-nums text-primary md:text-[28px] lg:text-[32px]"><CountUp value={value} suffix={suffix} /></span>
    <span className="font-body text-[13px] leading-[1.5] text-on-surface-muted md:text-[14px]">{label}</span>
  </div>;
}

function ServiceCard({ Icon, category, title, description, image, alt }) {
  return <article className="service-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(7,29,54,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-[0_20px_45px_rgba(7,29,54,0.14)]">
    <div className="relative h-52 overflow-hidden bg-slate-200 sm:h-56">
      <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071D36]/65 via-transparent to-[#071D36]/10" />
      <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 font-label text-[11px] font-bold uppercase tracking-[1.2px] text-[#071D36] shadow-sm backdrop-blur-sm">{category}</span>
      <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/90 text-[#071D36] shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:bg-amber-400">
        <Icon size={20} aria-hidden="true" />
      </span>
    </div>
    <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
      <h3 className="font-headline text-[19px] font-bold leading-[1.3] text-[#071D36] sm:text-[20px]">{title}</h3>
      <p className="mt-3 flex-1 font-body text-[14px] leading-6 text-slate-600 sm:text-[15px]">{description}</p>
      <a href="/contact" className="group/link mt-6 inline-flex items-center gap-2 border-b border-amber-400/60 pb-1 font-label text-sm font-bold text-[#071D36] transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500">
        Learn more <ArrowRight size={16} className="transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden="true" />
      </a>
    </div>
  </article>;
}

export function Hero({ onQuote }) {
  return <section id="home" className="relative flex min-h-[620px] flex-col justify-between overflow-hidden bg-primary lg:min-h-[740px]">
    <img src="https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=2200&q=90" alt="Modern commercial building under construction at twilight" className="hero-image absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
    <div className={`relative z-10 my-auto w-full py-20 ${container}`}>
      <div className="hero-enter flex max-w-2xl flex-col gap-lg">
        <Eyebrow light>Building the future</Eyebrow>
        <h1 className="font-display text-[34px] font-bold leading-[1.1] tracking-tight text-on-primary md:text-[44px] lg:text-[56px]">We Build Spaces That Stand the Test of Time.</h1>
        <p className="max-w-prose font-body text-[16px] leading-[1.6] text-on-dark-muted md:text-[17px] lg:text-[18px]">From commercial developments to modern infrastructure, we deliver reliable construction solutions with precision, quality, and expertise.</p>
        <div className="flex flex-wrap gap-md pt-sm">
          <button onClick={onQuote} className="rounded bg-accent px-6 py-3 font-label text-[14px] font-semibold text-on-accent hover:opacity-90 md:text-[15px] lg:text-[16px]">Get a Quote</button>
        <a href="/projects" className="rounded border border-white/30 bg-primary/40 px-6 py-3 font-label text-[14px] font-semibold text-white hover:bg-surface-dark-elevated md:text-[15px] lg:text-[16px]">View Our Projects</a>
        </div>
      </div>
    </div>
    <div className="relative z-10 border-t border-outline-dark bg-primary/85">
      <div className={`${container} flex flex-wrap gap-x-2xl gap-y-sm py-md`}>
        {[[12, '+', 'Years Experience'], [250, '+', 'Projects'], [150, '+', 'Industry Professionals']].map(([value, suffix, label]) => <div key={label} className="flex items-center gap-sm"><strong className="font-mono text-mono-index text-accent"><CountUp value={value} suffix={suffix} /></strong><span className="font-body text-body-sm text-on-dark-muted">{label}</span></div>)}
      </div>
    </div>
  </section>;
}

export function Stats() {
  return <section aria-label="Company statistics" className="border-b border-outline bg-surface py-2xl lg:py-3xl">
    <div className={`${container} grid grid-cols-2 gap-y-xl lg:grid-cols-4 lg:divide-x lg:divide-outline`}>
      {[[12, '+', 'Years Experience'], [250, '+', 'Projects Completed'], [150, '+', 'Industry Professionals'], [98, '%', 'Client Satisfaction']].map(([value, suffix, label]) => <div key={label} className="lg:px-xl first:lg:pl-0"><Stat value={value} suffix={suffix} label={label} /></div>)}
    </div>
  </section>;
}

export function About() {
  const { about } = useSiteContent();
  return <section id="about" className="bg-surface py-section-y-mobile lg:py-section-y">
    <div className={`${container} grid items-center gap-2xl lg:grid-cols-2`}>
      <Reveal><img src={about.image} alt="Construction crew working on a large building project" className="h-[360px] w-full rounded-md border border-outline object-cover lg:h-[460px]" /></Reveal>
      <Reveal delay={100}><div className="flex flex-col gap-lg">
        <Eyebrow>About our company</Eyebrow>
        <h2 className={heading}>{about.heading}</h2>
        <p className="font-body text-[15px] leading-[1.6] text-on-surface-muted md:text-[16px] lg:text-[17px]">{about.description}</p>
        <ul className="flex flex-col gap-md">
          {about.highlights.map((item) => <li key={item} className="flex items-center gap-md"><span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-accent" aria-hidden="true">âœ“</span><span className="font-title text-title-md">{item}</span></li>)}
        </ul>
        <a href="/services" className="self-start rounded bg-primary px-6 py-3 font-label text-label-lg text-white hover:bg-surface-dark-elevated">Learn More</a>
      </div></Reveal>
    </div>
  </section>;
}

export function Services() {
  const { services: contentServices } = useSiteContent();
  return <section id="services" className="border-y border-slate-200 bg-[#F1F5F9] py-section-y-mobile lg:py-section-y">
    <div className={`${container} flex flex-col gap-2xl`}>
      <Reveal><div className="flex max-w-2xl flex-col gap-md"><Eyebrow>Our services</Eyebrow><h2 className={heading}>Construction Solutions Built Around Your Needs</h2><p className="font-body text-[15px] leading-[1.6] text-on-surface-muted md:text-[16px] lg:text-[17px]">From planning to completion, we provide end-to-end construction services.</p></div></Reveal>
      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">{contentServices.map((service, index) => <Reveal key={`${service.title}-${index}`} delay={index * 85} className="h-full"><ServiceCard {...service} Icon={service.category === 'Residential' ? HardHat : service.category === 'Infrastructure' ? Construction : service.category === 'Renovation' ? Hammer : Building2} /></Reveal>)}</div>
    </div>
  </section>;
}

export function Projects() {
  const { projects: contentProjects } = useSiteContent();
  return <section id="projects" className="bg-surface py-section-y-mobile lg:py-section-y">
    <div className={`${container} flex flex-col gap-2xl`}>
      <Reveal><div className="flex flex-col justify-between gap-md md:flex-row md:items-end"><div className="flex max-w-2xl flex-col gap-md"><Eyebrow>Featured work</Eyebrow><h1 className={heading}>Projects That Shape Communities</h1><p className="font-body text-[15px] leading-[1.6] text-on-surface-muted md:text-[16px] lg:text-[17px]">Explore a selection of projects built with care, precision, and purpose.</p></div></div></Reveal>
      <Reveal className="grid grid-cols-1 gap-lg lg:grid-cols-12">
        {contentProjects.map((project, index) => {
          const { name, type, location: place, image } = project;
          const size = index === 0 ? 'lg:col-span-7 lg:min-h-[420px]' : index === 1 ? 'lg:col-span-5 lg:min-h-[420px]' : 'lg:col-span-6 lg:min-h-[340px]';
          const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          return <a href={`/projects/${slug}`} key={slug} aria-label={`View details for ${name}`} className={`project-card group relative block min-h-[300px] overflow-hidden rounded-md bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent ${size}`}>
            <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-image-zoom group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
            <div className="pointer-events-none relative flex h-full min-h-[300px] flex-col justify-end gap-xs p-xl"><span className="font-label text-label-eyebrow uppercase text-accent">{type}</span><span role="heading" aria-level="2" className="font-headline text-[18px] font-semibold leading-[1.25] text-white md:text-[20px] lg:text-[22px]">{name}</span><span className="font-body text-body-sm text-on-dark-muted">{place}</span></div>
          </a>;
        })}
      </Reveal>
    </div>
  </section>;
}

export function ProjectDetail({ slug, onQuote }) {
  const { projects: contentProjects } = useSiteContent();
  const project = contentProjects.find((item) => item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === slug);
  if (!project) return <section className="mx-auto max-w-7xl px-lg py-3xl text-center"><h1 className={heading}>Project not found</h1><a href="/projects" className="mt-5 inline-block text-secondary-blue underline">Back to all projects</a></section>;

  const { name, type, location: place, image, description } = project;
  return <section className="bg-surface py-section-y-mobile lg:py-section-y">
    <div className={`${container} flex flex-col gap-xl`}>
      <a href="/projects" className="self-start font-label text-label-md font-semibold text-secondary-blue hover:underline">â† All projects</a>
      <Reveal><article className="grid overflow-hidden rounded-xl border border-outline bg-white shadow-lg md:grid-cols-2">
        <div className="relative min-h-[280px] bg-primary md:min-h-[480px]"><img src={image} alt={`${name} construction project`} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" /></div>
        <div className="flex flex-col justify-center gap-lg p-6 sm:p-10">
          <Eyebrow>{type}</Eyebrow>
          <h1 className={heading}>{name}</h1>
          <p className="font-label text-label-md text-on-surface-muted">{place}</p>
          <p className="font-body text-body-md leading-relaxed text-on-surface-body">{description}</p>
          <button type="button" onClick={onQuote} className="mt-2 self-start rounded bg-accent px-6 py-3 font-label text-label-md font-semibold text-on-accent transition hover:-translate-y-0.5">Discuss a similar project</button>
        </div>
      </article></Reveal>
    </div>
  </section>;
}

export function WhyUs() {
  const points = [
    ['Proven Experience', 'Years of experience delivering complex construction projects.'],
    ['Quality First', 'High-quality materials, engineering, and workmanship.'],
    ['Safety & Compliance', 'Strict safety standards throughout every project.'],
    ['On-Time Delivery', 'Reliable project management and transparent timelines.'],
  ];
  return <section className="bg-primary py-section-y-mobile text-white lg:py-section-y">
    <div className={`${container} flex flex-col gap-2xl`}>
      <div className="flex max-w-xl flex-col gap-md"><Eyebrow light>Why choose us</Eyebrow><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg lg:text-[42px]">Why Clients Choose Us</h2></div>
      <div className="grid gap-xl sm:grid-cols-2 lg:grid-cols-4">{points.map(([title, copy], index) => <article key={title} className="flex flex-col gap-md border-t border-outline-dark pt-lg"><span className="font-mono text-headline-md text-accent">0{index + 1}</span><h3 className="font-title text-[16px] font-semibold leading-[1.3] md:text-[17px] lg:text-[18px]">{title}</h3><p className="font-body text-body-sm text-on-dark-muted">{copy}</p></article>)}</div>
    </div>
  </section>;
}

export function Contact({ onQuote }) {
  const { contact } = useSiteContent();
  return <section id="contact" className="bg-surface-secondary py-section-y-mobile lg:py-section-y">
    <div className={`${container} flex flex-col gap-3xl`}>
      <Reveal><div className="mx-auto flex max-w-4xl flex-col items-center gap-lg text-center"><span className="text-5xl text-primary" aria-hidden="true"></span><blockquote className="font-headline text-[18px] font-semibold leading-[1.3] text-on-surface md:text-[20px] lg:text-[22px]">From planning to completion, the team delivered exceptional quality, communication, and professionalism.</blockquote><div><p className="font-title text-title-md">Rajesh Subramanian</p><p className="font-body text-body-sm text-on-surface-muted">Director of Real Estate, Meridian Group</p></div></div></Reveal>
      <Reveal><div className="flex flex-col justify-between gap-xl rounded-md border-t-4 border-accent bg-primary p-xl lg:flex-row lg:items-center lg:p-3xl">
        <div className="flex max-w-xl flex-col gap-sm"><Eyebrow light>Ready to start your project?</Eyebrow><h2 className="font-headline text-[28px] font-bold leading-[1.15] text-white md:text-[34px] lg:text-[40px]">Ready to Start Your Next Project?</h2><p className="font-body text-body-md text-on-dark-muted">Let's turn your vision into a structure built to last.</p></div>
        <div className="flex flex-wrap gap-md"><button onClick={onQuote} className="rounded bg-accent px-6 py-3 font-label text-label-lg text-on-accent">Get a Free Quote â†’</button><a href={`mailto:${contact.email}`} className="rounded border border-white/30 px-6 py-3 font-label text-label-lg text-white">Contact Our Team</a></div>
      </div></Reveal>
    </div>
  </section>;
}
