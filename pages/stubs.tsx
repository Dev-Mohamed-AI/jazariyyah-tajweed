import React from 'react';

export function FileRouter({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

export function FileCard({ children, lang, dir }: { children: React.ReactNode; lang?: string; dir?: string }) {
    return (
        <div className="pg-card" lang={lang} dir={dir}>
            {children}
        </div>
    );
}

export function Header({ title, intro, fact }: { title?: React.ReactNode; intro?: React.ReactNode; fact?: React.ReactNode }) {
    return (
        <header className="pg-header">
            {title ? <h1 className="pg-title">{title}</h1> : null}
            {intro ? <p className="pg-sub">{intro}</p> : null}
            {fact ? <div className="pg-meta">{fact}</div> : null}
        </header>
    );
}

export function Group({ children, label, heading, id }: { children: React.ReactNode; label?: string; heading?: React.ReactNode; id?: string }) {
    return (
        <section className="pg-group" id={id} aria-label={label}>
            {heading ? <h2 className="pg-group-title">{heading}</h2> : null}
            {children}
        </section>
    );
}

export function Caption({ children }: { children: React.ReactNode }) {
    return <p className="pg-caption">{children}</p>;
}

export function Figure({ src, alt, caption }: { src: string; alt?: string; caption?: string }) {
    return (
        <figure className="pg-figure">
            <img src={src} alt={alt || ''} loading="lazy" />
            {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
    );
}

export function Closing({ children }: { children: React.ReactNode }) {
    return <footer className="pg-closing">{children}</footer>;
}
