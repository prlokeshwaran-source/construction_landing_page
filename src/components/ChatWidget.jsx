import { useEffect, useRef, useState } from 'react';

const answers = [
  {
    matches: ['service', 'commercial', 'residential', 'renovation', 'infrastructure'],
    answer: 'We handle commercial and residential construction, infrastructure development, and renovation projects.',
  },
  {
    matches: ['quote', 'cost', 'estimate', 'price'],
    answer: 'For a project quote, use the Get a Quote button in the header or email hello@apexstruct.in with your project details.',
  },
  {
    matches: ['location', 'where', 'chennai'],
    answer: 'ApexStruct is based in Chennai, India, and works on projects across the region.',
  },
  {
    matches: ['contact', 'phone', 'call', 'team', 'whatsapp'],
    answer: 'You can call us at +91 44 4812 9000, email hello@apexstruct.in, or use the WhatsApp button.',
  },
  {
    matches: ['product', 'material', 'steel', 'concrete', 'cement'],
    answer: 'Our sample product range includes TMT bars, structural steel, ready-mix concrete, cement and mortar, and facade systems. Browse them on the Products page.',
  },
  {
    matches: ['project', 'portfolio', 'work'],
    answer: 'You can browse our featured construction work on the Projects page.',
  },
];

const suggestions = ['What services do you offer?', 'How can I get a quote?', 'Where are you located?'];

function getReply(message) {
  const normalized = message.toLowerCase();
  const matchingAnswer = answers.find(({ matches }) => matches.some((word) => normalized.includes(word)));
  return matchingAnswer?.answer ?? 'I can help with our services, products, projects, quotes, and contact details. What would you like to know?';
}

export default function ChatWidget({ isOpen, onToggle }) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I’m the ApexStruct assistant. How can I help you today?' },
  ]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const replyTimer = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsClosing(false);
      return undefined;
    }
    if (!shouldRender) return undefined;

    setIsClosing(true);
    const closeTimer = window.setTimeout(() => {
      setShouldRender(false);
      setIsClosing(false);
    }, 180);
    return () => window.clearTimeout(closeTimer);
  }, [isOpen, shouldRender]);

  useEffect(() => {
    if (!isOpen) return undefined;
    inputRef.current?.focus();
    const closeOnEscape = (event) => { if (event.key === 'Escape') onToggle(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, onToggle]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  const submitMessage = (messageText) => {
    const text = messageText.trim();
    if (!text || isTyping) return;

    setMessages((current) => [...current, { role: 'user', text }]);
    setDraft('');
    setIsTyping(true);
    replyTimer.current = window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'assistant', text: getReply(text) }]);
      setIsTyping(false);
    }, 450);
  };

  const sendMessage = (event) => {
    event.preventDefault();
    submitMessage(draft);
  };

  return <>
    {shouldRender && <section aria-label="ApexStruct one-to-one chat" aria-hidden={!isOpen} className={`fixed right-4 z-[70] flex min-h-0 w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-[#071D36]/25 sm:right-6 ${isClosing ? 'animate-[apexChatOut_180ms_ease-in_forwards] pointer-events-none' : 'animate-[apexChatIn_220ms_ease-out]'}`} style={{ bottom: 'calc(9.25rem + env(safe-area-inset-bottom))', height: 'min(520px, calc(100dvh - 11rem - env(safe-area-inset-bottom)))' }}>
      <header className="relative z-10 flex shrink-0 items-center gap-3 bg-[#071D36] px-4 py-3.5 text-white sm:px-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-400 text-[#071D36]">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5h-7L5 20v-4.5a2.5 2.5 0 0 1-1-2v-8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M8 8h8M8 11.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
        </span>
        <div className="min-w-0 flex-1"><p className="font-headline text-title-md font-bold">ApexStruct Assistant</p><p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-300"><span className="h-2 w-2 rounded-full bg-green-400" />Online · instant answers</p></div>
        <button type="button" onClick={onToggle} aria-label="Close chat" className="grid h-9 w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">×</button>
      </header>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-slate-50 p-4 sm:p-5" aria-live="polite" aria-relevant="additions text">
        {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          <p className={`min-w-0 max-w-[85%] break-words [overflow-wrap:anywhere] rounded-2xl px-3.5 py-2.5 font-body text-sm leading-5 shadow-sm ${message.role === 'user' ? 'rounded-br-md bg-[#071D36] text-white' : 'rounded-bl-md border border-slate-200 bg-white text-slate-700'}`}>{message.text}</p>
        </div>)}
        {isTyping && <div className="flex justify-start"><p className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-slate-400" aria-label="Assistant is typing"><span className="animate-pulse">•••</span></p></div>}
        {messages.length === 1 && !isTyping && <div className="flex flex-wrap gap-2 pl-1">
          {suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => submitMessage(suggestion)} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-600 transition hover:border-amber-400 hover:text-[#071D36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">{suggestion}</button>)}
        </div>}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} className="relative z-10 flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white p-3">
        <label htmlFor="assistant-message" className="sr-only">Write a message</label>
        <input id="assistant-message" ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type your message…" autoComplete="off" className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20" />
        <button type="submit" disabled={!draft.trim() || isTyping} aria-label="Send message" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-400 text-[#071D36] transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#071D36]">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><path d="m4 4 16 8-16 8 3-8-3-8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M7 12h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        </button>
      </form>
    </section>}
    <style>{'@keyframes apexChatIn { from { opacity: 0; transform: translateY(12px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } } @keyframes apexChatOut { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(10px) scale(.98); } } @media (prefers-reduced-motion: reduce) { @keyframes apexChatIn { from, to { opacity: 1; transform: none; } } @keyframes apexChatOut { from, to { opacity: 0; transform: none; } } }'}</style>
  </>;
}
