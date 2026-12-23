import { renderToString } from 'react-dom/server';

import App from './App';
import { COPY, type Lang } from './copy';

export const LANGS: Lang[] = ['en', 'tr'];
export const meta = (lang: Lang) => COPY[lang].meta;
export const render = (lang: Lang) => renderToString(<App lang={lang} />);
