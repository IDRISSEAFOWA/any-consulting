import React from 'react';
import ReactDOM from 'react-dom/client';
import './style-modern.css';
import AppRouter from './router';

// Initialize the React app
const root = ReactDOM.createRoot(
  document.getElementById('app') as HTMLElement
);

root.render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);
