export const LAND = ['zoning', 'heights', 'use', 'value'], STREET = ['traffic', 'parking'];
const one = (list, words) => words.find(w => list.includes(w)) || null, split = words => ({ land: one(LAND, words), street: one(STREET, words) });
export const layersOf = mode => split([mode]);
export const modeOf = l => l.street || l.land || 'model';
export const flip = (l, m) => { const k = LAND.includes(m) ? 'land' : 'street'; return { ...l, [k]: l[k] === m ? null : m }; };
export const packView = (tab, l, changed) => tab === 'plan' ? 'p=' + ([l.land, l.street].filter(Boolean).join('.') || 'plain') : changed ? 'p=city' : '';
export function readView(hash) {
  const p = /[#&]p=([a-z.]*)(?:&|$)/.exec(hash)?.[1];
  if (p && p !== 'city') return { tab: 'plan', layers: split(p.split('.')) };
  return !p && /[#&][bs]=/.test(hash) && !/[#&][vt]=/.test(hash) ? { tab: 'plan', layers: split([]) } : { tab: 'city', layers: null };
}
