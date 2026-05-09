import { useState } from 'react';
import { useApp } from '../context/AppContext';

function fmtKES(n) {
  return 'KES ' + Math.round(n).toLocaleString('en-KE');
}

export default function VehicleEstimator() {
  const { setBookingOpen } = useApp();
  const [loan, setLoan] = useState('');
  const [value, setValue] = useState('');
  const [urgency, setUrgency] = useState('0.30');

  const l = parseFloat(loan) || 0;
  const v = parseFloat(value) || 0;
  const rate = parseFloat(urgency);

  const auctionLoss = v * rate;
  const auctionNet = v - auctionLoss;
  const privateSaleTarget = v * 0.92; // 8% below market for quick private sale
  const equity = v - l;

  const hasValues = l > 0 && v > 0;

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
            Vehicle Loss<br /><span className="italic text-emerald-light">Estimator</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            Calculate your equity risk and find the optimal recovery strategy before the auction clock runs out.
          </p>
        </div>
      </section>

      <section className="py-20 px-5 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Estimator */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-black/6 shadow-soft overflow-hidden reveal">
            <div className="bg-navy p-7 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.12) 0%, transparent 60%)' }} />
              <div className="relative z-10">
                <h2 className="font-heading font-bold text-xl text-white">Vehicle Loss Estimator</h2>
                <p className="text-white/45 text-sm mt-1">Calculate potential equity loss: forced auction vs. private sale.</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                <div>
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Outstanding Loan (KES)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm font-medium">KES</span>
                    <input type="number" placeholder="2,500,000" value={loan} onChange={(e) => setLoan(e.target.value)} className="input-field pl-14" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Current Market Value (KES)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm font-medium">KES</span>
                    <input type="number" placeholder="3,200,000" value={value} onChange={(e) => setValue(e.target.value)} className="input-field pl-14" />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-navy uppercase tracking-wide block mb-2">Urgency Level</label>
                  <select value={urgency} onChange={(e) => setUrgency(e.target.value)} className="input-field">
                    <option value="0.30">Immediate — action required within 7 days</option>
                    <option value="0.20">1 Month — proactive restructuring</option>
                    <option value="0.12">Planning — general financial health check</option>
                  </select>
                </div>
              </div>

              {/* Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-amber-50 border border-amber-200 p-6 rounded-xl">
                  <div className="flex items-center gap-2 mb-3 text-amber-700">
                    <span className="material-symbols-outlined text-base icon-fill">warning</span>
                    <span className="text-2xs font-bold uppercase tracking-widest">Auction Loss Risk</span>
                  </div>
                  <p className="stat-number text-3xl text-amber-700">{hasValues ? fmtKES(auctionLoss) : 'KES 0'}</p>
                  <p className="text-amber-600/70 text-xs mt-2">Based on forced auction depreciation rate.</p>
                </div>
                <div className="bg-emerald/5 border border-emerald/20 p-6 rounded-xl">
                  <div className="flex items-center gap-2 mb-3 text-emerald-dark">
                    <span className="material-symbols-outlined text-base icon-fill">verified</span>
                    <span className="text-2xs font-bold uppercase tracking-widest">Private Sale Target</span>
                  </div>
                  <p className="stat-number text-3xl text-emerald-dark">{hasValues ? fmtKES(privateSaleTarget) : 'KES 0'}</p>
                  <p className="text-emerald-dark/60 text-xs mt-2">Strategic positioning for max equity retention.</p>
                </div>
              </div>

              {hasValues && (
                <div className="bg-surface-1 rounded-xl p-5 mb-6 space-y-3 border border-black/5">
                  {[
                    { label: 'Current Equity', value: fmtKES(equity), color: equity >= 0 ? 'text-emerald' : 'text-red-500' },
                    { label: 'Net After Auction', value: fmtKES(auctionNet - l), color: 'text-amber-600' },
                    { label: 'Net After Private Sale', value: fmtKES(privateSaleTarget - l), color: 'text-emerald' },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center text-sm">
                      <span className="text-text-secondary">{row.label}</span>
                      <span className={`font-bold ${row.color}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setBookingOpen(true)}
                className="btn-primary w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">support_agent</span>
                Get Recovery Support
              </button>
            </div>
          </div>

          {/* Why */}
          <div className="lg:col-span-5 space-y-5 reveal reveal-delay-1">
            <div className="card-premium rounded-2xl p-8">
              <h3 className="font-heading font-bold text-navy text-lg mb-5">Why professional recovery?</h3>
              <ul className="space-y-4">
                {[
                  'Protect your credit score from default impacts.',
                  'Negotiate better terms with Kenyan banking institutions.',
                  'Professional valuation that reflects true market demand.',
                  'Legal frameworks protecting your rights throughout the process.',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="material-symbols-outlined text-emerald icon-fill text-base flex-shrink-0 mt-0.5">check_circle</span>
                    <span className="text-text-secondary text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.1) 0%, transparent 60%)' }} />
              <div className="relative z-10">
                <p className="font-editorial text-white/70 text-base italic leading-relaxed">
                  "Strategically navigating the gap between asset value and debt obligation."
                </p>
                <div className="mt-6 pt-6 border-t border-white/8">
                  <p className="stat-number text-2xl text-emerald-light">KSh 4.2M</p>
                  <p className="text-white/40 text-xs mt-1">Recovered for a logistics client facing undervalued auction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
