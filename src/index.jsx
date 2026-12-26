import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* Bootstrap, Fontawesome, Jquery, Popper */
import "bootstrap/dist/css/bootstrap.css";
import '@fortawesome/fontawesome-free/js/all.js';
import { Modal, Tab } from 'bootstrap/dist/js/bootstrap.bundle.min';

import './index.css';
import App from './App';
import license from '../LICENSE?raw';

// Fill the Legal popup in index.html, joining hard-wrapped lines so the text reflows on narrow screens
document.getElementById('licenseText').textContent = license.trim().replace(/([^\n])\n(?!\n)/g, '$1 ');

// The consent banner's Privacy link opens the Privacy tab of the Legal popup
document.addEventListener('click', (event) => {
  if (!event.target.closest('a[href="#privacy-pane"]')) return;
  event.preventDefault();
  Tab.getOrCreateInstance('#privacy-tab').show();
  Modal.getOrCreateInstance('#legalModal').show();
});

var rootNode = document.getElementById('root');
const root = createRoot(rootNode);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
