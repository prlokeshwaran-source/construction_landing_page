import Reveal from './Reveal.jsx';
import { useSiteContent } from '../data/siteContent.js';

export default function Products({ onQuote }) {
  const { products } = useSiteContent();
  return <section className="bg-surface py-section-y-mobile lg:py-section-y">
    <div className="mx-auto max-w-7xl px-lg lg:px-2xl">
      <Reveal><div className="mb-2xl max-w-2xl">
        <p className="mb-md flex items-center gap-sm font-label text-[12px] font-semibold uppercase tracking-[1.8px] text-on-surface sm:text-[13px] lg:text-[14px]"><span className="h-0.5 w-6 bg-accent" />Construction materials</p>
        <h1 className="font-headline text-headline-lg-mobile font-bold text-on-surface md:text-headline-lg lg:text-[42px]">Products for Every Build</h1>
        <p className="mt-md font-body text-[15px] leading-[1.6] text-on-surface-muted md:text-[16px] lg:text-[17px]">A selection of construction products and building systems for projects of every scale.</p>
      </div></Reveal>

      <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => <Reveal key={product.name} delay={index * 70} className="h-full">
          <article className="service-card flex h-full flex-col overflow-hidden rounded-lg border border-outline bg-white shadow-sm">
            <div className="relative h-56 overflow-hidden bg-surface-secondary">
              <img src={product.image} alt={product.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-image-zoom hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-wide text-primary">{product.category}</span>
            </div>
            <div className="flex flex-1 flex-col items-start gap-md p-lg">
              <h2 className="font-headline text-title-lg font-semibold text-on-surface">{product.name}</h2>
              <p className="flex-1 font-body text-body-sm text-on-surface-muted">{product.description}</p>
              <button type="button" onClick={onQuote} className="mt-2 rounded bg-primary px-5 py-3 font-label text-label-md font-semibold text-white transition hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">Request product details</button>
            </div>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
