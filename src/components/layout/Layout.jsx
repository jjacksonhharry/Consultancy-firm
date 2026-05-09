import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomNav from '../shared/MobileBottomNav';
import BookingModal from '../forms/BookingModal';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="pt-[68px] flex-1 page-enter pb-16 md:pb-0">{children}</main>
      <Footer />
      <MobileBottomNav />
      <BookingModal />
    </div>
  );
}
