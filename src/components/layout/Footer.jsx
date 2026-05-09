import { Link } from 'react-router-dom';

const solutions = [
  { label: 'Fix Pricing Leaks', to: '/services' },
  { label: 'Vehicle Asset Recovery', to: '/services' },
  { label: 'Business Systems', to: '/services' },
  { label: 'Profit Calculator', to: '/tools/profit' },
  { label: 'Vehicle Estimator', to: '/tools/vehicle' },
];

const firm = [
  { label: 'About the Firm', to: '/about' },
  { label: 'Insights & Research', to: '/insights' },
  { label: 'Engagement Packages', to: '/packages' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy relative overflow-hidden">
      {/* Subtle gradient accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 30%, rgba(22,163,122,0.06) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* Top row */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/6">

          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 mb-6 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-emerald flex items-center justify-center">
                <span className="font-heading font-bold text-white text-xs">HC</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-semibold text-sm text-white tracking-tight">Harry Consultancy</span>
                <span className="text-2xs font-medium tracking-widest uppercase text-white/40">Strategic Advisory</span>
              </div>
            </Link>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs mb-8">
              Helping Kenyan SMEs fix pricing leaks, recover asset value, and build systems that scale — with measurable results.
            </p>
            <div className="flex items-center gap-1">
              <a
                href="mailto:hello@harryconsultancy.co.ke"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-emerald hover:border-emerald/30 transition-all"
                aria-label="Email"
              >
                <span className="material-symbols-outlined text-base">mail</span>
              </a>
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-emerald hover:border-emerald/30 transition-all"
                aria-label="WhatsApp"
              >
                <span className="material-symbols-outlined text-base">chat</span>
              </a>
              <a
                href="tel:+254700000000"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-emerald hover:border-emerald/30 transition-all"
                aria-label="Phone"
              >
                <span className="material-symbols-outlined text-base">call</span>
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-white/30 font-semibold text-2xs uppercase tracking-widest mb-5">Solutions</h4>
            <ul className="space-y-3">
              {solutions.map((s) => (
                <li key={s.label}>
                  <Link
                    to={s.to}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-200"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm */}
          <div className="md:col-span-2">
            <h4 className="text-white/30 font-semibold text-2xs uppercase tracking-widest mb-5">Firm</h4>
            <ul className="space-y-3">
              {firm.map((f) => (
                <li key={f.label}>
                  <Link
                    to={f.to}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-200"
                  >
                    {f.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © 2025 Harry Consultancy Firm · Westlands, Nairobi, Kenya
          </p>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
            <span className="text-white/25 text-xs ml-1">Available for new engagements</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
