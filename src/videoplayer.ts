// مشغّل فيديو واحد لكل فيديوهات الموقع.
// بيتثبّت أوتوماتيك على أي <video> في الصفحة، واللي هيتحط بعد كده برضه،
// فمش محتاج أي كود لكل فيديو على حدة.
// فيه: شريط تقديم بيتحرك مع الوقت، تشغيل وإيقاف، الوقت، زرار تكبير،
// ودبل كليك يمين +٥ ثواني وشمال −٥ ثواني.

const STEP = 5;

const SVG_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const SVG_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
const SVG_FULL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4V4zm10 0h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm14 0h2v6h-6v-2h4v-4z"/></svg>';

type Skin = {
    bar: HTMLElement;
    video: HTMLVideoElement;
};

const skins: Skin[] = [];

function el(tag: string, cls: string): HTMLElement {
    const node = document.createElement(tag);
    node.className = cls;
    return node;
}

function fmt(t: number): string {
    const x = isFinite(t) && t > 0 ? t : 0;
    const m = Math.floor(x / 60);
    const s = Math.floor(x % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
}

function upgrade(video: HTMLVideoElement) {
    const parent = video.parentNode;
    if (!parent) return;
    (video as unknown as { __mkVp?: boolean }).__mkVp = true;

    // الكنترول الافتراضي بيتشال في الحجم العادي (شريطنا بيقوم بالواجب)،
    // وبيرجع تاني وقت التكبير عشان يبقى فيه زرار خروج وشريط جوه الشاشة الكاملة.
    video.removeAttribute('controls');
    video.controls = false;

    const bar = el('div', 'mk-player mk-vp');
    bar.setAttribute('dir', 'ltr');

    const scrub = el('div', 'mk-scrub');
    scrub.setAttribute('role', 'slider');
    scrub.setAttribute('tabindex', '0');
    scrub.setAttribute('aria-valuemin', '0');
    scrub.setAttribute('aria-valuemax', '100');
    scrub.setAttribute('aria-valuenow', '0');
    scrub.setAttribute('aria-label', 'شريط التقديم');

    const rail = el('span', 'mk-scrub-rail');
    rail.setAttribute('aria-hidden', 'true');
    const fill = el('span', 'mk-scrub-fill');
    fill.setAttribute('aria-hidden', 'true');
    const knob = el('span', 'mk-scrub-knob');
    knob.setAttribute('aria-hidden', 'true');
    fill.style.width = '0%';
    knob.style.left = '0%';
    scrub.appendChild(rail);
    scrub.appendChild(fill);
    scrub.appendChild(knob);

    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'mk-play mk-vp-play';
    play.setAttribute('aria-label', 'تشغيل');
    play.innerHTML = SVG_PLAY;

    const time = el('span', 'mk-time mk-vp-time');
    time.textContent = '0:00 / 0:00';

    const full = document.createElement('button');
    full.type = 'button';
    full.className = 'mk-tool mk-tool-ic mk-vp-full';
    full.setAttribute('aria-label', 'تكبير');
    full.innerHTML = SVG_FULL;

    bar.appendChild(scrub);
    bar.appendChild(play);
    bar.appendChild(time);
    bar.appendChild(full);
    parent.insertBefore(bar, video.nextSibling);

    const total = () => (isFinite(video.duration) && video.duration > 0 ? video.duration : 0);

    const sync = () => {
        const d = total();
        const pct = d ? Math.min(100, Math.max(0, (video.currentTime / d) * 100)) : 0;
        fill.style.width = pct + '%';
        knob.style.left = pct + '%';
        scrub.setAttribute('aria-valuenow', String(Math.round(pct)));
        time.textContent = fmt(video.currentTime) + ' / ' + fmt(d);
    };

    const setIcon = () => {
        play.innerHTML = video.paused ? SVG_PLAY : SVG_PAUSE;
        play.setAttribute('aria-label', video.paused ? 'تشغيل' : 'إيقاف');
    };

    const jump = (seconds: number) => {
        const d = total();
        let next = video.currentTime + seconds;
        if (next < 0) next = 0;
        if (d && next > d - 0.05) next = Math.max(0, d - 0.05);
        video.currentTime = next;
        sync();
    };

    play.addEventListener('click', () => {
        if (video.paused) {
            const p = video.play();
            if (p && p.catch) p.catch(() => { /* المتصفح رفض التشغيل */ });
        } else {
            video.pause();
        }
    });

    let dragging = false;
    const seekTo = (clientX: number) => {
        const d = total();
        if (!d) return;
        const r = scrub.getBoundingClientRect();
        if (!r.width) return;
        const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
        video.currentTime = p * d;
        sync();
    };
    scrub.addEventListener('pointerdown', (e) => {
        dragging = true;
        try { scrub.setPointerCapture(e.pointerId); } catch { /* لا شيء */ }
        seekTo(e.clientX);
    });
    scrub.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        e.preventDefault();
        seekTo(e.clientX);
    });
    const stopDrag = (e: PointerEvent) => {
        dragging = false;
        try { scrub.releasePointerCapture(e.pointerId); } catch { /* لا شيء */ }
    };
    scrub.addEventListener('pointerup', stopDrag);
    scrub.addEventListener('pointercancel', stopDrag);
    scrub.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); jump(-STEP); }
        if (e.key === 'ArrowRight') { e.preventDefault(); jump(STEP); }
    });

    // دبل كليك: يمين الفيديو يقدّم ٥ ثواني، شماله يرجّع ٥.
    video.addEventListener('dblclick', (e) => {
        const r = video.getBoundingClientRect();
        if (!r.width) return;
        e.preventDefault();
        jump((e.clientX - r.left) < r.width / 2 ? -STEP : STEP);
    });

    full.addEventListener('click', () => {
        const anyDoc = document as unknown as { exitFullscreen?: () => void };
        const anyV = video as unknown as {
            webkitEnterFullscreen?: () => void;
            requestFullscreen?: () => Promise<void> | void;
        };
        if (document.fullscreenElement === video) {
            if (anyDoc.exitFullscreen) anyDoc.exitFullscreen();
            return;
        }
        if (anyV.webkitEnterFullscreen) { anyV.webkitEnterFullscreen(); return; }
        const p = anyV.requestFullscreen ? anyV.requestFullscreen() : null;
        if (p && typeof (p as Promise<void>).catch === 'function') (p as Promise<void>).catch(() => { /* لا شيء */ });
    });

    document.addEventListener('fullscreenchange', () => {
        if (!video.isConnected) return;
        const inFull = document.fullscreenElement === video;
        video.controls = inFull;
        if (inFull) video.setAttribute('controls', '');
        else video.removeAttribute('controls');
    });

    video.addEventListener('timeupdate', sync);
    video.addEventListener('durationchange', sync);
    video.addEventListener('loadedmetadata', sync);
    video.addEventListener('seeked', sync);
    video.addEventListener('play', setIcon);
    video.addEventListener('pause', setIcon);
    video.addEventListener('ended', setIcon);

    skins.push({ bar, video });
    sync();
    setIcon();
}

