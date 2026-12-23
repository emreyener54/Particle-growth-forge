import { useEffect, useRef, useState } from 'react';

import { COMPANY, COPY, EMAIL, STORE, type Copy, type Lang } from './copy';
import Hero from './Hero';
import { Mark } from './Mark';

type AppId = keyof typeof STORE;

function Gallery({ app, lang, t, labels }: { app: AppId; lang: Lang; t: Copy[AppId]; labels: Copy['gallery'] }) {
  const list = useRef<HTMLUListElement>(null);
  const [end, setEnd] = useState({ left: true, right: false });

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

  const turn = (by: number) => {
    const el = list.current;
    el?.scrollBy({ left: by * el.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <div className="gallery">
      <ul ref={list} tabIndex={0} aria-label={t.gallery}>
        {t.shots.map(({ n, alt }) => (
          <li key={n}>
            <img
              src={`/img/${app}/${lang}/${n}-600.webp`}
              srcSet={`/img/${app}/${lang}/${n}-300.webp 300w, /img/${app}/${lang}/${n}-600.webp 600w`}
              sizes="(min-width: 768px) 264px, 220px"
              width={600}
              height={1304}
              loading="lazy"
              decoding="async"
              alt={alt}
            />
          </li>
        ))}
      </ul>
      <div className="turn">
        <button type="button" onClick={() => turn(-1)} disabled={end.left} aria-label={labels.prev}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" onClick={() => turn(1)} disabled={end.right} aria-label={labels.next}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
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
