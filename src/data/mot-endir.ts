// Lokadagsetning móts (ÁÁÁÁ-MM-DD) reiknuð úr dagsetningartextanum: síðasti dagur + mánuður + ár.
// Skilar '' ef ekki er hægt að lesa dagsetningu (þá er mótið aldrei falið).
const man = ['janúar','febrúar','mars','apríl','maí','júní','júlí','ágúst','september','október','nóvember','desember'];
export const endir = (s: string) => {
  const m = [...s.matchAll(/(\d{1,2})\.\s*([a-zéáíóúýþæöð]+)?\s*(\d{4})?/gi)];
  const ar = s.match(/\d{4}/)?.[0];
  const last = m.at(-1);
  if (!last || !ar) return '';
  const mi = man.indexOf((last[2] || [...s.matchAll(/([a-zéáíóúýþæöð]+)\s+\d{4}/gi)].at(-1)?.[1] || '').toLowerCase());
  if (mi < 0) return '';
  return `${ar}-${String(mi + 1).padStart(2, '0')}-${last[1].padStart(2, '0')}`;
};
