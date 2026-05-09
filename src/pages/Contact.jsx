import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            Get in Touch
          </span>
          <h1
            className="font-editorial text-5xl md:text-6xl text-white mb-5 leading-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Let's talk about<br />
            <span className="italic text-emerald-light">your business.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            A 45-minute strategy call is all it takes to identify your biggest profit opportunity. We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* ── Form ── */}
          <div className="lg:col-span-7 reveal">
            <div className="bg-white rounded-3xl border border-black/6 shadow-soft p-8 md:p-10">
              <h2
                className="font-editorial text-2xl md:text-3xl text-navy mb-1"
                style={{ letterSpacing: '-0.01em' }}
              >
                Book a consultation
              </h2>
              <p className="text-text-muted text-sm mb-8">We respond within 24 hours, guaranteed.</p>

              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-5">
                    <span className="material-symbols-outlined text-emerald text-3xl icon-fill">check_circle</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-navy mb-2">Message received.</h3>
                  <p className="text-text-secondary text-sm">We'll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-navy block mb-2">Full Name</label>
                      <input type="text" placeholder="John Doe" required className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-navy block mb-2">Email Address</label>
                      <input type="email" placeholder="john@company.co.ke" required className="input-field" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-navy block mb-2">Phone Number</label>
                      <input type="tel" placeholder="+254 700 000 000" className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-navy block mb-2">Service Interest</label>
                      <select className="input-field">
                        <option>Retail Pricing Strategy</option>
                        <option>Vehicle Recovery Systems</option>
                        <option>Business Process Optimization</option>
                        <option>SME Package Advisory</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-navy block mb-2">Tell us about your business challenge</label>
                    <textarea
                      rows={4}
                      placeholder="Describe the problem you're trying to solve..."
                      className="textarea-field"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full h-13 py-4 rounded-xl text-sm font-semibold"
                  >
                    Send Request
                  </button>
                  <p className="text-text-muted text-xs text-center">
                    No commitment required. First call is always free.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* ── Contact Info ── */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-5 reveal reveal-delay-1">

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#075E54] text-white p-5 rounded-2xl hover:opacity-90 transition-opacity group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-xl">chat</span>
              </div>
              <div>
                <p className="text-white/60 text-xs font-semibold uppercase tracking-wide">Fastest response</p>
                <p className="font-semibold text-sm mt-0.5">Message on WhatsApp</p>
              </div>
              <span className="material-symbols-outlined text-white/40 ml-auto group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>

            {/* Contact details */}
            <div className="bg-white rounded-3xl border border-black/6 p-6 space-y-5 shadow-soft">
              <h3 className="font-heading font-semibold text-navy text-sm">Direct Contact</h3>
              {[
                { icon: 'call', label: 'Phone', value: '+254 700 000 000', href: 'tel:+254700000000' },
                { icon: 'mail', label: 'Email', value: 'hello@harryconsultancy.co.ke', href: 'mailto:hello@harryconsultancy.co.ke' },
                { icon: 'location_on', label: 'Office', value: 'Westlands, Nairobi, Kenya', href: null },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-surface-1 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-navy text-base">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-text-muted text-xs mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-semibold text-navy text-sm hover:text-emerald transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-navy text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden h-48 bg-gradient-to-br from-surface-1 to-white border border-black/6 flex items-center justify-center relative shadow-soft">
              <div className="text-center">
                <span className="material-symbols-outlined text-4xl text-emerald/40 icon-fill">location_on</span>
                <p className="font-semibold text-navy text-sm mt-2">Westlands, Nairobi</p>
                <p className="text-text-muted text-xs">Kenya</p>
              </div>
              <div className="absolute bottom-4 right-4">
                <a
                  href="https://maps.google.com/?q=Westlands,Nairobi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-emerald/20 text-emerald text-xs font-semibold px-4 py-2 rounded-lg hover:bg-emerald hover:text-white transition-all"
                >
                  Open Maps
                </a>
              </div>
            </div>

            {/* Availability indicator */}
            <div className="bg-emerald/6 border border-emerald/20 rounded-2xl px-5 py-4 flex items-center gap-3 shadow-soft">
              <span className="w-2 h-2 rounded-full bg-emerald flex-shrink-0 animate-pulse" />
              <p className="text-emerald text-xs font-semibold">Available for new engagements</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
