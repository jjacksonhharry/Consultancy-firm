import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { packages, faqs } from '../data/packages';

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/6 reveal">
      <button
        className="w-full flex justify-between items-center py-5 text-left gap-4"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-heading font-semibold text-navy text-sm">{q}</span>
        <span
          className={`material-symbols-outlined text-text-muted flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          expand_more
        </span>
      </button>
      <div className={`faq-answer${open ? ' open' : ''}`}>
        <p className="text-text-secondary text-sm pb-5 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function Packages() {
  const { setBookingOpen } = useApp();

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
            Engagement Packages
          </span>
          <h1
            className="font-editorial text-5xl md:text-6xl text-white mb-5 leading-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Transparent pricing.<br />
            <span className="italic text-emerald-light">No surprises.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            Scalable strategic solutions designed for the Kenyan SME landscape. Choose the plan that aligns with your growth stage.
          </p>
        </div>
      </section>

      <section className="py-24 px-5 md:px-10 max-w-7xl mx-auto">

        {/* ── Pricing Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {packages.map((pkg, i) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col relative reveal${i > 0 ? ` reveal-delay-${i}` : ''} ${
                pkg.dark
                  ? 'bg-gradient-to-br from-navy via-navy-mid to-navy shadow-float'
                  : pkg.featured
                  ? 'bg-white border-2 border-emerald shadow-float-emerald scale-105 md:scale-110'
                  : 'bg-white border border-black/6 shadow-soft'
              }`}
            >
              {pkg.badge && (
                <div
                  className={`absolute -top-3.5 left-6 text-xs font-bold px-4 py-1.5 rounded-full ${
                    pkg.badgeColor === 'gold'
                      ? 'bg-gold text-white'
                      : 'bg-emerald text-white'
                  }`}
                >
                  {pkg.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className={`font-heading font-bold text-xl mb-1.5 ${pkg.dark ? 'text-white' : 'text-navy'}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm ${pkg.dark ? 'text-white/45' : 'text-text-secondary'}`}>
                  {pkg.desc}
                </p>
              </div>

              <div className="mb-8 pb-8 border-b ${pkg.dark ? 'border-white/8' : 'border-black/6'}">
                <span className={`stat-number text-5xl ${pkg.dark ? 'text-white' : 'text-navy'}`}>
                  KSh {pkg.price}
                </span>
                <span className={`text-sm ml-1 ${pkg.dark ? 'text-white/40' : 'text-text-muted'}`}>
                  {pkg.period}
                </span>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className={`material-symbols-outlined icon-fill text-base flex-shrink-0 mt-0.5 ${pkg.dark ? 'text-emerald-light' : 'text-emerald'}`}>
                      check_circle
                    </span>
                    <span className={pkg.dark ? 'text-white/70' : 'text-text-secondary'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setBookingOpen(true)}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all ${
                  pkg.ctaStyle === 'filled'
                    ? 'bg-emerald text-white hover:bg-emerald-dark'
                    : pkg.ctaStyle === 'white'
                    ? 'bg-white text-navy hover:bg-white/90'
                    : 'border-2 border-navy/15 text-navy hover:border-navy hover:bg-navy hover:text-white'
                }`}
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>

        {/* ── Trust strip ── */}
        <div className="bg-gradient-to-br from-surface-1 to-white rounded-3xl p-8 md:p-12 mb-24 border border-black/6 shadow-soft reveal">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: 'lock', label: 'No hidden costs', desc: 'All implementation within scope is included.' },
              { icon: 'swap_horiz', label: 'Flexible packages', desc: 'Upgrade or downgrade with 30 days notice.' },
              { icon: 'support_agent', label: 'Dedicated support', desc: 'Direct access to your consultant throughout.' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/6 flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-navy text-xl">{item.icon}</span>
                </div>
                <p className="font-heading font-semibold text-navy text-sm mb-1">{item.label}</p>
                <p className="text-text-muted text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="max-w-2xl mx-auto">
          <div className="mb-10 reveal">
            <span className="tag tag-navy mb-4 inline-flex">FAQ</span>
            <h2
              className="font-editorial text-3xl md:text-4xl text-navy leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Common questions,<br />
              <span className="italic text-emerald">straight answers.</span>
            </h2>
          </div>
          <div>
            {faqs.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
