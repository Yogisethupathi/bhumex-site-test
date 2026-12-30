import { HashRouter } from 'react-router-dom';
import GyroscopeCursor from './components/ui/GyroscopeCursor';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <HashRouter>
      <GyroscopeCursor />
      <AppRoutes />
    </HashRouter>
  );
}
