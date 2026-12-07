import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/caveat/600.css';
import './styles/globals.css';
import App from './App';
import { applyStoredLights } from './lib/lab';

// Restore the remembered lab lights before the first paint (no dark→light flash).
applyStoredLights();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
