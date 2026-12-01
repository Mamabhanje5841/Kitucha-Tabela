import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { businessConfig } from './config/businessConfig';
import App from './App';
import './styles/index.css';

// Eagerly preload Kittu's intro portrait and official brand logo as early as possible
if (typeof document !== 'undefined') {
  const preloadAssets = [businessConfig.media.hero.src, businessConfig.media.logo.src].filter(
    Boolean
  );
  preloadAssets.forEach((href) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = href;
    document.head.appendChild(link);
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
