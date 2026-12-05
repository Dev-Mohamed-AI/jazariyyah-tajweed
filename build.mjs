import * as esbuild from 'esbuild';
import fs from 'fs';

// لا صوت مضمَّن في الصفحة: كل مقطع ملف mp3 منفصل داخل مجلد audio/ بالريبو.
fs.mkdirSync('dist/assets', { recursive: true });

let js = '', css = '';
const res = await esbuild.build({
    entryPoints: ['pages/entry.tsx'],
    bundle: true, minify: true, format: 'iife', target: ['es2020'],
    alias: { '@instinct/files': './pages/stubs.tsx' },

    outdir: 'dist/_tmp', write: false, logLevel: 'warning',
});
js = res.outputFiles.find((f) => f.path.endsWith('.js')).text;
css = res.outputFiles.filter((f) => f.path.endsWith('.css')).map((f) => f.text).join('\n');

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<title>متن المقدمة الجزرية: مخارج الحروف وصفاتها وأحكام التجويد</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`;
fs.writeFileSync('dist/index.html', html);
console.log('index.html', (html.length / 1048576).toFixed(2) + 'MB');
