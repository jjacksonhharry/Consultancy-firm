import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const navLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Packages', to: '/packages' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { setBookingOpen, navScrolled } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // On the home hero: dark/transparent mode. On all other pages or after scroll: light mode.
  const isDark = isHome && !navScrolled;

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={
        navScrolled
          ? { background: 'rgba(253,252,250,0.97)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(0,0,0,0.06)' }
          : isHome
          ? { background: 'rgba(10,15,30,0.55)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }
          : { background: '#fdfcfa', borderBottom: '1px solid rgba(0,0,0,0.06)' }
      }
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-[68px]">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emerald flex items-center justify-center">
            <span className="font-heading font-bold text-white text-xs tracking-tight">HC</span>
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="font-heading font-semibold text-sm tracking-tight transition-colors"
              style={{ color: isDark ? '#ffffff' : '#0a0f1e' }}
            >
              Harry Consultancy
            </span>
            <span
              className="text-2xs font-medium tracking-widest uppercase transition-colors"
              style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#9ca3af' }}
            >
              Strategic Advisory
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
              style={{
                color: pathname === l.to
                  ? '#16a37a'
                  : isDark
                  ? 'rgba(255,255,255,0.85)'
                  : '#4b5563',
                background: pathname === l.to
                  ? isDark ? 'rgba(255,255,255,0.1)' : 'rgba(22,163,122,0.07)'
                  : 'transparent',
              }}
              onMouseEnter={e => {
                if (pathname !== l.to) {
                  e.currentTarget.style.color = isDark ? '#ffffff' : '#0a0f1e';
                  e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)';
                }
              }}
              onMouseLeave={e => {
                if (pathname !== l.to) {
                  e.currentTarget.style.color = isDark ? 'rgba(255,255,255,0.85)' : '#4b5563';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setBookingOpen(true)}
            className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-soft"
            style={
              isDark
                ? { background: '#16a37a', color: '#ffffff', boxShadow: '0 8px 20px rgba(22,163,122,0.25)' }
                : { background: '#0a0f1e', color: '#ffffff' }
            }
            onMouseEnter={e => {
              e.currentTarget.style.transform = isDark ? 'translateY(-1px)' : 'none';
              e.currentTarget.style.boxShadow = isDark ? '0 12px 28px rgba(22,163,122,0.35)' : 'none';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = isDark ? '0 8px 20px rgba(22,163,122,0.25)' : 'none';
            }}
          >
            Book a Call
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg"
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: isDark ? '#ffffff' : '#0a0f1e',
                transform: menuOpen ? 'rotate(45deg) translateY(8px)' : 'none',
              }} />
            <span className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: isDark ? '#ffffff' : '#0a0f1e',
                opacity: menuOpen ? 0 : 1,
              }} />
            <span className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: isDark ? '#ffffff' : '#0a0f1e',
                transform: menuOpen ? 'rotate(-45deg) translateY(-8px)' : 'none',
              }} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-spring ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(253,252,250,0.98)', backdropFilter: 'blur(20px)' }}
      >
        <div className="px-5 pt-2 pb-6 space-y-1 border-t border-black/5">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                pathname === l.to
                  ? 'bg-emerald/8 text-emerald'
                  : 'text-charcoal hover:bg-surface-1'
              }`}
            >
              {l.label}
              <span className="material-symbols-outlined text-base text-text-muted">chevron_right</span>
            </Link>
          ))}
          <div className="pt-3">
            <button
              onClick={() => { setBookingOpen(true); setMenuOpen(false); }}
              className="w-full py-3.5 bg-navy text-white rounded-xl text-sm font-semibold hover:bg-navy-light transition-colors"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
