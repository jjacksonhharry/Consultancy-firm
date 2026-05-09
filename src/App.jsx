import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Packages from './pages/Packages';
import Insights from './pages/Insights';
import About from './pages/About';
import Contact from './pages/Contact';
import ProfitCalculator from './pages/ProfitCalculator';
import VehicleEstimator from './pages/VehicleEstimator';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/tools/profit" element={<ProfitCalculator />} />
            <Route path="/tools/vehicle" element={<VehicleEstimator />} />
            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}
