import { useEffect, useState } from 'react';
import { User } from './ConstructionIcons.jsx';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Products', '/products'],
  ['Contact', '/contact'],
];

export function Brand({ footer = false }) {
  return <a href="/" aria-label="ApexStruct home" className="group flex shrink-0 items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500">
    <span className={`relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl shadow-sm transition duration-300 group-hover:-rotate-3 group-hover:shadow-md ${footer ? 'bg-slate-800' : 'bg-[#071D36]'}`}>
      <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 24V12L16 7L24 12V24H19.5V15.5H12.5V24H8Z" fill="white" />
        <rect x="14" y="18" width="4" height="6" fill="#F59E0B" />
      </svg>
      <span className="absolute inset-x-0 bottom-0 h-1 bg-amber-500" />
    </span>
    <span className="flex flex-col">
      <span className={`font-headline text-[20px] font-extrabold leading-tight tracking-tight md:text-[22px] ${footer ? 'text-white' : 'text-[#071D36]'}`}>ApexStruct</span>
      {!footer && <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[2.5px] text-slate-500">Construction</span>}
    </span>
  </a>;
}

function AdminLink({ mobile = false }) {
  return <a href="/admin" className={`group inline-flex items-center gap-2 rounded-lg font-label text-sm font-semibold text-slate-600 transition-colors hover:text-[#071D36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${mobile ? 'w-fit px-3 py-3' : 'px-2 py-2'}`}>
    <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-[#071D36] transition-colors group-hover:bg-amber-100"><User size={17} aria-hidden="true" /></span>
    <span>Admin</span>
  </a>;
}

function ArrowUpRight() {
  return <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
    <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function Header({ onQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const updateShadow = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', updateShadow, { passive: true });
    updateShadow();
    return () => window.removeEventListener('scroll', updateShadow);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return <header className={`sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${scrolled ? 'shadow-lg shadow-[#071D36]/10' : 'shadow-sm shadow-[#071D36]/[0.03]'}`}>
    <div className="h-[3px] w-full bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500" />
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[82px] lg:px-8">
      <Brand />

      <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 md:flex xl:gap-1">
        {links.map(([label, href]) => {
          const active = currentPath === href || (href !== '/' && currentPath.startsWith(`${href}/`));
          return <a key={href} href={href} aria-current={active ? 'page' : undefined} className={`inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full px-2.5 py-2 text-center font-label text-[14px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 lg:px-3 lg:text-[15px] 2xl:px-4 ${active ? 'bg-[#071D36] text-white shadow-sm' : 'text-slate-600 hover:bg-white hover:text-[#071D36]'}`}>{label}</a>;
        })}
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden xl:block"><AdminLink /></div>
        <button type="button" onClick={onQuote} className="group hidden items-center gap-2 rounded-lg bg-[#071D36] px-4 py-3 font-label text-[13px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-500 hover:text-[#071D36] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 lg:inline-flex lg:px-5 lg:text-sm">
          Get a Quote <ArrowUpRight />
        </button>
        <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-[#071D36] transition-colors hover:border-amber-400 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 md:hidden">
          {menuOpen
            ? <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            : <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>}
        </button>
      </div>
    </div>

    {menuOpen && <nav aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-xl shadow-[#071D36]/10 md:hidden sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-1">
        {links.map(([label, href]) => {
          const active = currentPath === href || (href !== '/' && currentPath.startsWith(`${href}/`));
          return <a key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={active ? 'page' : undefined} className={`rounded-lg px-4 py-3 font-label text-sm font-semibold transition-colors ${active ? 'bg-amber-50 text-[#071D36]' : 'text-slate-600 hover:bg-slate-50 hover:text-[#071D36]'}`}>{label}</a>;
        })}
        <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
          <AdminLink mobile />
          <button type="button" onClick={() => { setMenuOpen(false); onQuote?.(); }} className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#071D36] px-5 py-3.5 font-label text-sm font-bold text-white transition-colors hover:bg-amber-500 hover:text-[#071D36]">Get a Quote <ArrowUpRight /></button>
        </div>
      </div>
    </nav>}
  </header>;
}
