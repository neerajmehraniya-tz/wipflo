import { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Queries from './features/queries/Queries.jsx';
import AllScreens from './pages/AllScreens.jsx';
import ComponentGallery from './pages/ComponentGallery.jsx';
import { ROUTES } from './routes.js';

export default function App() {
  // Prototype links use href="#"; keep them from changing the route.
  useEffect(() => {
    const stop = (e) => { const a = e.target.closest && e.target.closest('a[href="#"]'); if (a) e.preventDefault(); };
    document.addEventListener('click', stop, true);
    return () => document.removeEventListener('click', stop, true);
  }, []);
  return (
    <HashRouter>
      <Routes>
        {ROUTES.map((r) => (
          <Route key={r.path} path={r.path} element={<Queries key={r.path} preset={r.preset} />} />
        ))}
        <Route path="/all-screens" element={<AllScreens />} />
        <Route path="/components" element={<ComponentGallery />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
