import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import VideoModal from './components/VideoModal';
import { useActivateCerrado } from './cierreActivate';
import ActivateCerradoPage from './pages/ActivateCerradoPage';
import CookieBanner from './components/CookieBanner';
import ConfirmacionPage from './pages/ConfirmacionPage';
import HomePage from './pages/HomePage';
import ProgramaPage from './pages/ProgramaPage';
import ListaEsperaPage from './pages/ListaEsperaPage';
// Masterclass "Cesárea" retirada — solo se mantiene la de "los errores"
// import MasterclassPage from './pages/MasterclassPage';
import ActivateMasterclassPage from './pages/ActivateMasterclassPage';
import ListaEsperaAvanzaPage from './pages/ListaEsperaAvanzaPage';
import ListaEsperaActivatePage from './pages/ListaEsperaActivatePage';
import GraciasListaEsperaActivatePage from './pages/GraciasListaEsperaActivatePage';
import ClaseActivatePage from './pages/ClaseActivatePage';
import HistoriaMamenPage from './pages/HistoriaMamenPage';
import ActivateVentaPage from './pages/ActivateVentaPage';
import MasterclassSeptiembrePage from './pages/MasterclassSeptiembrePage';
import GraciasMasterclassPage from './pages/GraciasMasterclassPage';
import GraciasListaEsperaPage from './pages/GraciasListaEsperaPage';
import GraciasAvanzaPage from './pages/GraciasAvanzaPage';
import GraciasAvanzaCompraPage from './pages/GraciasAvanzaCompraPage';
import PrivacidadPage from './pages/PrivacidadPage';
import TerminosPage from './pages/TerminosPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppContent() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const location = useLocation();
  const cerrado = useActivateCerrado();

  useEffect(() => {
    document.body.style.overflow = selectedVideo ? 'hidden' : '';
  }, [selectedVideo]);

  const noHeaderFooter = ['/masterclass', '/gracias-masterclass', '/gracias-lista-espera', '/gracias-avanza', '/lista-espera-activate', '/acceso-prioritario', '/historia-mamen', '/gracias-lista-espera-activate', '/venta-activate', '/clase-gratis'].includes(location.pathname);

  const currentPage = location.pathname === '/programa-4-semanas' ? 'programa'
    : location.pathname === '/confirmacion' ? 'confirmacion'
    : location.pathname === '/lista-espera' ? 'lista-espera'
    : 'home';

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: 'var(--white)', color: 'var(--black)', overflowX: 'hidden' }}>
      <ScrollToTop />
      {!noHeaderFooter && <Header currentPage={currentPage} />}

      <main>
        <Routes>
          <Route path="/" element={<HomePage onVideoClick={setSelectedVideo} />} />
          <Route path="/programa-4-semanas" element={cerrado ? <ActivateCerradoPage /> : <ProgramaPage />} />
          <Route path="/confirmacion" element={<ConfirmacionPage />} />
          <Route path="/lista-espera" element={<ListaEsperaPage />} />
          {/* Masterclass "Cesárea" retirada — redirige a la masterclass activa */}
          <Route path="/masterclass" element={<Navigate to="/masterclass-recuperacion" replace />} />
          <Route path="/masterclass-recuperacion" element={<MasterclassSeptiembrePage />} />
          <Route path="/activate-masterclass" element={cerrado ? <ActivateCerradoPage /> : <ActivateMasterclassPage />} />
          <Route path="/lista-espera-activate" element={cerrado ? <ActivateCerradoPage /> : <ListaEsperaActivatePage />} />
          <Route path="/acceso-prioritario" element={<Navigate to="/programa-4-semanas" replace />} />
          <Route path="/venta-activate" element={cerrado ? <ActivateCerradoPage /> : <ActivateVentaPage />} />
          <Route path="/programa-avanza" element={<ListaEsperaAvanzaPage />} />
          <Route path="/gracias-masterclass" element={<GraciasMasterclassPage />} />
          <Route path="/gracias-lista-espera" element={<GraciasListaEsperaPage />} />
          <Route path="/historia-mamen" element={cerrado ? <ActivateCerradoPage /> : <HistoriaMamenPage />} />
          <Route path="/clase-gratis" element={<ClaseActivatePage />} />
          <Route path="/gracias-lista-espera-activate" element={<GraciasListaEsperaActivatePage />} />
          <Route path="/gracias-avanza" element={<GraciasAvanzaPage />} />
          <Route path="/gracias-avanza-compra" element={<GraciasAvanzaCompraPage />} />
          <Route path="/politica-privacidad" element={<PrivacidadPage />} />
          <Route path="/terminos-y-condiciones" element={<TerminosPage />} />
        </Routes>
      </main>

      {!noHeaderFooter && <Footer />}

      {selectedVideo && (
        <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
      <CookieBanner />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
