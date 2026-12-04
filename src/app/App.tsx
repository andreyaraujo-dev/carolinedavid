import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { Home } from './pages/Home';
import { CasePage } from './pages/CasePage';

/**
 * Ao trocar de rota, volta ao topo. Se a URL trouxer um hash (ex.: /#trabalhos),
 * rola até a seção correspondente.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/*
        O Motion não reduz movimento sozinho: o padrão da biblioteca é
        `reducedMotion: 'never'`. Com "user", toda animação de transform
        (parallax, reveals, entrada do modal) obedece à preferência do sistema.
      */}
      <MotionConfig reducedMotion="user">
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case/:id" element={<CasePage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </MotionConfig>
    </BrowserRouter>
  );
}
