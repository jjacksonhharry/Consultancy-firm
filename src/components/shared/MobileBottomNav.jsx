import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const items = [
  { label: 'Home', to: '/', icon: 'home' },
  { label: 'Services', to: '/services', icon: 'business_center' },
  { label: 'Insights', to: '/insights', icon: 'article' },
  { label: 'Contact', to: '/contact', icon: 'contact_support' },
];

export default function MobileBottomNav() {
  const { setBookingOpen } = useApp();
  const { pathname } = useLocation();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(253,252,250,0.97)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.06)',
      }}
    >
      <div className="flex justify-around items-center h-16 px-2">
        {items.slice(0, 2).map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex flex-col items-center gap-0.5 px-3 py-1"
          >
            <span
              className={`material-symbols-outlined text-xl transition-colors ${
                pathname === item.to ? 'text-emerald' : 'text-text-muted'
              }`}
            >
              {item.icon}
            </span>
            <span
              className={`text-[10px] font-medium transition-colors ${
                pathname === item.to ? 'text-emerald' : 'text-text-muted'
              }`}
            >
              {item.label}
            </span>
          </Link>
        ))}

        {/* Center booking button */}
        <button
          onClick={() => setBookingOpen(true)}
          className="-mt-5 flex flex-col items-center gap-0.5"
          aria-label="Book consultation"
        >
          <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center shadow-float">
            <span className="material-symbols-outlined text-white text-xl">calendar_today</span>
          </div>
          <span className="text-[10px] font-medium text-text-muted mt-0.5">Book</span>
        </button>

        {items.slice(2).map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex flex-col items-center gap-0.5 px-3 py-1"
          >
            <span
              className={`material-symbols-outlined text-xl transition-colors ${
                pathname === item.to ? 'text-emerald' : 'text-text-muted'
              }`}
            >
              {item.icon}
            </span>
            <span
              className={`text-[10px] font-medium transition-colors ${
                pathname === item.to ? 'text-emerald' : 'text-text-muted'
              }`}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
