
import React, { useEffect, useRef } from 'react';
import {
  ShieldCheck,
  HardHat,
  Clock3,
  Building2,
  ArrowRight,
  ImageIcon,
} from './ConstructionIcons.jsx';

const highlights = [
  {
    Icon: ShieldCheck,
    title: 'Quality',
    subtitle: 'Assurance',
  },
  {
    Icon: HardHat,
    title: 'Expert',
    subtitle: 'Team',
  },
  {
    Icon: Clock3,
    title: 'On-Time',
    subtitle: 'Delivery',
  },
  {
    Icon: Building2,
    title: 'Innovative',
    subtitle: 'Solutions',
  },
];

export default function Hero({
  onQuote,
  backgroundImage = 'https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=2200&q=90',
}) {
  const backgroundVideo = useRef(null);

  useEffect(() => {
    const video = backgroundVideo.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    video.play().catch(() => {});
    return () => video.pause();
  }, []);

  return (
    <section
      id="home"
      className="relative isolate min-h-[680px] overflow-hidden bg-[#071D36] text-white lg:min-h-[780px]"
    >
      {/* Video background with a still-image fallback */}
      {backgroundImage && (
        <div className="absolute inset-0 -z-20 overflow-hidden bg-cover bg-center">
          <img src={backgroundImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <video ref={backgroundVideo} muted loop playsInline preload="metadata" poster={backgroundImage} aria-hidden="true" className="absolute inset-0 h-full w-full object-cover">
            <source src="https://videos.pexels.com/video-files/1197802/1197802-hd_1920_1080_25fps.mp4" type="video/mp4" />
          </video>
        </div>
      )}

      {/* Background overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06182E] via-[#071D36]/95 to-[#071D36]/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071D36]/70 via-transparent to-[#071D36]/10" />

      {/* Decorative background shapes */}
      <div className="pointer-events-none absolute right-[25%] top-0 -z-10 h-full w-px rotate-[42deg] bg-white/10" />
      <div className="pointer-events-none absolute right-[35%] top-0 -z-10 h-full w-px rotate-[42deg] bg-white/5" />

      {/* Main content */}
      <div className="mx-auto flex min-h-[680px] max-w-7xl flex-col justify-center px-6 pb-16 pt-20 lg:min-h-[780px] lg:px-10 lg:pb-24">

        <div className="max-w-4xl">

          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-1 w-14 rounded-full bg-amber-500" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-amber-400 sm:text-sm">
              Building the Future
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            We Build Spaces That

            <span className="mt-1 block text-amber-500">
              Stand the Test of Time.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            From commercial developments to modern infrastructure,
            we deliver reliable construction solutions with precision,
            quality, and expertise.
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <button
              type="button"
              onClick={() => onQuote?.()}
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-amber-500 px-8 py-4 text-base font-bold text-[#071D36] shadow-xl shadow-amber-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-amber-500/40"
            >
              Get a Quote

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <a
              href="/projects"
              className="group inline-flex items-center justify-center gap-3 rounded-xl border border-white/60 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-500 hover:text-[#071D36]"
            >
              View Our Projects

              <ImageIcon
                size={20}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </a>

          </div>

          {/* Highlights */}
          <div className="mt-16 grid max-w-4xl grid-cols-2 gap-y-7 sm:grid-cols-4 lg:mt-20">

            {highlights.map(({ Icon, title, subtitle }, index) => (
              <div
                key={title}
                className={`flex items-center gap-3 sm:px-4 ${
                  index !== 0 ? 'sm:border-l sm:border-white/40' : ''
                }`}
              >
                <Icon
                  size={35}
                  strokeWidth={1.7}
                  className="shrink-0 text-amber-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    {title}
                  </p>

                  <p className="text-sm text-slate-300">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Bottom corner accent */}
      <div className="absolute bottom-0 left-0 h-1.5 w-40 -skew-x-[40deg] origin-bottom-left bg-amber-500 sm:w-64" />

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          #home > div:nth-of-type(4) {
            animation: heroContent 0.9s ease-out both;
          }
        }

        @keyframes heroContent {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #home * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
