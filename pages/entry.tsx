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

// دبل كليك ٥ ثواني على أي فيديو، من غير ما نلمس كنترول المتصفح.
installVideoPlayer();
