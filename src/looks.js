// What each building is made of and how its walls are drawn. The shape is measured (roofs.json); this is only the skin.
// Real inputs: the assessor's year built, use and floor count, and the sourced wall materials in FACTS.
// Everything else (paint colors, window spacing, doors, awnings, chimneys) is a guess that fits the building's age and use.
export const rgb = h => { const n = parseInt(h.slice(1), 16), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return [f(n >> 16), f(n >> 8 & 255), f(n & 255)]; };

export const MAT = { clapboard: 0, brick: 1, stone: 2, shingle: 3, panel: 4, glass: 5, concrete: 6 };
export const KIND = { plain: 0, home: 1, block: 2, shops: 3, works: 4, church: 5 };
// Window styles by period: 0 small panes and shutters, 1 tall Victorian, 2 early 1900s, 3 mid-century, 4 recent
export const period = y => !y ? 2 : y < 1850 ? 0 : y < 1900 ? 1 : y < 1936 ? 2 : y < 1979 ? 3 : 4;

const GSA = 'US General Services Administration', ENC = 'Maine: An Encyclopedia', DT = 'Portland Downtown walking tour', NRHP = 'National Register of Historic Places form', WIKI = 'Wikipedia', BNE = 'Buildings of New England';
// Published wall materials, by the city's landmark name. [material, words for the card, source, period, color]
// Colors here are only as exact as the material: grey granite, red brick.
const GRANITE = '#c9c6bd', RED = '#92675b';
export const FACTS = {
  'Portland City Hall': ['stone', 'Granite', DT, 2, '#d3d0c6'],
  'First Parish Church': ['stone', 'Granite', DT, 0, '#b3b0a8'],
  'United States Custom House': ['stone', 'Granite', BNE, 1, GRANITE],
  'Cumberland County Courthouse': ['stone', 'Granite', DT, 2, GRANITE],
  'Federal Courthouse': ['stone', 'Granite', GSA, 2, '#cfccc3'],
  'One Monument Square': ['stone', 'Granite panels', 'StonePly, who made them', 3, '#b9aea4'],
  'Cathedral of the Immaculate Conception': ['brick', 'Brick with stone trim', NRHP, 1, RED],
  "Mariner's Church ": ['brick', 'Granite front, brick sides', WIKI, 0, '#a0675a', 'stone'],
  'Maine Historical Society Library & Wadsworth Longfellow House': ['brick', 'Brick', DT, 0, RED],
  'Masonic Temple': ['brick', 'Brick', ENC, 2, '#b49a80'],
  'Portland High School': ['brick', 'Brick with stone trim', ENC, 1, RED],
  'J.B. Brown Memorial Block': ['brick', 'Brick', ENC, 1, RED],
  'General Neal Dow House': ['brick', 'Brick', ENC, 0, RED],
  'Nathaniel Dyer House': ['brick', 'Brick', ENC, 0, RED],
  'Park Street Row': ['brick', 'Brick with brownstone trim', ENC, 0, RED],
  'Charles Q. Clapp Block (AKA H. Hay Block)': ['brick', 'Brick', 'GPSmyCity walking tour', 0, RED],
  'Porteous Mitchell & Braun Building': ['stone', 'Architectural terra cotta', ENC, 2, '#dcd6c6'],
  'Harrison B. Brown House ': ['clapboard', 'Wood clapboard', ENC, 1, '#d9d3c0'],
  'Green Memorial A.M.E. Zion Church': ['concrete', 'Concrete', ENC, 2, '#c4c1b8'],
};

// Years built from the National Register form for the Portland Waterfront district and Portland Downtown's walking tour, where the assessor only has a round "1900".
export const BUILT = { 'Thompson Block': 1868, 'Rackleff Block': 1867, 'Woodman Block': 1867, 'Elias Thomas Block': 1860, 'Richardson Wharf Company Block': 1865, "Storer Brothers' Block": 1881, "Mariner's Church": 1828, 'Thomas Chadwick & William Duran Block': 1854, 'Nathan & John T. Wood Block': 1876, 'First National Bank Block': 1884, 'State of Maine Armory': 1895, '107 Exchange St': 1866, '334 Fore St': 1792, '375 Fore St': 1866, '119 Exchange St': 1923 };

