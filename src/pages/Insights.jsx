import { useState } from 'react';
import { blogPosts } from '../data/blogPosts';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'pricing', label: 'Pricing' },
  { key: 'vehicle', label: 'Vehicle Recovery' },
  { key: 'systems', label: 'Business Systems' },
  { key: 'advisory', label: 'Advisory' },
];

const categoryColors = {
  pricing: 'tag-emerald',
  vehicle: 'tag-navy',
  systems: 'tag-gold',
  advisory: 'tag-navy',
};

export default function Insights() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? blogPosts : blogPosts.filter((p) => p.category === active);

  return (
    <>
      {/* ── Page Header ── */}
      <section className="relative overflow-hidden bg-navy pt-28 pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.1) 0%, transparent 60%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <span className="tag tag-emerald mb-5 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
            Research & Insights
          </span>
          <h1
            className="font-editorial text-5xl md:text-6xl text-white mb-5 leading-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Strategic thinking<br />
            <span className="italic text-emerald-light">for Kenyan SMEs.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            Practical frameworks, case studies, and market analysis — written for business owners, not academics.
          </p>
        </div>
      </section>

      <section className="py-16 px-5 md:px-10 max-w-7xl mx-auto">

        {/* ── Filter Pills ── */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-12 reveal">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === f.key
                  ? 'bg-navy text-white'
                  : 'bg-surface-1 border border-black/6 text-text-secondary hover:border-navy/20 hover:text-navy'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* ── Featured Post ── */}
        {active === 'all' && filtered[0] && (
          <div className="bg-gradient-to-br from-navy via-navy-mid to-navy rounded-3xl overflow-hidden mb-8 reveal shadow-float">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 p-10 md:p-14">
                <span className={`tag ${categoryColors[filtered[0].category] || 'tag-navy'} mb-5 inline-flex`}>
                  {filtered[0].categoryLabel}
                </span>
                <h2
                  className="font-editorial text-3xl md:text-4xl text-white mb-4 leading-tight max-w-2xl"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  {filtered[0].title}
                </h2>
                <p className="text-white/50 leading-relaxed mb-8 max-w-xl text-sm">{filtered[0].excerpt}</p>
                <div className="flex items-center gap-5">
                  <span className="text-white/30 text-xs font-medium">{filtered[0].readTime}</span>
                  <span className="text-white/20">·</span>
                  <span className="text-white/30 text-xs font-medium">{filtered[0].date}</span>
                  <button className="ml-auto flex items-center gap-2 bg-emerald text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-emerald-dark transition-all">
                    Read Article <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-4 bg-emerald/8 border-l border-white/5 flex items-center justify-center p-10 min-h-[200px]">
                <div className="text-center">
                  <span className="material-symbols-outlined text-emerald/40 text-6xl">article</span>
                  <p className="text-white/20 text-xs mt-3 uppercase tracking-widest font-semibold">Featured</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Article Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(active === 'all' ? filtered.slice(1) : filtered).map((post, i) => (
            <article
              key={post.id}
              className={`card-premium rounded-3xl overflow-hidden group reveal${i > 0 ? ` reveal-delay-${Math.min(i, 3)}` : ''}`}
            >
              {/* Placeholder image area */}
              <div className="bg-surface-1 h-44 flex items-center justify-center border-b border-black/4">
                <span className="material-symbols-outlined text-5xl text-black/10">article</span>
              </div>
              <div className="p-6">
                <span className={`tag ${categoryColors[post.category] || 'tag-navy'} mb-3 inline-flex`}>
                  {post.categoryLabel}
                </span>
                <h3
                  className="font-heading font-bold text-navy mb-3 leading-snug text-base"
                  style={{ letterSpacing: '-0.01em' }}
                >
                  {post.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-black/5">
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                  <button className="flex items-center gap-1 text-emerald font-semibold text-sm group-hover:gap-2 transition-all">
                    Read <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
