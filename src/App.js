import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import VideoModal from './components/VideoModal';
import CookieBanner from './components/CookieBanner';
import ConfirmacionPage from './pages/ConfirmacionPage';
import HomePage from './pages/HomePage';
// Masterclass "Cesárea" retirada — solo se mantiene la de "los errores"
// import MasterclassPage from './pages/MasterclassPage';
import ListaEsperaAvanzaPage from './pages/ListaEsperaAvanzaPage';
import GraciasListaEsperaActivatePage from './pages/GraciasListaEsperaActivatePage';
import ClaseActivatePage from './pages/ClaseActivatePage';
import MasterclassSeptiembrePage from './pages/MasterclassSeptiembrePage';
import GraciasMasterclassPage from './pages/GraciasMasterclassPage';
import GraciasAvanzaPage from './pages/GraciasAvanzaPage';
import GraciasAvanzaCompraPage from './pages/GraciasAvanzaCompraPage';
import PrivacidadPage from './pages/PrivacidadPage';
import TerminosPage from './pages/TerminosPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const RUTAS_ACTIVATE = [
  '/programa-4-semanas',
  '/lista-espera',
  '/activate-masterclass',
  '/lista-espera-activate',
  '/acceso-prioritario',
  '/venta-activate',
  '/historia-mamen',
  '/gracias-lista-espera',
];

// Conserva lo que venga detrás del enlace (?utm_source=…) para no perder la medición.
function IrAAvanza() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: '/programa-avanza', search }} replace />;
}

function AppContent() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = selectedVideo ? 'hidden' : '';
  }, [selectedVideo]);

  const noHeaderFooter = ['/masterclass', '/gracias-masterclass', '/gracias-avanza', '/gracias-lista-espera-activate', '/clase-gratis'].includes(location.pathname);

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: 'var(--white)', color: 'var(--black)', overflowX: 'hidden' }}>
      <ScrollToTop />
      {!noHeaderFooter && <Header />}

      <main>
        <Routes>
          <Route path="/" element={<HomePage onVideoClick={setSelectedVideo} />} />
          <Route path="/confirmacion" element={<ConfirmacionPage />} />
          {/* Masterclass "Cesárea" retirada — redirige a la masterclass activa */}
          <Route path="/masterclass" element={<Navigate to="/masterclass-recuperacion" replace />} />
          <Route path="/masterclass-recuperacion" element={<MasterclassSeptiembrePage />} />
          {/* Actívate ya no se vende: sus páginas antiguas llevan a Avanza (Susana, 1/01/2027) */}
          {RUTAS_ACTIVATE.map((ruta) => <Route key={ruta} path={ruta} element={<IrAAvanza />} />)}
          <Route path="/programa-avanza" element={<ListaEsperaAvanzaPage />} />
          <Route path="/gracias-masterclass" element={<GraciasMasterclassPage />} />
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
