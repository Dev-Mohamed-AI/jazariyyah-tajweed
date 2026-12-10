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
<meta name="description" content="الصفحة دي للتدريب على نطق حروف متن الجزرية. لكل حرف صفحته: مخرجه، وشرحه، وصورة المخرج، وتسجيل بصوت الشيخ، وقسم تدريب تسمع فيه نطق الشيخ وتقارن نطقك بيه.">
<meta name="theme-color" content="#1c2a44">
<link rel="icon" type="image/png" sizes="192x192" href="./icons/icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="./icons/icon-512.png">
<link rel="apple-touch-icon" sizes="180x180" href="./icons/apple-touch-icon.png">
<link rel="manifest" href="./manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="الجزرية">
<meta property="og:type" content="website">
<meta property="og:site_name" content="متن المقدمة الجزرية">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="متن المقدمة الجزرية: مخارج الحروف وصفاتها وأحكام التجويد">
<meta property="og:description" content="الصفحة دي للتدريب على نطق حروف متن الجزرية. لكل حرف صفحته: مخرجه، وشرحه، وصورة المخرج، وتسجيل بصوت الشيخ، وقسم تدريب تسمع فيه نطق الشيخ وتقارن نطقك بيه.">
<meta property="og:url" content="https://dev-mohamed-ai.github.io/jazariyyah-tajweed/">
<meta property="og:image" content="https://dev-mohamed-ai.github.io/jazariyyah-tajweed/images/og-cover.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="متن المقدمة الجزرية">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="متن المقدمة الجزرية: مخارج الحروف وصفاتها وأحكام التجويد">
<meta name="twitter:description" content="الصفحة دي للتدريب على نطق حروف متن الجزرية. لكل حرف صفحته: مخرجه، وشرحه، وصورة المخرج، وتسجيل بصوت الشيخ، وقسم تدريب تسمع فيه نطق الشيخ وتقارن نطقك بيه.">
<meta name="twitter:image" content="https://dev-mohamed-ai.github.io/jazariyyah-tajweed/images/og-cover.png">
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
