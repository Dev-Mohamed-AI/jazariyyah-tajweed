// دبل كليك على الفيديو: يمين يقدّم ٥ ثواني، وشمال يرجّع ٥.
// مفيش أي لمس لكنترول المتصفح: الكنترول الأصلي بيفضل زي ما هو (تشغيل، شريط تقديم، تكبير)،
// وإحنا بنزوّد الجيستشر بس. بيتثبّت مرة واحدة على كل فيديو في الصفحة، وأي فيديو يتضاف بعد كده برضه.

const STEP = 5;

function clampSeek(v: HTMLVideoElement, dir: number) {
    const d = isFinite(v.duration) && v.duration > 0 ? v.duration : 0;
    let next = v.currentTime + dir * STEP;
    if (next < 0) next = 0;
    if (d && next > d - 0.05) next = Math.max(0, d - 0.05);
    try {
        v.currentTime = next;
    } catch (e) {
        /* المتصفح رفض القفزة */
    }
}

function onDoubleClick(e: MouseEvent) {
    const target = e.target as HTMLElement | null;
    if (!target || !target.closest) return;
    const v = target.closest('video') as HTMLVideoElement | null;
    if (!v) return;
    const r = v.getBoundingClientRect();
    if (!r.width) return;
    e.preventDefault();
    clampSeek(v, e.clientX - r.left < r.width / 2 ? -1 : 1);
}

// يضمن إن أول فريم يبان على الآيفون: playsinline و preload=metadata لو مش موجودين.
function ensureAttrs(root: ParentNode) {
    const vids = root.querySelectorAll('video');
    for (let i = 0; i < vids.length; i++) {
        const v = vids[i] as HTMLVideoElement;
        if (!v.hasAttribute('playsinline')) v.setAttribute('playsinline', '');
        if (!v.getAttribute('preload')) v.setAttribute('preload', 'metadata');
    }
}

export function installVideoPlayer() {
    if (typeof document === 'undefined') return;
    document.addEventListener('dblclick', onDoubleClick, true);
    const start = () => {
        ensureAttrs(document);
        if (typeof MutationObserver === 'undefined') return;
        let pending = false;
        const observer = new MutationObserver((records) => {
            if (pending) return;
            let relevant = false;
            for (let i = 0; i < records.length && !relevant; i++) {
                const added = records[i].addedNodes;
                for (let j = 0; j < added.length; j++) {
                    if (added[j].nodeType === 1) { relevant = true; break; }
                }
            }
            if (!relevant) return;
            pending = true;
            const run = () => { pending = false; ensureAttrs(document); };
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
            else setTimeout(run, 16);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start, { once: true });
}
