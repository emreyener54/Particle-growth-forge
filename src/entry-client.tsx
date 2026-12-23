import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';
import type { Lang } from './copy';
import './styles.css';

const root = document.getElementById('root')!;
const lang: Lang = location.pathname.startsWith('/tr') ? 'tr' : 'en';
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// The published pages arrive already written; the dev server's do not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
