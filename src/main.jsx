import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { addLanguageToAddress } from './navigation.js';
import './styles/base.css';
import App from './App.jsx';

addLanguageToAddress();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