function scan() {
    for (let i = skins.length - 1; i >= 0; i--) {
        if (!skins[i].video.isConnected) {
            skins[i].bar.remove();
            skins.splice(i, 1);
        }
    }
    const all = document.querySelectorAll('video');
    for (let i = 0; i < all.length; i++) {
        const v = all[i] as HTMLVideoElement;
        if ((v as unknown as { __mkVp?: boolean }).__mkVp) continue;
        // اللوحات المتحركة المتزامنة مع تسجيل الشيخ: مقفولة الصوت ومفيهاش كنترول،
        // وشريط تقديم عليها هيخرب التزامن، فبنسبها زي ما هي.
        if (v.muted && !v.hasAttribute('controls')) continue;
        upgrade(v);
    }
}

export function installVideoPlayer() {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    let pending = false;
    const run = () => {
        pending = false;
        scan();
    };
    const start = () => {
        scan();
        const observer = new MutationObserver((records) => {
            if (pending) return;
            let relevant = false;
            for (let i = 0; i < records.length && !relevant; i++) {
                const r = records[i];
                if (r.removedNodes.length) { relevant = true; break; }
                for (let j = 0; j < r.addedNodes.length; j++) {
                    if (r.addedNodes[j].nodeType === 1) { relevant = true; break; }
                }
            }
            if (!relevant) return;
            pending = true;
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
            else setTimeout(run, 16);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start, { once: true });
}
