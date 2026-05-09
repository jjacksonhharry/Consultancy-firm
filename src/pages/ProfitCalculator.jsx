import { useState } from 'react';
import { useApp } from '../context/AppContext';

function fmt(n) {
  return n.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function ProfitCalculator() {
  const { setBookingOpen } = useApp();
  const [buying, setBuying] = useState('');
  const [portion, setPortion] = useState('');
  const [packaging, setPackaging] = useState('');
  const [margin, setMargin] = useState('');

  const b = parseFloat(buying) || 0;
  const p = parseFloat(portion) || 1;
  const pkg = parseFloat(packaging) || 0;
  const m = parseFloat(margin) || 0;

  const costPerUnit = b / p + pkg;
  const sellingPrice = m > 0 && m < 100 ? costPerUnit / (1 - m / 100) : 0;
  const actualMargin = sellingPrice > 0 ? ((sellingPrice - costPerUnit) / sellingPrice) * 100 : 0;

  const hasValues = b > 0 && m > 0;

  let message = 'Enter values above to calculate pricing.';
  let msgColor = 'text-on-surface-variant';
  if (hasValues) {
    if (actualMargin >= m) {
      message = `Great! Your pricing achieves your target margin of ${m}%.`;
      msgColor = 'text-secondary';
    } else {
      message = 'Adjust your inputs to reach your target margin.';
      msgColor = 'text-error';
    }
  }

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-navy pt-28 pb-20">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.1) 0%, transparent 60%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <span className="tag tag-emerald mb-5 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
            Free Tool
          </span>
          <h1 className="font-editorial text-5xl md:text-6xl text-white mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
            Profit Margin<br /><span className="italic text-emerald-light">Calculator</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            Find your optimal selling price and identify hidden margin leaks in minutes.
          </p>
        </div>
      </section>

      <section className="py-20 px-5 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Context */}
          <div className="lg:col-span-4 flex flex-col justify-start reveal">
            <h2 className="font-editorial text-3xl text-navy mb-5 leading-tight" style={{ letterSpacing: '-0.01em' }}>
              Know your numbers<br /><span className="italic text-emerald">before you price.</span>
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed mb-8">
              Most Kenyan retailers price by feel. This tool gives you the math — accounting for buying cost, portion size, packaging, and your target margin.
            </p>
            <div className="space-y-4">
              {[
                { icon: 'trending_up', title: 'Margin Optimization', desc: 'Identify hidden costs and set sustainable price points.' },
                { icon: 'inventory_2', title: 'Bulk-to-Retail Logic', desc: 'Calculate profitable portion sizes from bulk inventory.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-emerald/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-emerald text-base">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-navy">{item.title}</h4>
                    <p className="text-text-muted text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calculator */}
          <div className="lg:col-span-8 reveal reveal-delay-1">
            <div className="bg-white border border-black/6 rounded-2xl shadow-soft p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-emerald text-xl">calculate</span>
                </div>
                <h2 className="font-heading font-bold text-xl text-navy">Profit Calculator</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                <div>
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Buying Price (KSh)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm font-medium">KSh</span>
                    <input type="number" placeholder="0.00" value={buying} onChange={(e) => setBuying(e.target.value)} className="input-field pl-14" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Portion Size (Units)</label>
                  <input type="number" placeholder="1" value={portion} onChange={(e) => setPortion(e.target.value)} className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Packaging Cost (KSh)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm font-medium">KSh</span>
                    <input type="number" placeholder="0.00" value={packaging} onChange={(e) => setPackaging(e.target.value)} className="input-field pl-14" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Target Margin (%)</label>
                  <div className="relative">
                    <input type="number" placeholder="25" value={margin} onChange={(e) => setMargin(e.target.value)} className="input-field pr-10" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted text-sm font-medium">%</span>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="bg-surface-1 border border-black/5 rounded-xl p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-2xs uppercase tracking-widest text-text-muted mb-3 font-semibold">Recommended Selling Price</p>
                    <div className="flex items-baseline gap-2 text-emerald">
                      <span className="font-semibold text-base">KSh</span>
                      <span className="stat-number text-4xl">{hasValues ? fmt(sellingPrice) : '0.00'}</span>
                    </div>
                  </div>
                  <div className="border-t md:border-t-0 md:border-l border-black/6 pt-6 md:pt-0 md:pl-8">
                    <p className="text-2xs uppercase tracking-widest text-text-muted mb-3 font-semibold">Actual Profit Margin</p>
                    <div className="flex items-baseline gap-2 text-navy">
                      <span className="stat-number text-4xl">{hasValues ? actualMargin.toFixed(1) : '0'}</span>
                      <span className="font-semibold text-base">%</span>
                    </div>
                  </div>
                </div>
                <div className={`mt-5 flex items-center gap-2 text-sm ${msgColor}`}>
                  <span className="material-symbols-outlined text-sm icon-fill">info</span>
                  <span className="italic">{message}</span>
                </div>
              </div>

              <button
                onClick={() => setBookingOpen(true)}
                className="btn-primary mt-6 w-full py-4 rounded-xl text-sm font-semibold"
              >
                Talk to a Pricing Specialist
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
