import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '../src/App';
import '../src/style.css';
import './vars.css';
import './pages.css';

createRoot(document.getElementById('root')!).render(
    <>
        <App />
    </>
);