const list = a => a.map(rgb), pick = (a, r) => a[Math.min(a.length - 1, r * a.length | 0)];
const PAINT = [
  list(['#efece2', '#f1eee6', '#e2dcc8', '#d8c9a0', '#b9c0bd', '#c9b48c']),                                            // early: whites, creams, ochre
  list(['#ebe6d8', '#cfc6ae', '#b8bfae', '#94a196', '#a9b6bb', '#7f929b', '#c3a98a', '#8d7f73', '#d7c793', '#98877c']),   // Victorian: deeper earth colors
  list(['#ece9df', '#dad5c5', '#c3cbca', '#a8b5b8', '#d3c7a4', '#aab29c', '#e4dcc6', '#8c9ba1', '#bdb6a8']),
  list(['#e5e3db', '#d4d0c4', '#c2c8c6', '#b4b7ae', '#d9cfb5']),
  list(['#d9d8d2', '#8e989c', '#67737a', '#b5b0a4', '#a3aea8', '#50595f', '#c9c0ae']),
];
const BRICK = list(['#93695d', '#9d7466', '#876055', '#a68474', '#8f6e62', '#9c7f72', '#7a574c']), STONE = list(['#c9c2b2', '#b9b5aa', '#d6d0c2', '#adaca3', '#bfb09c']), CONC = list(['#c5c2b8', '#b3b1a8', '#d0cabb', '#a5a59f']), PANEL = list(['#8f999d', '#b9b6ac', '#6f7a80', '#a99a86', '#c9c8c2', '#7b6a5e']), SHED = list(['#b5b8b5', '#9fa7a8', '#c5c3ba', '#8c979a', '#7d8f9a']);
const SHINGLES = list(['#66666a', '#57585a', '#6f6c68', '#6f665e', '#5e6265', '#7a7771']), SLATE = list(['#5d6064', '#55575a', '#666266']), TAR = list(['#8f908c', '#a6a59f', '#7b7d7c', '#bcbab2', '#c9c7c0']);
const WOODTRIM = rgb('#eeebe2'), DARKTRIM = rgb('#3d4649'), STONETRIM = rgb('#b9b09e'), BROWNSTONE = rgb('#8a6a58'), METAL = rgb('#7d8486');

export function look({ use, year, h, core, old, name, tilted, made, r1, r2, r3 }) {   // `made` is the material where a map gives it
  const fact = FACTS[name], church = /RELIGIOUS/.test(use) || /Church|Cathedral/.test(name) && !/FAMILY|CONDO/.test(use), home = /FAMILY|BED|ROOMING/.test(use) || (/CONDOMINIUMS|CONDO MASTER/.test(use) && h < 13), works = /WAREHOUSE|MANUF|AUXIL|TRANSPORT|WHOLES|INDUSTRIAL/.test(use) && !core;
  const style = fact ? fact[3] : year === 1900 && /Waterfront/.test(old) ? 1 : period(year), big = /FOUR|5 TO|11 TO|21/.test(use);
  let mat;
  if (made !== undefined) mat = made;
  else if (fact) mat = MAT[fact[0]];
  else if (home && style < 3) mat = r2 < (big ? .42 : /THREE/.test(use) ? .12 : .05) + (old ? .22 : 0) + (style === 0 ? .15 : 0) ? MAT.brick : r2 > .84 && style > 0 ? MAT.shingle : MAT.clapboard;
  else if (home) mat = h > 14 ? (r2 < .55 ? MAT.brick : MAT.panel) : r2 < .1 ? MAT.brick : MAT.clapboard;
  else if (church) mat = r2 < .7 ? MAT.brick : MAT.stone;
  else if (works) mat = style < 3 ? MAT.brick : r2 < .7 ? MAT.panel : MAT.concrete;
  else if (style < 3) mat = tilted && !core && h < 13 && r2 > .4 ? MAT.clapboard : h > 28 ? MAT.stone : r2 < .82 ? MAT.brick : MAT.stone;
  else if (style === 3) mat = r2 < .5 ? MAT.brick : MAT.concrete;
  else mat = r2 < .42 ? MAT.brick : r2 < .72 ? MAT.panel : h > 14 && r2 > .86 ? MAT.glass : MAT.concrete;
  const kind = h < 4 && !church ? KIND.plain : church ? KIND.church : home ? KIND.home : works ? KIND.works : /RETAIL|MULTI-USE|HOTEL|COMMERCIAL CONDOS|OFFICE/.test(use) ? KIND.shops : KIND.block;
  const col = fact ? rgb(fact[4]) : mat === MAT.brick ? pick(BRICK, r1) : mat === MAT.stone ? pick(STONE, r1) : mat === MAT.concrete ? pick(CONC, r1) : mat === MAT.panel ? pick(works ? SHED : PANEL, r1) : mat === MAT.glass ? rgb('#5e7078') : mat === MAT.shingle ? pick(list(['#9b8f7d', '#857a6b', '#a7a294', '#75706a', '#8d9a92']), r1) : pick(PAINT[style], r1);
  const wood = mat === MAT.clapboard || mat === MAT.shingle, trim = wood ? (style === 4 && r3 < .5 ? DARKTRIM : WOODTRIM) : name === 'Park Street Row' ? BROWNSTONE : mat === MAT.panel || mat === MAT.glass || style > 2 ? METAL : STONETRIM;
  return { mat, style, kind, col, trim, wood, home, church, fact, front: fact?.[5] ? MAT[fact[5]] : mat, slope: style < 2 && !wood ? pick(SLATE, r3) : pick(SHINGLES, r3), flat: pick(TAR, r3) };
}
// How tall to draw one floor, so rows of windows fill the wall evenly up to the eaves.
export function floorHeight(k, eave, floors) {
  if (k.kind === KIND.church) return Math.max(4, Math.min(eave, 11));
  const like = k.home ? 3 : k.style < 3 ? 3.9 : 3.6, given = floors > 0 && eave / floors > 2.4 && eave / floors < 5 ? Math.floor(floors) : 0;
  return Math.max(2.4, eave / (given || Math.max(1, Math.round(eave / like))));
}
// One number that tells the shader everything about a wall: kind + 8 × material + 64 × period + 320 × side (1 faces a street, 2 also has the door), plus a random part per building.
export const code = (k, side, r) => k.kind + 8 * (side ? k.front : k.mat) + 64 * k.style + 320 * side + r * .9;
