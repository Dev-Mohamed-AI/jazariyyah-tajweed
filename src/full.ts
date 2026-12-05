// ملفات صوت الحروف الكاملة (من أول الفيديو لآخره)، بصوت الشيخ أيمن سويد.
// تُحمَّل عند الطلب فقط: كل حرف ملف منفصل، ولا صوت مضمَّن في الصفحة.
const LETTERS = [
    'hamza', 'ha', 'ain', 'haa', 'ghain', 'kha', 'qaf', 'kaf', 'jeem', 'sheen',
    'ya', 'daad', 'lam', 'nun', 'ra', 'ta', 'dal', 'taa', 'saad', 'seen',
    'zay', 'zha', 'dhal', 'tha', 'fa', 'ba', 'mim', 'waw2',
];

// الصفحة المستضافة لا تسمح بطلبات خارج أصلها، فتُستخدم الملفات الكاملة على نسخة GitHub Pages فقط.
const ON_PAGES = typeof location !== 'undefined' && /(^|\.)github\.io$/.test(location.hostname);
const BASE = './audio/';

export const useFullAudio = ON_PAGES;

export const fullAudio: Record<string, string> = Object.fromEntries(
    LETTERS.map((k) => [k, `${BASE}${k}.mp3`]),
);
