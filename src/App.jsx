
import { useCallback, useState } from 'react';

import { Header } from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import QuoteModal from './components/QuoteModal.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import Admin from './components/Admin.jsx';

import {
  About,
  Contact,
  ProjectDetail,
  Projects,
  Services,
  Stats,
  WhyUs,
} from './components/Sections.jsx';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const openQuote = useCallback(() => {
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
  }, []);

  const toggleChat = useCallback(() => {
    setChatOpen((open) => !open);
  }, []);

  const route = window.location.pathname.replace(/\/+$/, '') || '/';

  const projectSlug = route.startsWith('/projects/')
    ? route.slice('/projects/'.length)
    : '';

  if (route === '/admin') return <Admin />;

  let page;

  if (route === '/') {
    page = (
      <>
        <Hero onQuote={openQuote} />
        <Stats />
        <About />
        <Services />
        <Products onQuote={openQuote} />
        <Projects />
        <WhyUs />
        <Contact onQuote={openQuote} />
      </>
    );
  } else if (route === '/about') {
    page = (
      <>
        <About />
        <WhyUs />
      </>
    );
  } else if (route === '/services') {
    page = <Services />;
  } else if (route === '/projects') {
    page = <Projects />;
  } else if (route === '/products') {
    page = <Products onQuote={openQuote} />;
  } else if (projectSlug) {
    page = <ProjectDetail slug={projectSlug} onQuote={openQuote} />;
  } else if (route === '/contact') {
    page = <Contact onQuote={openQuote} />;
  } else {
    page = (
      <section className="mx-auto max-w-7xl px-lg py-3xl text-center">
        <h1 className="font-headline text-headline-lg">
          Page not found
        </h1>
        <a href="/" className="mt-5 inline-block text-secondary-blue underline">
          Return home
        </a>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface antialiased selection:bg-accent selection:text-on-accent">

      <Header onQuote={openQuote} />

      <main>
        {page}
      </main>

      {/* Footer with chatbot connection */}
      <Footer isChatOpen={chatOpen} onToggleChat={toggleChat} />

      {/* Chatbot */}
      <ChatWidget
        isOpen={chatOpen}
        onToggle={toggleChat}
      />

      {/* Quote Modal */}
      <QuoteModal
        open={quoteOpen}
        onClose={closeQuote}
      />

    </div>
  );
}
