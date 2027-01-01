import { lazy, Suspense } from 'react';
import { HashRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

const GyroscopeCursor = lazy(() => import('./components/ui/GyroscopeCursor'));

const hasFinePointer =
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(pointer: fine)').matches;

export default function App() {
  return (
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {hasFinePointer && (
        <Suspense fallback={null}>
          <GyroscopeCursor />
        </Suspense>
      )}
      <AppRoutes />
    </HashRouter>
  );
}
