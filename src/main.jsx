/* 
 * Core React dependencies for compiling/mounting the virtual DOM
 * and forcing strict coding standards in development.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* Main App container component which contains routing and theme wrapper */
import App from './App';

/* Tailwind CSS base, utilities, layouts, and custom animations */
import './index.css';

/* 
 * Query the document for the HTML element with id "root" to mount
 * the React application virtual tree inside it in StrictMode.
 */
const rootElement = document.getElementById('root');
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);

