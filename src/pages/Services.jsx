import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { services } from '../data/services';

const outcomeLabels = {
  'retail-pricing': { headline: 'Fix pricing leaks and increase retail profit margins', outcome: '+15% avg. margin improvement' },
  'vehicle-recovery': { headline: 'Recover asset value before the auction clock runs out', outcome: 'KSh 4.2M+ recovered' },
  'business-systems': { headline: 'Replace manual chaos with systems that run themselves', outcome: '23% error reduction' },
  'advisory': { headline: 'Executive-level strategy that moves the needle on growth', outcome: 'Custom KPI frameworks' },
};

export default function Services() {
  const { setBookingOpen } = useApp();

  return (
    <>
      {/* ── Page Header ── */}
      <section className="relative overflow-hidden bg-navy pt-28 pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.1) 0%, transparent 60%)' }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <span className="tag tag-emerald mb-5 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
            What We Do
          </span>
          <h1
            className="font-editorial text-5xl md:text-6xl text-white mb-5 leading-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Strategic services<br />
            <span className="italic text-emerald-light">built for outcomes.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            Every engagement is scoped around a specific business problem — with measurable targets agreed before we begin.
          </p>
        </div>
      </section>

      {/* ── Services Detail ── */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-24 space-y-24">
        {services.slice(0, 3).map((s, i) => {
          const meta = outcomeLabels[s.id];
          const isEven = i % 2 === 0;
          return (
            <div key={s.id} className="reveal">
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`}>

                {/* Visual panel */}
                <div className={`lg:col-span-5 ${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="bg-navy rounded-2xl overflow-hidden aspect-[4/3] flex flex-col items-center justify-center relative p-10">
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(22,163,122,0.12) 0%, transparent 60%)' }}
                    />
                    <div className="relative z-10 text-center">
                      <div className="w-20 h-20 rounded-2xl bg-emerald/15 border border-emerald/20 flex items-center justify-center mx-auto mb-6">
                        <span className="material-symbols-outlined text-emerald text-4xl">{s.icon}</span>
                      </div>
                      <p className="text-white/30 text-xs uppercase tracking-widest font-semibold mb-2">Typical outcome</p>
                      <p className="text-white font-bold text-3xl stat-number">{meta.outcome}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`lg:col-span-7 ${!isEven ? 'lg:order-1' : ''}`}>
                  {s.badge && (
                    <span className="tag tag-gold mb-4 inline-flex">{s.badge}</span>
                  )}
                  <h2
                    className="font-editorial text-3xl md:text-4xl text-navy mb-4 leading-tight"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {meta.headline}
                  </h2>
                  <p className="text-text-secondary leading-relaxed mb-8">{s.fullDesc}</p>

                  <div className="space-y-0 mb-8">
                    {s.features.map((f) => (
                      <div key={f} className="feature-item">
                        <span className="material-symbols-outlined text-emerald text-base icon-fill flex-shrink-0 mt-0.5">check_circle</span>
                        <span className="text-sm text-charcoal">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 flex-wrap">
                    {s.id === 'vehicle-recovery' && (
                      <Link
                        to="/tools/vehicle"
                        className="btn-outline-dark px-6 py-3 rounded-xl text-sm font-semibold"
                      >
                        Try Vehicle Estimator
                      </Link>
                    )}
                    {s.id === 'retail-pricing' && (
                      <Link
                        to="/tools/profit"
                        className="btn-outline-dark px-6 py-3 rounded-xl text-sm font-semibold"
                      >
                        Try Profit Calculator
                      </Link>
                    )}
                    <button
                      onClick={() => setBookingOpen(true)}
                      className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold"
                    >
                      Get This Service
                    </button>
                  </div>
                </div>
              </div>

              {i < 2 && <hr className="hr-fade mt-24" />}
            </div>
          );
        })}
      </section>

      {/* ── Advisory — standalone strip ── */}
      <section className="bg-gradient-to-br from-surface-1 to-white py-16 border-y border-black/6 shadow-soft">
        <div className="max-w-7xl mx-auto px-5 md:px-10 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="tag tag-navy mb-4 inline-flex">Executive Advisory</span>
              <h2
                className="font-editorial text-3xl md:text-4xl text-navy mb-3 leading-tight"
                style={{ letterSpacing: '-0.02em' }}
              >
                {outcomeLabels['advisory'].headline}
              </h2>
              <p className="text-text-secondary leading-relaxed max-w-xl">{services[3].fullDesc}</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 mt-6">
                {services[3].features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold"
              >
                Enquire About Advisory
              </button>
              <Link
                to="/packages"
                className="btn-outline-dark w-full py-3.5 rounded-xl text-sm font-semibold text-center"
              >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Free Tools ── */}
      <section className="py-20 px-5 md:px-10 max-w-7xl mx-auto">
        <div className="mb-10 reveal">
          <span className="tag tag-emerald mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
            Free Tools
          </span>
          <h2
            className="font-editorial text-3xl text-navy"
            style={{ letterSpacing: '-0.02em' }}
          >
            Try before you engage.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            to="/tools/profit"
            className="card-premium rounded-3xl p-8 group block reveal"
          >
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-emerald text-2xl">calculate</span>
              </div>
              <div className="flex-1">
                <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Free Tool</p>
                <h3 className="font-heading font-bold text-navy text-lg mb-2">Profit Margin Calculator</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  Calculate optimal retail pricing, margins, and packaging costs for your SME in minutes.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald group-hover:gap-2.5 transition-all">
                  Try now <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </div>
          </Link>

          <Link
            to="/tools/vehicle"
            className="card-premium rounded-3xl p-8 group block reveal reveal-delay-1"
          >
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-emerald text-2xl">directions_car</span>
              </div>
              <div className="flex-1">
                <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Free Tool</p>
                <h3 className="font-heading font-bold text-navy text-lg mb-2">Vehicle Loss Estimator</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  Estimate potential equity loss and the optimal recovery strategy for distressed vehicles.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald group-hover:gap-2.5 transition-all">
                  Try now <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
