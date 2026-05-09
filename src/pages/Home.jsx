import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';

/* ── Small reusable pieces ── */
function Tag({ children, variant = 'emerald' }) {
  return (
    <span className={`tag tag-${variant}`}>
      {variant === 'emerald' && <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />}
      {children}
    </span>
  );
}

function StatItem({ value, label, light = false }) {
  return (
    <div>
      <p className={`stat-number text-3xl md:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{value}</p>
      <p className={`text-xs mt-1 font-medium tracking-wide ${light ? 'text-white/45' : 'text-text-muted'}`}>{label}</p>
    </div>
  );
}

export default function Home() {
  const { setBookingOpen } = useApp();

  return (
    <>
      {/* ════════════════════════════════════════
          HERO — editorial pitch, not a banner
      ════════════════════════════════════════ */}
      <section className="hero-bg min-h-screen flex items-center relative">
        {/* Decorative grid lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-28 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left — headline block */}
            <div className="lg:col-span-7 reveal">
              <Tag>Kenyan SME Strategic Partner</Tag>

              <h1
                className="font-editorial text-5xl md:text-6xl lg:text-7xl text-white mt-6 mb-6 leading-[1.05]"
                style={{ letterSpacing: '-0.02em' }}
              >
                Stop losing profit
                <br />
                <span className="text-gradient-emerald italic">to invisible leaks.</span>
              </h1>

              <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-lg font-light">
                We help Kenyan SMEs fix pricing gaps, recover distressed assets, and build
                operational systems that compound results — not just slide decks.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="btn-primary px-7 py-3.5 rounded-xl text-sm font-semibold shadow-float-emerald"
                >
                  Book a Strategy Call
                </button>
                <Link
                  to="/services"
                  className="btn-ghost px-7 py-3.5 rounded-xl text-sm font-medium text-center hover:bg-white/12 hover:border-white/40"
                >
                  See What We Do
                </Link>
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-10 mt-14 pt-10 border-t border-white/8">
                <StatItem value="150+" label="SMEs Served" light />
                <div className="w-px h-10 bg-white/10" />
                <StatItem value="KSh 4.2M" label="Value Recovered" light />
                <div className="w-px h-10 bg-white/10" />
                <StatItem value="23%" label="Avg. Error Reduction" light />
              </div>
            </div>

            {/* Right — floating proof card */}
            <div className="lg:col-span-5 hidden lg:block reveal reveal-delay-2">
              <div className="space-y-4">
                {/* Metric card */}
                <div className="bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-white/40 text-xs font-medium uppercase tracking-wider">Profit Margin</p>
                      <p className="text-white font-semibold text-lg mt-0.5">Retail Client · Q1 2025</p>
                    </div>
                    <span className="tag tag-emerald">+15.2%</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-white/40">Before engagement</span>
                        <span className="text-red-400 font-semibold">12.4%</span>
                      </div>
                      <div className="h-1.5 bg-white/8 rounded-full">
                        <div className="h-1.5 bg-red-400/50 rounded-full" style={{ width: '28%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-white/40">After 90 days</span>
                        <span className="text-emerald-light font-semibold">27.6%</span>
                      </div>
                      <div className="h-1.5 bg-white/8 rounded-full">
                        <div className="h-1.5 bg-emerald rounded-full" style={{ width: '63%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Case study card */}
                <div className="bg-emerald/10 border border-emerald/20 rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-emerald/20 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-emerald-light text-lg icon-fill">verified</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Vehicle Recovery · Logistics Client</p>
                    <p className="text-white/50 text-xs mt-1 leading-relaxed">
                      KSh 4.2M saved from undervalued forced auction through strategic pre-auction intervention.
                    </p>
                    <Link to="/services" className="inline-flex items-center gap-1 text-emerald-light text-xs font-semibold mt-3 hover:gap-2 transition-all">
                      Read case study <span className="material-symbols-outlined text-xs">arrow_forward</span>
                    </Link>
                  </div>
                </div>

                {/* Trust signal */}
                <div className="bg-white/[0.04] border border-white/8 rounded-xl px-5 py-4 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['JM', 'AO', 'KN'].map((init) => (
                      <div key={init} className="w-7 h-7 rounded-full bg-navy-light border-2 border-white/10 flex items-center justify-center">
                        <span className="text-white/70 text-2xs font-bold">{init}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-white/50 text-xs">
                    <span className="text-white font-semibold">150+ business owners</span> trust our advisory
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(253,252,250,0.15))' }} />
      </section>

      {/* ════════════════════════════════════════
          SERVICES — asymmetric hierarchy
      ════════════════════════════════════════ */}
      <section className="py-28 px-5 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-4">
          <div className="lg:col-span-5 reveal">
            <Tag>What We Do</Tag>
            <h2
              className="font-editorial text-4xl md:text-5xl text-navy mt-4 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Three disciplines.<br />
              <span className="italic text-emerald">One outcome:</span> growth.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-8 reveal reveal-delay-1">
            <p className="text-text-secondary leading-relaxed">
              We don't offer generic consulting. Every engagement is built around a specific business problem — with measurable targets set before we start.
            </p>
          </div>
        </div>

        {/* Featured service — full width */}
        <div className="mt-12 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-3xl overflow-hidden border border-black/6 bg-white shadow-float">
            <div className="lg:col-span-7 p-10 md:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-emerald">sell</span>
                  </div>
                  <span className="tag tag-gold">SME Favourite</span>
                </div>
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-navy mb-3" style={{ letterSpacing: '-0.01em' }}>
                  Fix pricing leaks and increase retail profit margins
                </h3>
                <p className="text-text-secondary leading-relaxed mb-6 max-w-lg">
                  Most Kenyan retailers lose 10–18% of potential margin through inconsistent pricing, poor portion costing, and untracked inventory variance. We build the systems that close those gaps permanently.
                </p>
                <ul className="space-y-2 mb-8">
                  {services[0].features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold"
                >
                  Start Pricing Audit
                </button>
                <Link to="/tools/profit" className="flex items-center gap-1.5 text-sm font-semibold text-emerald hover:gap-2.5 transition-all">
                  Try free calculator <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 bg-gradient-to-br from-navy to-navy-light flex items-center justify-center p-12 min-h-[280px]">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-emerald/15 border border-emerald/20 flex items-center justify-center mx-auto mb-5">
                  <span className="material-symbols-outlined text-emerald text-4xl">sell</span>
                </div>
                <p className="text-white/30 text-xs uppercase tracking-widest font-semibold">Average outcome</p>
                <p className="text-white font-bold text-4xl mt-2 stat-number">+15%</p>
                <p className="text-white/50 text-sm mt-1">margin improvement</p>
              </div>
            </div>
          </div>
        </div>

        {/* Two supporting services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {services.slice(1, 3).map((s, i) => (
            <div key={s.id} className={`card-premium rounded-2xl p-8 reveal${i > 0 ? ' reveal-delay-1' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-surface-1 flex items-center justify-center mb-5">
                <span className="material-symbols-outlined text-navy text-xl">{s.icon}</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-navy mb-2" style={{ letterSpacing: '-0.01em' }}>
                {s.id === 'vehicle-recovery'
                  ? 'Recover asset value before the auction clock runs out'
                  : 'Replace manual chaos with systems that run themselves'}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">{s.shortDesc}</p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald hover:gap-2.5 transition-all"
              >
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>

        {/* Advisory — tertiary */}
        <div className="mt-6 reveal">
          <div className="bg-surface-1 rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-black/4">
            <div className="flex items-center gap-5">
              <div className="w-10 h-10 rounded-xl bg-white border border-black/6 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-navy text-xl">psychology</span>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-navy">Executive Advisory</h3>
                <p className="text-text-secondary text-sm mt-0.5">High-level strategic partnership for growth-stage SMEs</p>
              </div>
            </div>
            <button
              onClick={() => setBookingOpen(true)}
              className="btn-outline-dark px-6 py-2.5 rounded-xl text-sm flex-shrink-0"
            >
              Enquire
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROBLEM / SOLUTION — editorial split
      ════════════════════════════════════════ */}
      <section className="dark-section py-28">
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Problem side */}
            <div className="reveal">
              <Tag variant="navy">
                <span className="text-white/60">The SME Reality</span>
              </Tag>
              <h2
                className="font-editorial text-4xl md:text-5xl text-white mt-5 mb-10 leading-tight"
                style={{ letterSpacing: '-0.02em' }}
              >
                Most businesses<br />
                <span className="italic text-white/40">bleed quietly.</span>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    label: 'Invisible margin erosion',
                    desc: 'Inconsistent pricing across product lines silently drains 10–18% of potential profit every month.',
                  },
                  {
                    label: 'Asset value destruction',
                    desc: 'Distressed vehicle owners lose hundreds of thousands in forced auctions that could have been avoided.',
                  },
                  {
                    label: 'Operational blind spots',
                    desc: 'Manual systems create errors, delays, and overhead that compound as the business grows.',
                  },
                ].map((item, i) => (
                  <div key={item.label} className="flex gap-5 group">
                    <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="material-symbols-outlined text-red-400 text-sm icon-fill">close</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">{item.label}</p>
                      <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solution side */}
            <div className="reveal reveal-delay-2">
              <div className="bg-white/[0.05] border border-white/8 rounded-2xl p-8 md:p-10">
                <Tag>Our Approach</Tag>
                <h2
                  className="font-editorial text-3xl md:text-4xl text-white mt-5 mb-8 leading-tight"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Measurable fixes,<br />
                  <span className="italic text-emerald-light">not slide decks.</span>
                </h2>
                <div className="space-y-5">
                  {[
                    'Precision pricing engines that increase profitability by up to 15% within 90 days.',
                    'Legal and tactical recovery frameworks that protect high-value automotive assets before auction.',
                    'Custom digital systems that eliminate manual processes and reduce operational errors by 23%.',
                  ].map((item) => (
                    <div key={item} className="flex gap-4">
                      <span className="material-symbols-outlined text-emerald text-lg icon-fill flex-shrink-0 mt-0.5">check_circle</span>
                      <p className="text-white/75 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-10 pt-8 border-t border-white/8">
                  <button
                    onClick={() => setBookingOpen(true)}
                    className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold"
                  >
                    Get a Free Business Audit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          IMPACT NUMBERS — editorial layout
      ════════════════════════════════════════ */}
      <section className="py-28 px-5 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 reveal">
            <Tag>Proven Impact</Tag>
            <h2
              className="font-editorial text-4xl md:text-5xl text-navy mt-4 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Numbers that<br />
              <span className="italic text-emerald">speak first.</span>
            </h2>
            <p className="text-text-secondary mt-5 leading-relaxed text-sm">
              Every engagement starts with a baseline audit. We set targets before we start, and report against them every step of the way.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy mt-6 hover:text-emerald transition-colors"
            >
              About the firm <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5 reveal reveal-delay-1">
            {/* Big stat 1 */}
            <div className="bg-gradient-to-br from-navy via-navy-mid to-navy rounded-3xl p-8 relative overflow-hidden shadow-float">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-emerald/8" />
              <p className="stat-number text-6xl text-emerald mb-2">23%</p>
              <p className="font-heading font-semibold text-white text-base mb-3">Pricing Error Reduction</p>
              <p className="text-white/40 text-sm leading-relaxed">
                Automated audit for a Nairobi retailer eliminated manual leakage in under 90 days.
              </p>
            </div>

            {/* Big stat 2 */}
            <div className="bg-gradient-to-br from-surface-1 to-white rounded-3xl p-8 border border-black/5 relative overflow-hidden shadow-soft">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-gold/8" />
              <p className="stat-number text-6xl text-gold mb-2">4.2M</p>
              <p className="font-heading font-semibold text-navy text-base mb-1">KSh Value Recovered</p>
              <p className="text-text-secondary text-sm leading-relaxed">
                Saved a logistics client from an undervalued forced auction through strategic valuation.
              </p>
            </div>

            {/* Supporting stats */}
            <div className="bg-gradient-to-br from-surface-1 to-white rounded-3xl p-8 border border-black/5 flex items-center gap-6 shadow-soft">
              <div>
                <p className="stat-number text-4xl text-navy">150+</p>
                <p className="text-text-muted text-sm mt-1">SMEs Served</p>
              </div>
              <div className="w-px h-12 bg-black/8" />
              <div>
                <p className="stat-number text-4xl text-navy">8+</p>
                <p className="text-text-muted text-sm mt-1">Years in Market</p>
              </div>
            </div>

            {/* CTA card */}
            <div className="bg-gradient-to-br from-emerald to-emerald-dark rounded-3xl p-8 flex flex-col justify-between shadow-float-emerald">
              <p className="font-editorial text-2xl text-white leading-snug italic">
                "Ready to see your numbers?"
              </p>
              <button
                onClick={() => setBookingOpen(true)}
                className="mt-6 bg-white text-emerald font-semibold text-sm px-5 py-3 rounded-xl hover:bg-white/90 transition-colors w-fit shadow-soft"
              >
                Book a Strategy Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TESTIMONIALS — editorial quote style
      ════════════════════════════════════════ */}
      <section className="py-28 bg-gradient-to-br from-surface-1 to-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center mb-16 reveal">
            <Tag>Client Outcomes</Tag>
            <h2
              className="font-editorial text-4xl md:text-5xl text-navy mt-4"
              style={{ letterSpacing: '-0.02em' }}
            >
              What clients say<br />
              <span className="italic text-emerald">after the work is done.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={`bg-white rounded-3xl p-8 md:p-10 border border-black/5 shadow-soft reveal${i > 0 ? ' reveal-delay-1' : ''} hover:shadow-card hover:border-black/8 transition-all duration-300`}
              >
                <div className="quote-mark mb-2">"</div>
                <p className="text-charcoal text-lg leading-relaxed font-light mb-8" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  {t.quote.replace(/^"|"$/g, '')}
                </p>
                <div className="flex items-center gap-4 pt-6 border-t border-black/5">
                  <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center font-bold text-white text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm">{t.name}</p>
                    <p className="text-text-muted text-xs mt-0.5">{t.role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="material-symbols-outlined text-emerald text-sm icon-fill">star</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          INDUSTRIES — minimal tag cloud
      ════════════════════════════════════════ */}
      <section className="py-20 px-5 md:px-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 reveal">
          <p className="text-text-muted text-xs font-semibold uppercase tracking-widest flex-shrink-0">
            Industries we serve
          </p>
          <div className="w-px h-6 bg-black/10 hidden md:block" />
          <div className="flex flex-wrap gap-2">
            {['Retail & FMCG', 'Hospitality & F&B', 'Vehicle Trade', 'Agri-business', 'Logistics', 'Food Distribution'].map((ind) => (
              <span
                key={ind}
                className="px-4 py-2 bg-surface-1 rounded-full text-sm text-text-secondary border border-black/5 font-medium hover:border-emerald/30 hover:text-emerald hover:bg-emerald/4 transition-all cursor-default"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FINAL CTA — full-bleed editorial
      ════════════════════════════════════════ */}
      <section className="mx-5 md:mx-10 mb-16 rounded-3xl overflow-hidden relative">
        <div className="bg-gradient-to-br from-navy via-navy-mid to-navy py-24 md:py-32 px-8 md:px-16 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.12) 0%, transparent 60%)' }}
          />
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center reveal">
            <Tag>Start Today</Tag>
            <h2
              className="font-editorial text-4xl md:text-5xl text-white mt-6 mb-6 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Your business is leaving<br />
              <span className="italic text-emerald-light">money on the table.</span>
            </h2>
            <p className="text-white/50 text-base mb-12 max-w-md mx-auto leading-relaxed">
              A 45-minute strategy call is all it takes to identify your biggest profit opportunity. No commitment required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setBookingOpen(true)}
                className="btn-primary px-8 py-4 rounded-xl text-sm font-semibold shadow-float-emerald hover:shadow-float-emerald"
              >
                Book Free Strategy Call
              </button>
              <Link
                to="/packages"
                className="btn-ghost px-8 py-4 rounded-xl text-sm font-medium text-center hover:bg-white/12 hover:border-white/40"
              >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
