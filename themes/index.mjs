// Every colour theme the app offers, in the order Settings lists them.
// To add a theme: copy a theme file, change its values, import it here, then run `npm run themes`
// (also runs automatically before `npm start` and `npm run build`). See themes/README.md.
import aizome from './aizome.mjs';
import classic from './classic.mjs';
import kadak from './kadak.mjs';
import saaf from './saaf.mjs';

export const DEFAULT_THEME = 'aizome';

export default [aizome, kadak, saaf, classic];
