import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import AboutPage from './pages/AboutPage';
import AtsConsolePage from './pages/AtsConsolePage';
import CareersPage from './pages/CareersPage';
import HomePage from './pages/HomePage';
import ProcxelPage from './pages/ProcxelPage';
import ServicesPage from './pages/ServicesPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#040811] text-slate-100">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/procxel" element={<ProcxelPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/ats" element={<AtsConsolePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
