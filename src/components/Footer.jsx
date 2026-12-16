
import { Brand } from './Header.jsx';
import { useSiteContent } from '../data/siteContent.js';

const groups = [
  {
    title: 'Company',
    items: [
      ['About Us', '/about'],
      ['Our Services', '/services'],
      ['Our Projects', '/projects'],
      ['Products', '/products'],
      ['Contact Us', '/contact'],
    ],
  },
  {
    title: 'Services',
    items: [
      ['Commercial', '/services'],
      ['Residential', '/services'],
      ['Infrastructure', '/services'],
      ['Renovation', '/services'],
    ],
  },
  {
    title: 'Resources',
    items: [
      ['Careers', '/about'],
      ['Latest Projects', '/projects'],
      ['Get In Touch', '/contact'],
    ],
  },
];

const socials = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/',
    hoverClass:
      'hover:border-transparent hover:bg-gradient-to-tr hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5] hover:text-white hover:shadow-[#d62976]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/',
    hoverClass:
      'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-[#1877F2]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.7V21h3.7Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/',
    hoverClass:
      'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-[#0A66C2]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.3v6.5h-3.4v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.9H9V9Z" />
      </svg>
    ),
  },
];

function FooterSocials() {
  return (
    <nav aria-label="Social media" className="flex items-center gap-3">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className={`group grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101b27] ${social.hoverClass}`}
        >
          <span className="transition-transform duration-300 group-hover:scale-110">
            {social.icon}
          </span>
        </a>
      ))}
    </nav>
  );
}

// WhatsApp floating icon
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/914448129000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ApexStruct on WhatsApp"
      className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/20 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.2 1.6 6L0 24l6.3-1.7a11.8 11.8 0 0 0 5.8 1.5h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.2-3.5-8.5ZM12.1 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 0 1-1.5-5.3c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.5-4.4 9.9-9.7 9.9Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.6s1.2 3 1.3 3.2c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.8.6.8.2 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.5Z" />
      </svg>

      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-[#101b27] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        WhatsApp
      </span>
    </a>
  );
}

// Chatbot floating icon
function ChatButton({ isChatOpen, onToggleChat }) {
  return (
    <button
      type="button"
      onClick={onToggleChat}
      aria-label={isChatOpen ? 'Close ApexStruct chatbot' : 'Open ApexStruct chatbot'}
      aria-expanded={isChatOpen}
      className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#101b27] text-white shadow-xl shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-amber-500 hover:text-[#101b27] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
      >
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="2.5" />
      </svg>

      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-[#101b27] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
        {isChatOpen ? 'Close chat' : 'Chat with us'}
      </span>
    </button>
  );
}

export default function Footer({ isChatOpen, onToggleChat }) {
  const { contact } = useSiteContent();
  return (
    <>
      <footer className="apex-footer relative isolate overflow-hidden bg-[#101b27] text-white">

        {/* Animated Background Glow */}
        <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 animate-pulse rounded-full bg-amber-500/10 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 animate-pulse rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          {/* Top CTA Section */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 py-16 opacity-0 animate-[footerReveal_0.8s_ease-out_forwards] md:flex-row md:items-center md:py-20">

            <div>
              <span className="text-xs font-bold uppercase tracking-[4px] text-amber-400">
                Build With Confidence
              </span>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Let's Build Something
                <span className="block bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
                  Extraordinary.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
                From concept to completion, we create spaces
                that inspire and stand the test of time.
              </p>
            </div>

            <a
              href="/contact"
              className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-lg bg-amber-400 px-7 py-4 text-sm font-bold text-[#101b27] shadow-lg shadow-amber-500/10 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-amber-400/30"
            >
              Start Your Project
              <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

          {/* Main Footer */}
          <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">

            {/* Brand Section */}
            <div className="opacity-0 animate-[footerReveal_0.8s_ease-out_0.1s_forwards] lg:col-span-4">
              <div className="mb-6">
                <Brand footer />
              </div>

              <p className="max-w-xs text-sm leading-7 text-gray-400">
                Building quality spaces for a better future.
                We combine innovation, engineering and craftsmanship
                to create structures that last.
              </p>

              <div className="mt-8">
                <FooterSocials />
              </div>
            </div>

            {/* Navigation Groups */}
            {groups.map((group, index) => (
              <div
                key={group.title}
                className="opacity-0 animate-[footerReveal_0.8s_ease-out_forwards] lg:col-span-2"
                style={{ animationDelay: `${(index + 2) * 150}ms` }}
              >
                <h3 className="inline-block text-sm font-bold uppercase tracking-wider text-white">
                  {group.title}
                  <span className="mt-3 block h-0.5 w-7 rounded-full bg-amber-400 transition-all duration-300" />
                </h3>

                <ul className="mt-6 flex flex-col gap-4">
                  {group.items.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-2 hover:text-amber-400"
                      >
                        <span className="h-1 w-0 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-2" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Section */}
            <div className="opacity-0 animate-[footerReveal_0.8s_ease-out_0.8s_forwards] lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Contact
                <span className="mt-3 block h-0.5 w-7 rounded-full bg-amber-400" />
              </h3>

              <ul className="mt-6 flex flex-col gap-6">
                <li>
                  <span className="mb-2 block text-[10px] font-bold tracking-[2px] text-amber-400">
                    PHONE
                  </span>
                  <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                  {contact.phone}
                  </a>
                </li>

                <li>
                  <span className="mb-2 block text-[10px] font-bold tracking-[2px] text-amber-400">
                    EMAIL
                  </span>
                  <a
                  href={`mailto:${contact.email}`}
                    className="break-all text-sm text-gray-400 transition-colors hover:text-white"
                  >
                  {contact.email}
                  </a>
                </li>

                <li>
                  <span className="mb-2 block text-[10px] font-bold tracking-[2px] text-amber-400">
                    LOCATION
                  </span>
                  <span className="text-sm text-gray-400">
                  {contact.location}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-6 text-gray-500">
              © {new Date().getFullYear()} ApexStruct Construction Pvt. Ltd.
              All rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-5 text-xs text-gray-500">
              <a href="#privacy" className="transition-colors hover:text-amber-400">
                Privacy Policy
              </a>

              <a href="#terms" className="transition-colors hover:text-amber-400">
                Terms & Conditions
              </a>
            </div>

            <a
              href="/#home"
              className="group text-xs font-semibold text-amber-400 transition-colors hover:text-white"
            >
              Back to top
              <span className="ml-2 inline-block transition-transform group-hover:-translate-y-1">
                ↑
              </span>
            </a>
          </div>
        </div>

        {/* Animation Keyframes */}
        <style>{`
          @keyframes footerReveal {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .apex-footer *,
            .apex-footer *::before,
            .apex-footer *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}</style>
      </footer>

      {/* Fixed Floating Contact Icons */}
      <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-center gap-3 max-sm:bottom-4 max-sm:right-4">
        <WhatsAppButton />
        <ChatButton isChatOpen={isChatOpen} onToggleChat={onToggleChat} />
      </div>
    </>
  );
}
