import { useEffect, useRef, useState } from 'react';

import { COMPANY, COPY, EMAIL, STORE, type Copy, type Lang } from './copy';
import Hero from './Hero';
import { Mark } from './Mark';

type AppId = keyof typeof STORE;

/** Whole pictures, a rowful at a time, inside the page's own margins. One opens larger. */
function Gallery({ app, lang, t, labels }: { app: AppId; lang: Lang; t: Copy[AppId]; labels: Copy['gallery'] }) {
  const list = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [end, setEnd] = useState({ left: true, right: false });
  const [open, setOpen] = useState<number | null>(null);
  const last = t.shots.length - 1;
  const src = (n: number, w: number) => `/img/${app}/${lang}/${n}-${w}.webp`;

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const read = () => setEnd({ left: el.scrollLeft < 4, right: el.scrollLeft > el.scrollWidth - el.clientWidth - 4 });
    read();
    el.addEventListener('scroll', read, { passive: true });
    addEventListener('resize', read);
    return () => {
      el.removeEventListener('scroll', read);
      removeEventListener('resize', read);
    };
  }, []);

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const turn = (by: number) => {
    const el = list.current;
    el?.scrollBy({ left: by * el.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const step = (by: number) => setOpen((i) => (i === null ? i : Math.min(last, Math.max(0, i + by))));

  return (
    <div className="wrap gallery">
      <ul ref={list} aria-label={t.gallery}>
        {t.shots.map(({ n, alt }, i) => (
          <li key={n}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`${labels.open}: ${alt}`}>
              <img
                src={src(n, 600)}
                srcSet={`${src(n, 300)} 300w, ${src(n, 600)} 600w`}
                sizes="220px"
                width={600}
                height={1304}
                loading="lazy"
                decoding="async"
                alt={alt}
              />
            </button>
          </li>
        ))}
      </ul>
      <div className="turn">
        <Arrow left onClick={() => turn(-1)} disabled={end.left} label={labels.prev} />
        <Arrow onClick={() => turn(1)} disabled={end.right} label={labels.next} />
      </div>
      <dialog
        ref={dialog}
        aria-label={t.gallery}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        {open !== null && (
          <>
            <img src={src(t.shots[open].n, 1000)} width={1000} height={2173} alt={t.shots[open].alt} />
            <div className="turn">
              <Arrow left onClick={() => step(-1)} disabled={open === 0} label={labels.prevOne} />
              <span>
                {open + 1} / {last + 1}
              </span>
              <Arrow onClick={() => step(1)} disabled={open === last} label={labels.nextOne} />
              <button type="button" className="close" onClick={() => dialog.current?.close()}>
                {labels.close}
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

function Arrow({ left, label, ...rest }: { left?: boolean; label: string; onClick: () => void; disabled: boolean }) {
  return (
    <button type="button" className="arrow" aria-label={label} {...rest}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={left ? 'M14 6l-6 6 6 6' : 'M10 6l6 6-6 6'} />
      </svg>
    </button>
  );
}

function Product({ app, lang, t }: { app: AppId; lang: Lang; t: Copy }) {
  const p = t[app];
  return (
    <section className={`product ${app}`} id={app} aria-labelledby={`${app}-name`}>
      <div className="wrap">
        <div className="intro">
          <div>
            <div className="name">
              <img src={`/img/icon-${app}.webp`} alt="" width={64} height={64} loading="lazy" />
              <h2 id={`${app}-name`}>{p.name}</h2>
            </div>
            <p className="line">{p.line}</p>
            <p className="body">{p.body}</p>
            <a className="button" href={STORE[app]}>
              {p.store}
            </a>
          </div>
          <dl>
            {p.facts.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Gallery app={app} lang={lang} t={p} labels={t.gallery} />
      <p className="wrap note">{p.note}</p>
    </section>
  );
}

export default function App({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const f = t.footer;
  const hash = `#${lang}`;
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header>
        <nav aria-label={t.nav.label}>
          <a className="brand" href={lang === 'tr' ? '/tr/' : '/'}>
            <Mark />
            Yener Solutions
          </a>
          <a className="link" href="#earthsafe">
            {t.nav.apps}
          </a>
          <a className="link" href="#services">
            {t.nav.services}
          </a>
          <a className="link" href="#contact">
            {t.nav.contact}
          </a>
          <a className="lang" href={lang === 'tr' ? '/' : '/tr/'} hrefLang={lang === 'tr' ? 'en' : 'tr'} aria-label={t.nav.otherLabel}>
            {t.nav.other}
          </a>
        </nav>
      </header>
      <main id="main">
        <Hero t={t.hero} />
        <Product app="earthsafe" lang={lang} t={t} />
        <Product app="starslicer" lang={lang} t={t} />
        <section className="wrap services" id="services" aria-labelledby="services-title">
          <div>
            <h2 id="services-title">{t.services.title}</h2>
            <p className="body">{t.services.body}</p>
          </div>
          <dl>
            {t.services.items.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="wrap contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{t.contact.title}</h2>
          <p className="body">{t.contact.body}</p>
          <div className="reach">
            <a className="button" href={`mailto:${EMAIL}`}>
              {t.contact.button}
            </a>
            <span className="address">{EMAIL}</span>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div className="docs">
          <p>
            <strong>EarthSafe</strong>
            <a href={`/earthsafe-privacy.html${hash}`}>{f.privacy}</a>
            <a href={`/earthsafe-terms.html${hash}`}>{f.terms}</a>
          </p>
          <p>
            <strong>Star Slicer</strong>
            <a href={`/starslicer-privacy.html${hash}`}>{f.privacy}</a>
            <a href={`/starslicer-terms.html${hash}`}>{f.terms}</a>
            <a href={`/starslicer-support.html${hash}`}>{f.support}</a>
          </p>
          <p>
            <strong>Cosmic Birth Chart</strong>
            <a href={`/privacy.html${hash}`}>{f.privacy}</a>
            <a href={`/terms.html${hash}`}>{f.terms}</a>
          </p>
        </div>
        <p className="legal">
          © 2026 {f.rights}
          <br />
          {COMPANY}
        </p>
      </footer>
    </>
  );
}
