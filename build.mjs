// يبني الصفحة كاملة إلى ملف واحد: dist/index.html
// التشغيل: npm install ثم node build.mjs
import * as esbuild from 'esbuild';
import fs from 'fs';

fs.mkdirSync('dist', { recursive: true });

const res = await esbuild.build({
    entryPoints: ['pages/entry.tsx'],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2020'],
    alias: { '@instinct/files': './pages/stubs.tsx' },
    loader: { '.jpg': 'dataurl', '.png': 'dataurl' },
    outdir: 'dist/_tmp',
    write: false,
    logLevel: 'warning',
});

const js = res.outputFiles.find((f) => f.path.endsWith('.js')).text;
const css = res.outputFiles.filter((f) => f.path.endsWith('.css')).map((f) => f.text).join('\n');

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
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
console.log('dist/index.html', (html.length / 1048576).toFixed(1) + 'MB');
