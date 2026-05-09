import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function BookingModal() {
  const { bookingOpen, setBookingOpen } = useApp();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setBookingOpen(false);
    }, 3000);
  };

  if (!bookingOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(10,15,30,0.6)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && setBookingOpen(false)}
    >
      <div className="bg-warm-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-modal overflow-hidden border border-black/6 animate-[fadeUp_0.3s_cubic-bezier(0.16,1,0.3,1)]">

        {/* Header */}
        <div className="px-7 py-5 border-b border-black/6 flex items-start justify-between">
          <div>
            <h2 className="font-heading font-bold text-navy text-lg">Book a free consultation</h2>
            <p className="text-text-muted text-xs mt-0.5">We respond within 24 hours, guaranteed.</p>
          </div>
          <button
            onClick={() => setBookingOpen(false)}
            className="w-8 h-8 rounded-lg bg-surface-1 flex items-center justify-center text-text-muted hover:text-navy hover:bg-surface-2 transition-all ml-4 flex-shrink-0"
            aria-label="Close"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-7 overflow-y-auto max-h-[75vh]">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-5">
                <span className="material-symbols-outlined text-emerald text-3xl icon-fill">check_circle</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-navy mb-2">Request received.</h3>
              <p className="text-text-secondary text-sm">We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-navy block mb-1.5">Full Name</label>
                  <input type="text" placeholder="John Doe" required className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy block mb-1.5">Email</label>
                  <input type="email" placeholder="john@company.co.ke" required className="input-field" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-navy block mb-1.5">Phone</label>
                  <input type="tel" placeholder="+254 700 000 000" className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy block mb-1.5">Service</label>
                  <select className="input-field">
                    <option>Retail Pricing Strategy</option>
                    <option>Vehicle Recovery</option>
                    <option>Business Systems</option>
                    <option>Advisory</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-navy block mb-1.5">What's your main challenge?</label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe the problem you're trying to solve..."
                  className="textarea-field"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full py-4 rounded-xl text-sm font-semibold mt-2"
              >
                Confirm Booking
              </button>
              <p className="text-text-muted text-xs text-center">
                No commitment. First call is always free.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
