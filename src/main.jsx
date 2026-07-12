import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
/* Tailwind base styles and custom CSS layers */
import './index.css';

/* Mount the React application to the DOM root element */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
