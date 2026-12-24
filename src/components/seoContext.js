import { createContext } from 'react';

// En el pre-renderizado (scripts/prerender.mjs) recoge los datos SEO de cada
// página para escribirlos en su HTML. En el navegador vale null.
export const SeoContext = createContext(null);
