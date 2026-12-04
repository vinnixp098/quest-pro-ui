import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';

const DashboardPage     = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const SimuladosPage     = lazy(() => import('./pages/SimuladosPage').then((m) => ({ default: m.SimuladosPage })));
const SimulacaoAtualPage = lazy(() => import('./pages/SimulacaoAtualPage').then((m) => ({ default: m.SimulacaoAtualPage })));
const RevisaoPage       = lazy(() => import('./pages/RevisaoPage').then((m) => ({ default: m.RevisaoPage })));
const DesempenhoPage    = lazy(() => import('./pages/DesempenhoPage').then((m) => ({ default: m.DesempenhoPage })));
const ObjetivoPage      = lazy(() => import('./pages/ObjetivoPage').then((m) => ({ default: m.ObjetivoPage })));
const ConquistasPage    = lazy(() => import('./pages/ConquistasPage').then((m) => ({ default: m.ConquistasPage })));

function PageLoader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px', color: 'var(--text-muted)' }}>
      Carregando...
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                  element={<DashboardPage />} />
            <Route path="/simulados"         element={<SimuladosPage />} />
            <Route path="/simulados/atual"   element={<SimulacaoAtualPage />} />
            <Route path="/revisao"           element={<RevisaoPage />} />
            <Route path="/desempenho"        element={<DesempenhoPage />} />
            <Route path="/objetivo"          element={<ObjetivoPage />} />
            <Route path="/conquistas"        element={<ConquistasPage />} />
          </Routes>
        </Suspense>
      </AppLayout>
    </BrowserRouter>
  );
}
