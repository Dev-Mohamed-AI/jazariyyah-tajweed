import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '../src/App';
import '../src/style.css';
import './vars.css';
import './pages.css';

function Notice() {
    return (
        <div className="pg-notice" dir="rtl">
            نسخة المستودع: النصوص واللوحات فقط. أما تسجيلات الشيخ الصوتية فمضمّنة في{' '}
            <a href="https://files.instinct.com/z8nt5ccnqqi2">الصفحة المنشورة</a>.
        </div>
    );
}

createRoot(document.getElementById('root')!).render(
    <>
        <Notice />
        <App />
    </>
);
