import Reveal from './Reveal.jsx';

const products = [
  {
    name: 'TMT Reinforcement Bars',
    category: 'Reinforcement',
    description: 'High-strength reinforcement steel for foundations, columns, slabs, and structural concrete work.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85',
    alt: 'Steel fabrication work in an industrial workshop',
  },
  {
    name: 'Structural Steel Sections',
    category: 'Structural steel',
    description: 'Beams and sections for dependable framing in commercial, industrial, and infrastructure projects.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85',
    alt: 'Steel structure at an active construction site',
  },
  {
    name: 'Ready-Mix Concrete',
    category: 'Concrete',
    description: 'Project-ready concrete mixes for consistent placement across foundations and structural elements.',
    image: 'https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1000&q=85',
    alt: 'Concrete being prepared for a construction project',
  },
  {
    name: 'Cement and Mortar',
    category: 'Masonry',
    description: 'Reliable cement and mortar options for blockwork, plastering, and general construction needs.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=85',
    alt: 'Construction materials at a building site',
  },
  {
    name: 'Facade and Cladding Systems',
    category: 'Building envelope',
    description: 'Exterior panel systems selected to support weather protection and a clean architectural finish.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
    alt: 'Modern commercial building facade',
  },
];

export default function Products({ onQuote }) {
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
