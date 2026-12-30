import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './style.css';
import { Shell } from './layouts/Shell';
import { Dashboard } from './pages/Dashboard';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Shell>
      <Dashboard />
    </Shell>
  </StrictMode>,
);
