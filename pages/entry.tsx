import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '../src/App';
import { installVideoPlayer } from '../src/videoplayer';
import '../src/style.css';
import './vars.css';
import './pages.css';

createRoot(document.getElementById('root')!).render(
    <>
        <App />
    </>
);

// مشغل الفيديو الواحد: بيتثبّت على كل فيديو في الصفحة وأي فيديو يتضاف بعد كده.
installVideoPlayer();
