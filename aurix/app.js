(function () {
'use strict';
const ICONEN = {"activity": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />", "arrow-left": "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />", "arrow-right": "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />", "arrow-up-right": "<path d=\"M7 7h10v10\" /><path d=\"M7 17 17 7\" />", "biceps-flexed": "<path d=\"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1\" /><path d=\"M15 14a5 5 0 0 0-7.584 2\" /><path d=\"M9.964 6.825C8.019 7.977 9.5 13 8 15\" />", "calendar-days": "<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M8 13h.01\" /><path d=\"M12 13h.01\" /><path d=\"M16 13h.01\" /><path d=\"M8 17h.01\" /><path d=\"M12 17h.01\" /><path d=\"M16 17h.01\" />", "chart-line": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"m19 9-5 5-4-4-3 3\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />", "computer": "<path d=\"M12 18h6\" /><path d=\"M6 18h.01\" /><path d=\"M8 6h1\" /><rect x=\"2\" y=\"14\" width=\"20\" height=\"8\" rx=\"2\" /><rect x=\"4\" y=\"2\" width=\"16\" height=\"12\" rx=\"2\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "droplets": "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /><path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />", "dumbbell": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\" /><path d=\"m2.5 21.5 1.4-1.4\" /><path d=\"m20.1 3.9 1.4-1.4\" /><path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\" /><path d=\"m9.6 14.4 4.8-4.8\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />", "file-spreadsheet": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M8 13h2\" /><path d=\"M14 13h2\" /><path d=\"M8 17h2\" /><path d=\"M14 17h2\" />", "flag": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />", "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />", "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />", "leaf": "<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\" /><path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\" />", "link-2": "<path d=\"M9 17H7A5 5 0 0 1 7 7h2\" /><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\" /><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\" />", "log-out": "<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "menu": "<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />", "percent": "<line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\" /><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\" /><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\" />", "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />", "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />", "scan-heart": "<path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /><path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /><path d=\"M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z\" />", "search": "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />", "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /><path d=\"M20.7 3.3 9.34 14.66\" />", "table-2": "<path d=\"M3 9h18\" /><path d=\"M9 3v18\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><circle cx=\"12\" cy=\"12\" r=\"6\" /><circle cx=\"12\" cy=\"12\" r=\"2\" />", "text": "<path d=\"M21 5H3\" /><path d=\"M15 12H3\" /><path d=\"M17 19H3\" />", "trash-2": "<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "trending-up": "<path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" />", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />", "user-plus": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />", "watch": "<path d=\"M12 10v2.2l1.6 1\" /><path d=\"m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05\" /><path d=\"m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05\" /><circle cx=\"12\" cy=\"12\" r=\"6\" />", "weight": "<circle cx=\"12\" cy=\"5\" r=\"3\" /><path d=\"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z\" />", "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />"};
const BEELD = {"bench": "beeld/bench.webp", "c_food": "beeld/c_food.webp", "c_rest": "beeld/c_rest.webp", "c_train": "beeld/c_train.webp", "deadlift": "beeld/deadlift.webp", "gym": "beeld/gym.webp", "hero": "beeld/hero.webp", "hero_v": "beeld/hero_v.webp", "kevin": "beeld/kevin.webp", "logo": "beeld/logo.webp", "pullup": "beeld/pullup.webp", "squat": "beeld/squat.webp", "torso": "beeld/torso.webp"};
/* ============================================================
   Aurix app | voorbeeld
   Alles draait in het geheugen: vernieuwen = terug naar het begin.
   ============================================================ */
const DAY = 864e5;
const NU = new Date();
const VANDAAG = new Date(NU.getFullYear(), NU.getMonth(), NU.getDate(), 12);
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const pd = s => { const [a, b, c] = String(s).split('-').map(Number); return new Date(a, b - 1, c, 12); };
const maandag = d => plus(d, -((d.getDay() + 6) % 7));
const vorigeDag = dow => { let d = plus(VANDAAG, -1); while (d.getDay() !== dow) d = plus(d, -1); return d; };
const volgendeDag = (dows, tijd) => { let d = dows.includes(VANDAAG.getDay()) && NU.getHours() < parseInt(tijd, 10) ? VANDAAG : plus(VANDAAG, 1); while (!dows.includes(d.getDay())) d = plus(d, 1); return d; };
const eersteVan = d => new Date(d.getFullYear(), d.getMonth() + (d.getDate() > 1 ? 1 : 0), 1, 12);
const dagen = (a, b) => Math.round((b - a) / DAY);

/* ---------- meetwaarden ----------
   c = kleur, img = foto, src = waar de cijfers vandaan komen */
const M = {
  pbf:      { n: 'Vetpercentage', u: '%', d: 1, dom: 'Lichaam', c: 'mint', ic: 'percent', src: 'scan', k: 'pbf', img: 'torso', rest: v => `${v} vet` },
  weight:   { n: 'Gewicht', u: ' kg', d: 1, dom: 'Lichaam', c: 'ice', ic: 'weight', src: 'scan', k: 'weight', img: 'c_food', rest: v => `${v} lichaamsgewicht` },
  smm:      { n: 'Spiermassa', u: ' kg', d: 1, dom: 'Lichaam', c: 'gold', ic: 'biceps-flexed', src: 'scan', k: 'smm', img: 'c_train', rest: v => `${v} spiermassa` },
  visc:     { n: 'Visceraal vet', u: '', d: 0, dom: 'Lichaam', c: 'mint', ic: 'droplets', src: 'scan', k: 'visc', img: 'torso', rest: v => `${v} punten visceraal vet` },
  squat:    { n: 'Squat', u: ' kg', d: 1, dom: 'Kracht', c: 'gold', ic: 'dumbbell', src: 'lift', ex: 'Squat', img: 'squat', rest: v => `${v} op je squat` },
  bench:    { n: 'Bench press', u: ' kg', d: 1, dom: 'Kracht', c: 'gold', ic: 'dumbbell', src: 'lift', ex: 'Bench press', img: 'bench', rest: v => `${v} op je bench press` },
  deadlift: { n: 'Deadlift', u: ' kg', d: 1, dom: 'Kracht', c: 'gold', ic: 'dumbbell', src: 'lift', ex: 'Deadlift', img: 'deadlift', rest: v => `${v} op je deadlift` },
  pullup:   { n: 'Pull-ups', u: '', d: 0, dom: 'Kracht', c: 'gold', ic: 'dumbbell', src: 'reps', ex: 'Pull-up', img: 'pullup', rest: v => v },
  sleep:    { n: 'Slaap', u: '', dur: true, dom: 'Herstel', c: 'purple', ic: 'moon', src: 'dag', k: 'sleep', img: 'c_rest', rest: v => `${v} slaap` },
  rhr:      { n: 'Rusthartslag', u: ' bpm', d: 0, dom: 'Herstel', c: 'coral', ic: 'heart', src: 'dag', k: 'rhr', img: 'c_rest' },
  hrv:      { n: 'HRV', u: ' ms', d: 0, dom: 'Herstel', c: 'teal', ic: 'activity', src: 'dag', k: 'hrv', img: 'c_rest' }
};
const DOELTYPES = ['pbf', 'weight', 'smm', 'visc', 'squat', 'bench', 'deadlift', 'pullup', 'sleep'];
const DOMC = { Kracht: ['gold', 'dumbbell'], Lichaam: ['mint', 'scan-heart'], Herstel: ['purple', 'moon'] };
const KLEUR = { gold: '#f8cf73', mint: '#3ef0c0', purple: '#b5a3ff', coral: '#ff929a', teal: '#55e3d5', ice: '#bccdf0' };

/* ---------- oefeningen ---------- */
const OEF = {
  'Squat': 'kg', 'Deadlift': 'kg', 'Leg press': 'kg', 'Hip thrust': 'kg', 'Walking lunge': 'kg',
  'Bench press': 'kg', 'Overhead press': 'kg', 'Barbell row': 'kg', 'Lat pulldown': 'kg', 'Dumbbell press': 'kg',
  'Pull-up': 'reps', 'Push-up': 'reps', 'Dip': 'reps', 'Plank': 'sec'
};
const SCHEMA = {
  Onderlichaam: ['Squat', 'Deadlift', 'Leg press', 'Plank'],
  Bovenlichaam: ['Bench press', 'Pull-up', 'Overhead press', 'Barbell row'],
  'Full body': ['Squat', 'Bench press', 'Deadlift', 'Lat pulldown']
};

/* ---------- velden van de InBody 380 ---------- */
const VELDEN = [
  ['weight', 'Gewicht', 'kg', .1], ['smm', 'Skeletspiermassa', 'kg', .1], ['fat', 'Vetmassa', 'kg', .1],
  ['pbf', 'Vetpercentage', '%', .1], ['visc', 'Visceraal vet', 'niveau', 1], ['score', 'InBody-score', 'punten', 1]
];
const EXTRA = [['tbw', 'Lichaamswater', 'l', .1], ['ecw', 'ECW-ratio', '', .001], ['pha', 'Fasehoek', '°', .1], ['bmr', 'Basaal metabolisme', 'kcal', 1]];
const SEG = [['ra', 'Rechterarm'], ['la', 'Linkerarm'], ['tr', 'Romp'], ['rl', 'Rechterbeen'], ['ll', 'Linkerbeen']];

/* ---------- horloges en ringen ---------- */
const MERK = [
  { id: 'garmin', n: 'Garmin', ic: 'watch', soort: 'Horloge', via: 'web', let: 'Aurix vraagt één keer toegang aan bij Garmin, als bedrijf.' },
  { id: 'oura', n: 'Oura', ic: 'ring', soort: 'Ring', via: 'web', let: 'Tot 10 klanten zonder goedkeuring. De klant heeft een Oura-abonnement nodig.' },
  { id: 'fitbit', n: 'Fitbit en Pixel Watch', ic: 'watch', soort: 'Horloge', via: 'web', let: 'Tot 100 klanten zonder controle door Google.' },
  { id: 'whoop', n: 'Whoop', ic: 'activity', soort: 'Band', via: 'web', let: 'Tot 10 klanten zonder goedkeuring.' },
  { id: 'polar', n: 'Polar', ic: 'watch', soort: 'Horloge', via: 'web', let: 'Geen goedkeuring nodig.' },
  { id: 'apple', n: 'Apple Watch', ic: 'watch', soort: 'Horloge', via: 'app', let: 'Kan pas als Aurix in de App Store staat.' },
  { id: 'samsung', n: 'Samsung Galaxy Watch en Ring', ic: 'ring', soort: 'Horloge en ring', via: 'app', let: 'Kan pas als Aurix in de Play Store staat.' }
];

/* ---------- voorbeeldklanten ---------- */
const toeval = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const r1 = v => Math.round(v * 10) / 10;
const q25 = v => Math.max(2.5, Math.round(v / 2.5) * 2.5);
const mix = (a, b, x) => a + (b - a) * x;

function maakScan(c, datum, ffm, fat, o) {
  const m = c.sex === 'm', w = r1(ffm + fat), sr = m ? [.0535, .0525, .432, .149, .148] : [.047, .0455, .44, .153, .152];
  return {
    date: datum, weight: w, fat: r1(fat), smm: r1(ffm * (m ? .5645 : .553)), pbf: r1(fat / w * 100), visc: o.visc, score: o.score,
    tbw: r1(ffm * .733), ecw: Math.round(o.ecw * 1000) / 1000, pha: r1(o.pha), bmr: Math.round(370 + 21.6 * ffm),
    ra: r1(ffm * sr[0] * 10) / 10, la: r1(ffm * sr[1] * 10) / 10, tr: r1(ffm * sr[2]), rl: r1(ffm * sr[3] * 10) / 10, ll: r1(ffm * sr[4] * 10) / 10
  };
}

function maakKlant(p, seed) {
  const r = toeval(seed), anker = vorigeDag(p.dagen[p.dagen.length - 1]), start = plus(anker, -7 * p.weken);
  const c = {
    id: p.id, first: p.first, last: p.last, sex: p.sex, birth: p.birth, height: p.height, email: p.email, tel: p.tel, pkg: p.pkg, perWeek: p.dagen.length,
    start: iso(start), protein: p.protein, memo: p.memo || '', access: p.access || 'actief', consent: p.access ? null : iso(start), device: p.device || null,
    scans: [], sessions: [], goals: [], daily: []
  };
  /* metingen: om de 4 weken */
  const sd = []; for (let w = 0; w <= p.weken; w += 4) sd.push(w);
  if (p.laatsteOverslaan) sd.pop();
  sd.forEach((w, i) => {
    const x = p.weken ? w / p.weken : 0, y = i && i < sd.length - 1 ? (r() - .5) * .35 : 0;
    c.scans.push(maakScan(c, iso(plus(start, w * 7)), mix(p.ffm[0], p.ffm[1], x), mix(p.fat[0], p.fat[1], x ** .94) + y,
      { visc: Math.round(mix(p.visc[0], p.visc[1], x)), score: Math.round(mix(p.score[0], p.score[1], x)), ecw: mix(p.ecw[0], p.ecw[1], x), pha: mix(p.pha[0], p.pha[1], x) }));
  });
  /* trainingen */
  const plan = []; for (let d = start; d < VANDAAG; d = plus(d, 1)) if (p.dagen.includes(d.getDay())) {
    const wk = dagen(maandag(d), maandag(VANDAAG)) / 7;
    if (!(p.gemist || []).some(g => g[0] === wk && g[1] === d.getDay())) plan.push(d);
  }
  const type = d => p.dagen.length > 1 ? (d.getDay() === p.dagen[0] ? 'Onderlichaam' : 'Bovenlichaam') : 'Full body';
  const tel = {}; plan.forEach(d => SCHEMA[type(d)].forEach(e => tel[e] = (tel[e] || 0) + 1));
  const nr = {};
  plan.forEach((d, i) => {
    const ty = type(d), ex = SCHEMA[ty].map(n => {
      const L = p.lifts[n]; if (!L) return null;
      const k = nr[n] = (nr[n] ?? -1) + 1, N = tel[n], x = N > 1 ? k / (N - 1) : 1, soort = OEF[n];
      let v = mix(L[0], L[1], 1 - (1 - x) ** 1.2);
      if (soort === 'kg') { v = q25(v); if (k && k < N - 2 && r() < .15) v -= 2.5; v = Math.min(v, L[1]); if (k === N - 1) v = L[1]; }
      else v = Math.round(v / (soort === 'sec' ? 5 : 1)) * (soort === 'sec' ? 5 : 1);
      if (soort === 'sec') return { n, sets: [[0, v], [0, v], [0, Math.max(20, v - 10)]] };
      if (soort === 'reps') return { n, sets: [[0, v], [0, Math.max(1, v - 1)], [0, Math.max(1, v - 1)]] };
      if (['Squat', 'Bench press', 'Deadlift'].includes(n)) return { n, sets: [[q25(v * .8), 8], [q25(v * .9), 6], [v, 5], [v, r() < .3 ? 4 : 5]] };
      return { n, sets: [[v, 10], [v, 10], [v, r() < .35 ? 8 : 10]] };
    }).filter(Boolean);
    c.sessions.push({ id: p.id + i, date: iso(d), time: p.tijd, dur: 60, type: ty, ex, note: '' });
  });
  Object.entries(p.nota || {}).forEach(([ty, t]) => { const s = [...c.sessions].reverse().find(x => x.type === ty); if (s) s.note = t; });
  /* horloge of ring: elke dag */
  if (p.device) { const N = dagen(start, VANDAAG); for (let i = 0; i <= N; i++) { const d = plus(start, i), x = i / N, we = [0, 6].includes(d.getDay()) ? 18 : -4, g = Math.sin(i / 3.1) * 9;
    c.daily.push({ date: iso(d), sleep: Math.round(mix(p.slaap[0], p.slaap[1], x) + we + g + (r() - .5) * 44), rhr: Math.round(mix(p.rust[0], p.rust[1], x) + (r() - .5) * 3.4), hrv: Math.round(mix(p.hrv[0], p.hrv[1], x) + g * .3 + (r() - .5) * 8) }); }
    if (p.vannacht) Object.assign(c.daily[c.daily.length - 1], p.vannacht); }
  c.goals = p.doelen.map((g, i) => ({ id: p.id + 'g' + i, type: g[0], start: g[1], target: g[2], by: iso(eersteVan(plus(VANDAAG, g[3]))) }));
  const nd = volgendeDag(p.dagen, p.tijd); c.next = { date: iso(nd), time: p.tijd, type: type(nd) };
  return c;
}

const basisLift = (o) => Object.assign({ 'Leg press': [80, 130], 'Overhead press': [20, 30], 'Barbell row': [30, 45], 'Lat pulldown': [30, 45], 'Plank': [30, 75] }, o);
function voorbeeldKlanten() {
  return [
    maakKlant({ id: 'jonas', first: 'Jonas', last: 'Peeters', sex: 'm', birth: '1992-05-17', height: 182, email: 'jonas@voorbeeld.be', tel: '0470 00 00 01', pkg: 'Ritme+', weken: 16, dagen: [2, 4], tijd: '18:00', gemist: [[7, 2]],
      ffm: [67.6, 69.2], fat: [24.8, 17.9], visc: [11, 7], score: [71, 79], ecw: [.384, .379], pha: [5.9, 6.4], protein: 150, device: 'garmin',
      lifts: basisLift({ 'Squat': [60, 87.5], 'Deadlift': [70, 110], 'Bench press': [50, 70], 'Pull-up': [1, 6], 'Overhead press': [30, 42.5], 'Barbell row': [45, 65], 'Leg press': [100, 165], 'Plank': [40, 100] }),
      slaap: [402, 452], rust: [64, 56], hrv: [44, 61], vannacht: { sleep: 468, rhr: 54, hrv: 68 },
      memo: 'Oude blessure linkerschouder. Overhead press rustig opbouwen.',
      nota: { Bovenlichaam: 'Sterk gedaan. 70 kg op bench ging vlot, schouder bleef rustig. Dinsdag gaan we voor 90 kg op squat.', Onderlichaam: 'Diepte van je squat zit goed nu. Hou de spanning in je buik vast tot je recht staat.' },
      doelen: [['pbf', 26.8, 18, 62], ['squat', 60, 100, 62], ['sleep', 400, 480, 40], ['weight', 92.4, 84, 95], ['bench', 50, 80, 62], ['pullup', 1, 10, 62], ['deadlift', 70, 100, 5], ['squat', 60, 80, 5]] }, 11),
    maakKlant({ id: 'sofie', first: 'Sofie', last: 'Claes', sex: 'v', birth: '1985-02-08', height: 167, email: 'sofie@voorbeeld.be', tel: '0470 00 00 02', pkg: 'Ritme', weken: 12, dagen: [3], tijd: '19:00',
      ffm: [46.1, 47.0], fat: [24.6, 21.2], visc: [10, 8], score: [68, 73], ecw: [.386, .382], pha: [5.1, 5.4], protein: 110, device: 'oura',
      lifts: basisLift({ 'Squat': [30, 47.5], 'Deadlift': [40, 60], 'Bench press': [20, 30], 'Lat pulldown': [25, 37.5] }), slaap: [418, 446], rust: [63, 59], hrv: [38, 47],
      nota: { 'Full body': 'Rustige, strakke herhalingen. Volgende week nemen we 50 kg op squat.' },
      doelen: [['pbf', 34.8, 28, 95], ['squat', 30, 60, 62], ['sleep', 415, 480, 62], ['deadlift', 40, 70, 62], ['deadlift', 40, 50, 5]] }, 23),
    maakKlant({ id: 'tom', first: 'Tom', last: 'Wouters', sex: 'm', birth: '1979-11-23', height: 186, email: 'tom@voorbeeld.be', tel: '0470 00 00 03', pkg: 'Ritme', weken: 24, dagen: [1], tijd: '19:00', laatsteOverslaan: true, gemist: [[9, 1]],
      ffm: [71.5, 72.4], fat: [37.2, 28.6], visc: [17, 12], score: [61, 69], ecw: [.390, .385], pha: [5.4, 5.8], protein: 160,
      lifts: basisLift({ 'Squat': [50, 85], 'Deadlift': [60, 107.5], 'Bench press': [45, 65], 'Lat pulldown': [40, 60] }), nota: { 'Full body': 'Goede sessie. Vergeet je wandeling op rustdagen niet.' },
      doelen: [['weight', 108.7, 95, 125], ['deadlift', 60, 120, 62], ['visc', 17, 9, 125]] }, 37),
    maakKlant({ id: 'amira', first: 'Amira', last: 'Haddad', sex: 'v', birth: '1998-07-30', height: 164, email: 'amira@voorbeeld.be', tel: '0470 00 00 04', pkg: 'Ritme+', weken: 8, dagen: [2, 5], tijd: '20:00',
      ffm: [43.2, 44.7], fat: [15.9, 15.2], visc: [5, 5], score: [73, 77], ecw: [.381, .378], pha: [5.2, 5.6], protein: 115, device: 'apple',
      lifts: basisLift({ 'Squat': [40, 57.5], 'Deadlift': [45, 70], 'Bench press': [22.5, 32.5], 'Pull-up': [0, 2], 'Overhead press': [15, 22.5], 'Barbell row': [25, 35] }), slaap: [431, 455], rust: [60, 57], hrv: [55, 63],
      nota: { Bovenlichaam: 'Eerste twee pull-ups zonder band. Top.', Onderlichaam: 'Mooie diepte. Volgende keer leggen we er 2,5 kg bij.' },
      doelen: [['smm', 23.9, 26, 125], ['squat', 40, 70, 62], ['bench', 22.5, 45, 95], ['pullup', 0, 5, 95]] }, 41),
    maakKlant({ id: 'lien', first: 'Lien', last: 'Jacobs', sex: 'v', birth: '1974-09-12', height: 163, email: 'lien@voorbeeld.be', tel: '0470 00 00 05', pkg: 'Ritme', weken: 28, dagen: [6], tijd: '10:00', gemist: [[12, 6]],
      ffm: [42.8, 44.2], fat: [27.4, 19.4], visc: [13, 9], score: [60, 71], ecw: [.391, .385], pha: [4.7, 5.2], protein: 100, device: 'fitbit',
      lifts: basisLift({ 'Squat': [20, 47.5], 'Deadlift': [30, 62.5], 'Bench press': [15, 27.5], 'Lat pulldown': [20, 35] }), slaap: [396, 441], rust: [68, 61], hrv: [30, 39],
      nota: { 'Full body': 'Nog één stap en je squat 50 kg. Trots op jou.' },
      doelen: [['pbf', 39, 30, 32], ['squat', 20, 50, 32], ['weight', 70.2, 62.5, 62]] }, 53),
    maakKlant({ id: 'daan', first: 'Daan', last: 'Mertens', sex: 'm', birth: '2004-01-19', height: 179, email: 'daan@voorbeeld.be', tel: '0470 00 00 06', pkg: 'Ritme', weken: 2, dagen: [3], tijd: '18:00', access: 'uitgenodigd',
      ffm: [61.5, 61.7], fat: [9.8, 9.8], visc: [3, 3], score: [72, 72], ecw: [.377, .377], pha: [6.5, 6.5], protein: 140,
      lifts: basisLift({ 'Squat': [60, 65], 'Deadlift': [70, 80], 'Bench press': [45, 50], 'Lat pulldown': [40, 45] }),
      doelen: [['weight', 71.3, 76, 125], ['bench', 45, 80, 160], ['squat', 60, 100, 160]] }, 67)
  ];
}

/* gedeelde gegevens: wat Kevin op het ene toestel ingeeft, ziet de klant op het andere */
const DB = { klanten: voorbeeldKlanten(), actief: null };

function maakApp(wortel, opt) {
const U = opt.id;
/* ---------- kleine helpers ---------- */
const $ = (s, r = wortel) => r.querySelector(s), $$ = (s, r = wortel) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const som = a => a.reduce((x, y) => x + y, 0);
const EIGEN = { ring: '<ellipse cx="12" cy="12" rx="9" ry="5.6" transform="rotate(-42 12 12)"/><path d="M6.4 18.3c1.9.9 5.5-1 8.4-4.1 2.8-3.100 4-6.600 2.800-8.200"/>' };
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONEN[n] || EIGEN[n] || ''}</svg>`;
const img = (n, alt = '', extra = '') => `<img src="${BEELD[n]}" alt="${esc(alt)}" decoding="sync" ${extra}>`;

/* ---------- getallen en datums ---------- */
const nf = (v, min, max = min) => Number(v).toLocaleString('nl-BE', { minimumFractionDigits: min, maximumFractionDigits: max });
const duur = (m, kort) => { m = Math.round(m); const u = Math.floor(m / 60), r = m % 60; return kort && !u ? `${r} min` : `${u}u ${String(r).padStart(2, '0')}m`; };
const MND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
const MNDL = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const DG = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
const dat = d => { d = d instanceof Date ? d : new Date(d); return `${d.getDate()} ${MND[d.getMonth()]}`; };
const datL = d => { d = d instanceof Date ? d : new Date(d); return `${d.getDate()} ${MNDL[d.getMonth()]}`; };
const datDg = d => `${DG[d.getDay()]} ${dat(d)}`;
const wanneer = d => { const n = Math.round((d - VANDAAG) / DAY); return n === 0 ? 'vandaag' : n === 1 ? 'morgen' : datDg(d); };
/* waarde tonen: 20,6% | 87,5 kg | 7u 32m */
const fv = (k, v) => { const m = M[k]; if (v == null) return 'nog geen'; if (m.dur) return duur(v); return nf(v, m.src === 'scan' ? m.d : 0, m.d) + m.u; };
const fRest = (k, v) => { const m = M[k]; if (m.dur) return duur(v, true); if (k === 'pullup') return `${Math.ceil(v)} pull-up${Math.ceil(v) === 1 ? '' : 's'}`; if (k === 'visc') return `${Math.ceil(v)} punten`; return nf(v, m.src === 'scan' ? m.d : 0, m.d) + m.u; };
/* korter op de as: 20% | 80 kg | 7u 30 */
const fAs = (k, v) => { const m = M[k]; if (m.dur) { const r = Math.round(v) % 60; return `${Math.floor(v / 60)}u${r ? ' ' + r : ''}`; } return nf(v, 0, 1) + m.u; };
const fDelta = (k, v) => { const m = M[k], s = v > 0.0001 ? '+' : v < -0.0001 ? '−' : '', a = Math.abs(v); if (m.dur) return s + duur(a, true); return s + nf(a, m.src === 'scan' ? m.d : 0, m.d) + m.u; };

/* ---------- reeksen ---------- */
const bust = c => { c._r = null; };
function reeks(c, k) {
  const R = c._r || (c._r = {}); if (R[k]) return R[k];
  const m = M[k]; let r = [];
  if (m.src === 'scan') r = c.scans.filter(s => s[m.k] !== '' && s[m.k] != null).map(s => ({ t: +pd(s.date), v: +s[m.k] }));
  else if (m.src === 'lift' || m.src === 'reps') r = c.sessions.map(s => {
    const v = s.ex.filter(e => e.n === m.ex).flatMap(e => e.sets.filter(x => x[1] > 0).map(x => m.src === 'lift' ? x[0] : x[1]));
    return v.length ? { t: +pd(s.date), v: Math.max(...v) } : null;
  }).filter(p => p && p.v > 0);
  else { const a = c.daily; for (let i = 0; i < a.length; i++) { const w = a.slice(Math.max(0, i - 6), i + 1); r.push({ t: +pd(a[i].date), v: som(w.map(x => x[m.k])) / w.length }); } }
  r.sort((a, b) => a.t - b.t);
  return R[k] = r;
}
const isKracht = k => M[k].src === 'lift' || M[k].src === 'reps';
const nuW = (c, k) => { const r = reeks(c, k); return !r.length ? null : isKracht(k) ? Math.max(...r.map(p => p.v)) : r[r.length - 1].v; };
function opT(c, k, t) {
  const r = reeks(c, k); if (!r.length) return null;
  if (isKracht(k)) { const b = r.filter(p => p.t <= t); return b.length ? Math.max(...b.map(p => p.v)) : r[0].v; }
  if (t <= r[0].t) return r[0].v; if (t >= r[r.length - 1].t) return r[r.length - 1].v;
  const i = r.findIndex(p => p.t >= t), a = r[i - 1], b = r[i]; return mix(a.v, b.v, (t - a.t) / (b.t - a.t));
}
/* helling per dag over de laatste 10 weken, met minstens de laatste 3 metingen */
function recent(c, k) { const a = reeks(c, k), r = a.filter(p => p.t >= +VANDAAG - 70 * DAY); return r.length >= 3 ? r : a.slice(-3); }
function helling(c, k) {
  const r = recent(c, k); if (r.length < 3) return null;
  const mt = som(r.map(p => p.t)) / r.length, mv = som(r.map(p => p.v)) / r.length;
  const n = som(r.map(p => (p.t - mt) * (p.v - mv))), d = som(r.map(p => (p.t - mt) ** 2)); return d ? n / d * DAY : null;
}

/* ---------- doelen ---------- */
function stand(c, g) {
  const m = M[g.type], r = reeks(c, g.type), start = g.start !== '' && g.start != null ? +g.start : r.length ? r[0].v : null, nu = nuW(c, g.type), ziel = +g.target;
  const S = { g, m, k: g.type, start, nu, ziel, pct: 0, rest: null, klaar: false, eta: null, op: null, status: null };
  if (start == null || nu == null) return S;
  S.r = ziel < start ? -1 : 1;
  S.pct = ziel === start ? 100 : clamp((nu - start) / (ziel - start) * 100, 0, 100);
  S.rest = Math.max(0, S.r * (ziel - nu)); S.klaar = S.rest < 1e-6;
  if (S.klaar) { const p = r.find(p => S.r * (p.v - ziel) >= -1e-6); S.op = p ? p.t : null; S.pct = 100; return S; }
  const h = helling(c, g.type);
  if (h != null && h * S.r > 0) { const d = S.rest / Math.abs(h); if (d < 400) S.eta = +VANDAAG + d * DAY; }
  S.status = r.length < 3 ? 'vroeg' : !S.eta ? 'stil' : !g.by || S.eta <= +pd(g.by) + 9 * DAY ? 'schema' : 'later';
  return S;
}
const STATUS = {
  schema: ['ok', 'circle-check', 'Op schema'], later: ['wa', 'clock', 'Meer tijd nodig'], stil: ['wa', 'clock', 'Even stil'], vroeg: ['', 'info', 'Net gestart']
};
const stag = s => { if (s.klaar) return `<span class="tag ok">${ic('trophy')}Gehaald</span>`; const t = STATUS[s.status]; return t ? `<span class="tag ${t[0]}">${ic(t[1])}${t[2]}</span>` : ''; };
const doelen = c => c.goals.map(g => stand(c, g));
const open = c => doelen(c).filter(s => !s.klaar), klaar = c => doelen(c).filter(s => s.klaar);
const totaal = c => { const o = open(c); return o.length ? som(o.map(s => s.pct)) / o.length : klaar(c).length ? 100 : null; };
const openDoel = (c, k) => open(c).find(s => s.k === k);
const tempo = s => s.eta ? `Aan dit tempo rond ${datL(s.eta)}` : s.status === 'vroeg' ? 'Na een paar metingen zie je hier een voorspelling' : 'De laatste weken bleef dit gelijk';

/* ---------- trainingen ---------- */
const volume = s => som(s.ex.flatMap(e => OEF[e.n] === 'kg' ? e.sets.map(x => x[0] * x[1]) : [0]));
const top = e => { const s = OEF[e.n]; return Math.max(...e.sets.map(x => s === 'kg' ? (x[1] > 0 ? x[0] : 0) : x[1]), 0); };
function records(c) {
  const b = {}, uit = {}; [...c.sessions].sort((a, z) => a.date < z.date ? -1 : 1).forEach(s => s.ex.forEach(e => { const v = top(e); if (b[e.n] != null && v > b[e.n]) (uit[s.id] = uit[s.id] || {})[e.n] = v - b[e.n]; if (b[e.n] == null || v > b[e.n]) b[e.n] = v; })); return uit;
}
const beste = (c, n, behalve) => { const v = c.sessions.filter(s => s.id !== behalve).flatMap(s => s.ex.filter(e => e.n === n).map(top)); return v.length ? Math.max(...v) : null; };
const vorige = (c, n, behalve) => { const a = c.sessions.filter(s => s.id !== behalve).sort((x, y) => x.date < y.date ? 1 : -1); for (const s of a) { const e = s.ex.find(e => e.n === n); if (e) return { s, e }; } return null; };
const perWeek = c => { const m = {}; c.sessions.forEach(s => { const k = iso(maandag(pd(s.date))); (m[k] = m[k] || []).push(s); }); return m; };
function reeksWeken(c) {
  const w = perWeek(c); let m = maandag(VANDAAG), n = 0; if ((w[iso(m)] || []).length >= c.perWeek) n++;
  for (m = plus(m, -7); (w[iso(m)] || []).length >= c.perWeek; m = plus(m, -7)) n++; return n;
}
const setTxt = (n, sets) => {
  const s = OEF[n]; if (s === 'reps') return sets.map(x => x[1]).join(' · ') + ' herhalingen'; if (s === 'sec') return sets.map(x => x[1]).join(' · ') + ' sec';
  const g = []; sets.forEach(x => { const l = g[g.length - 1]; if (l && l[0] === x[0] && l[1] === x[1]) l[2]++; else g.push([x[0], x[1], 1]); });
  return g.map(x => `${x[2] > 1 ? x[2] + ' × ' : ''}${nf(x[0], 0, 1)} kg × ${x[1]}`).join(' · ');
};
const weekNr = c => Math.floor(dagen(pd(c.start), VANDAAG) / 7) + 1;
const bereik = (c, r = S.range) => r === 'all' ? pd(c.start) : new Date(Math.max(+plus(VANDAAG, -7 * r), +pd(c.start)));

/* ---------- herstelscore: vannacht tegenover het eigen gemiddelde van 4 weken ---------- */
function herstel(c, i = c.daily.length - 1) {
  const d = c.daily[i]; if (!d) return null; const v = c.daily.slice(Math.max(0, i - 28), i); if (v.length < 7) return null;
  const g = k => som(v.map(x => x[k])) / v.length;
  return Math.round(clamp(40 * Math.min(1, d.sleep / 480) + 30 * clamp(.56 + (g('rhr') - d.rhr) / 12, 0, 1) + 30 * clamp(.56 + (d.hrv - g('hrv')) / (g('hrv') * .55), 0, 1), 0, 100));
}

/* ============================================================
   GRAFIEKEN
   ============================================================ */
const GR = new Map(); let grN = 0;
const chart = s => { const id = U + 'g' + (++grN); GR.set(id, s); return `<div class="chart" data-g="${id}" style="height:${s.h}px"></div>`; };
function nette(lo, hi, n, stap) {
  const span = Math.max(hi - lo, 1e-6); if (!stap) { const ruw = span / n, p = 10 ** Math.floor(Math.log10(ruw)); stap = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= ruw * .999); }
  const a = []; for (let v = Math.ceil(lo / stap - 1e-9) * stap; v <= hi + 1e-9; v += stap) a.push(Math.round(v * 1000) / 1000 || 0); return a;
}
/* vloeiende lijn die nooit voorbij de echte punten schiet */
function pad(p) {
  const n = p.length; if (n < 2) return n ? `M${p[0][0]},${p[0][1]}` : ''; const dx = [], s = [], m = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = p[i + 1][0] - p[i][0] || 1e-6; s[i] = (p[i + 1][1] - p[i][1]) / dx[i]; }
  m[0] = s[0]; m[n - 1] = s[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : 3 * (dx[i - 1] + dx[i]) / ((2 * dx[i] + dx[i - 1]) / s[i - 1] + (dx[i] + 2 * dx[i - 1]) / s[i]);
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`; for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${(p[i][0] + h).toFixed(1)},${(p[i][1] + m[i] * h).toFixed(1)} ${(p[i + 1][0] - h).toFixed(1)},${(p[i + 1][1] - m[i + 1] * h).toFixed(1)} ${p[i + 1][0].toFixed(1)},${p[i + 1][1].toFixed(1)}`; } return d;
}
function xStreep(a, b, w) {
  const d = (b - a) / DAY, uit = [], max = Math.max(2, Math.floor(w / 74));
  if (d > 80) { let m = new Date(a); m = new Date(m.getFullYear(), m.getMonth() + 1, 1, 12); for (; +m <= b; m = new Date(m.getFullYear(), m.getMonth() + 1, 1, 12)) uit.push([+m, MND[m.getMonth()]]); }
  else { const st = d > 45 ? 14 : 7; let m = maandag(new Date(b)); for (; +m >= a; m = plus(m, -st)) uit.unshift([+m, dat(m)]); }
  const n = Math.ceil(uit.length / max); return uit.filter((_, i) => i % n === 0);
}
function tekenLijn(el, s) {
  const W = el.clientWidth, H = s.h; if (!W) return; const kl = KLEUR[s.c], id = el.dataset.g, F = v => s.k ? fv(s.k, v) : s.f(v), FA = v => s.k ? fAs(s.k, v) : s.f(v);
  let p = s.p.filter(q => q.t >= s.van); const voor = s.p.filter(q => q.t < s.van);
  if (voor.length && p.length) { const a = voor[voor.length - 1], b = p[0]; if (b.t > s.van) p = [{ t: +s.van, v: mix(a.v, b.v, (s.van - a.t) / (b.t - a.t)), x: 1 }, ...p]; }
  else if (voor.length) p = [{ t: +s.van, v: voor[voor.length - 1].v, x: 1 }, { t: s.tot || +VANDAAG, v: voor[voor.length - 1].v, x: 1 }];
  if (!p.length) { el.innerHTML = '<p class="mut sm">Nog geen gegevens in deze periode.</p>'; return; }
  const t0 = +s.van, nu = Math.max(+VANDAAG, p[p.length - 1].t); let t1 = nu, eta = null;
  if (s.eta && s.doel != null) { const ruimte = Math.max(20 * DAY, (nu - t0) * .55); eta = s.eta; t1 = Math.min(nu + ruimte, eta + (nu - t0) * .06); }
  const laatst = p[p.length - 1], w = [...p.map(q => q.v), ...(s.doel != null ? [s.doel] : [])]; let lo = Math.min(...w), hi = Math.max(...w); const r = Math.max(hi - lo, (s.min || 1)); lo -= r * .12; hi += r * (s.klein ? .2 : .16); if (lo < 0 && Math.min(...w) >= 0) lo = 0;
  const yt = nette(lo, hi, s.klein ? 2 : 4, s.stap), lang = Math.max(...yt.map(v => FA(v).length));
  const L = s.klein ? 4 : Math.max(38, lang * 6.6 + 8), R = s.klein ? 8 : 14, T = 16, B = s.klein ? 22 : 26;
  const X = t => L + (t - t0) / (t1 - t0 || 1) * (W - L - R), Y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  const pt = p.map(q => [X(q.t), Y(q.v)]), lijn = pad(pt), echt = p.filter(q => !q.x), dun = echt.length <= 18 && !s.klein;
  let g = `<svg viewBox="0 0 ${W} ${H}" role="img" tabindex="0" aria-label="${esc(s.titel || '')}: van ${esc(F(p[0].v))} naar ${esc(F(laatst.v))}${s.doel != null ? ', doel ' + esc(F(s.doel)) : ''}"><defs><linearGradient id="${id}f" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${kl}" stop-opacity=".26"/><stop offset="1" stop-color="${kl}" stop-opacity="0"/></linearGradient><clipPath id="${id}c"><rect x="${L - 6}" y="0" width="${W - L - R + 14}" height="${H - B + 6}"/></clipPath></defs>`;
  if (!s.klein) yt.forEach(v => { g += `<line class="gl" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${L - 9}" y="${Y(v) + 4}" text-anchor="end">${esc(FA(v))}</text>`; });
  else g += `<line class="gl" x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}"/>`;
  if (s.klein) {
    const xn = X(nu), xe = eta ? X(eta) : null, ziet = xe != null && xe <= W - R + 2, einde = t1 <= nu + DAY; if (xn - L > 92) g += `<text x="${L}" y="${H - 5}">${dat(t0)}</text>`;
    g += `<text x="${xn}" y="${H - 5}" text-anchor="${einde || xn > W - R - 26 ? 'end' : 'middle'}">vandaag</text>`; if (ziet && xe - xn > 56) g += `<text class="lb" x="${Math.min(xe, W - R)}" y="${H - 5}" text-anchor="${xe > W - R - 24 ? 'end' : 'middle'}">${dat(eta)}</text>`;
  } else xStreep(t0, t1, W - L - R).forEach(([t, l]) => { const x = X(t); if (x >= L - 1 && x <= W - R + 1) g += `<text x="${x}" y="${H - 5}" text-anchor="${x > W - R - 16 ? 'end' : 'middle'}">${l}</text>`; });
  if (s.doel != null) { const y = Y(s.doel), onder = s.richting < 0; g += `<line class="goal" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="lb" x="${L + 4}" y="${onder ? y - 7 : y - 7}">Doel ${esc(F(s.doel))}</text>`; }
  g += `<g clip-path="url(#${id}c)"><path d="${lijn}L${pt[pt.length - 1][0].toFixed(1)},${H - B}L${pt[0][0].toFixed(1)},${H - B}Z" fill="url(#${id}f)"/>`;
  const px = X(laatst.t), py = Y(laatst.v);
  if (eta) { const ny = s.nuv != null ? Y(s.nuv) : py; g += `<path d="M${px},${py}L${X(eta)},${Y(s.doel)}" fill="none" stroke="${kl}" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" opacity=".85"/>`; }
  g += `<path d="${lijn}" fill="none" stroke="${kl}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if (dun) echt.slice(0, -1).forEach(q => { g += `<circle cx="${X(q.t)}" cy="${Y(q.v)}" r="4" fill="${kl}" stroke="#0b1b37" stroke-width="2"/>`; });
  if (eta && X(eta) <= W - R + 2) { const ex = X(eta); g += `<circle cx="${ex}" cy="${Y(s.doel)}" r="5.5" fill="#0b1b37" stroke="${kl}" stroke-width="2.4"/>${s.klein ? '' : `<text class="lb" x="${Math.min(ex, W - R)}" y="${Y(s.doel) + (s.richting < 0 ? 22 : -12)}" text-anchor="${ex > W - 60 ? 'end' : 'middle'}">rond ${dat(eta)}</text>`}`; }
  g += `<circle cx="${px}" cy="${py}" r="6" fill="${kl}" stroke="#0b1b37" stroke-width="2.5"/>`;
  if (!s.klein) {                                              // waarde bij het laatste punt, aan de vrije kant van de lijn
    const stijgt = pt.length < 2 || pt[pt.length - 2][1] >= py; let lx, ly, an;
    if (eta) { lx = px + 10; an = 'start'; ly = s.richting < 0 ? py - 9 : py + 21; } else { lx = px + 4; an = 'end'; ly = stijgt ? py - 14 : py + 25; }
    g += `<text class="lb" x="${lx}" y="${ly}" text-anchor="${an}">${esc(F(laatst.v))}</text>`;
  }
  g += `<line class="cross" y1="${T - 6}" y2="${H - B}"/><circle class="cross" r="6" fill="#fff" stroke="${kl}" stroke-width="3"/><rect class="hit" x="0" y="0" width="${W}" height="${H}"/></svg><div class="tip"></div>`;
  el.innerHTML = g; const svg = $('svg', el), [cl, cc] = $$('.cross', el), tip = $('.tip', el); let ix = -1;
  const toon = i => { ix = i; const q = echt[i]; if (!q) return weg(); const x = X(q.t), y = Y(q.v); cl.setAttribute('x1', x); cl.setAttribute('x2', x); cc.setAttribute('cx', x); cc.setAttribute('cy', y); cl.style.opacity = cc.style.opacity = 1;
    tip.innerHTML = `<b>${esc(F(q.v))}</b><span><u style="background:${kl}"></u>${datDg(new Date(q.t))}${s.sub ? ' · ' + s.sub : ''}</span>${s.doel != null ? `<br><span>${Math.abs(s.doel - q.v) < 1e-6 || s.richting * (q.v - s.doel) >= 0 ? 'Doel gehaald' : 'Toen nog ' + esc(fRest(s.k, Math.abs(s.doel - q.v)))}</span>` : ''}`; tip.classList.add('on');
    const b = tip.offsetWidth; tip.style.left = clamp(x - b / 2, 0, W - b) + 'px'; tip.style.top = (y > 86 ? y - tip.offsetHeight - 16 : y + 18) + 'px'; };
  const weg = () => { ix = -1; cl.style.opacity = cc.style.opacity = 0; tip.classList.remove('on'); };
  const dicht = e => { const b = svg.getBoundingClientRect(), x = (e.clientX - b.left) * W / b.width; let k = 0; echt.forEach((q, i) => { if (Math.abs(X(q.t) - x) < Math.abs(X(echt[k].t) - x)) k = i; }); toon(k); };
  svg.addEventListener('pointermove', dicht); svg.addEventListener('pointerdown', dicht); svg.addEventListener('pointerleave', weg); svg.addEventListener('blur', weg);
  svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) toon(echt.length - 1); });
  svg.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); toon(clamp((ix < 0 ? echt.length - 1 : ix) + d, 0, echt.length - 1)); } });
}
function tekenStaven(el, s) {
  const W = el.clientWidth, H = s.h; if (!W) return; const kl = KLEUR[s.c], a = s.p, hi0 = Math.max(...a.map(x => x.v), 1), yt = nette(0, hi0 * 1.08, 3), hi = Math.max(hi0 * 1.14, yt[yt.length - 1]);
  const L = 44, R = 6, T = 20, B = 26, band = (W - L - R) / a.length, bw = Math.min(24, Math.max(4, band - 4)), Y = v => T + (hi - v) / hi * (H - T - B);
  const best = a.reduce((k, x, i) => x.v > a[k].v ? i : k, 0), elk = Math.ceil(a.length / Math.max(2, Math.floor((W - L) / 62)));
  let g = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.titel)}">`;
  yt.forEach(v => { g += `<line class="gl" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${esc(s.f(v, 1))}</text>`; });
  a.forEach((x, i) => { const cx = L + band * (i + .5), h = Math.max(0, H - B - Y(x.v)), y = Y(x.v), r = Math.min(4, h, bw / 2);
    if (h > 0) g += `<path class="bar" data-i="${i}" d="M${cx - bw / 2},${H - B}V${y + r}Q${cx - bw / 2},${y} ${cx - bw / 2 + r},${y}H${cx + bw / 2 - r}Q${cx + bw / 2},${y} ${cx + bw / 2},${y + r}V${H - B}Z" fill="${kl}" opacity="${x.bezig ? .45 : .92}"/>`;
    if (i % elk === 0) g += `<text x="${cx}" y="${H - 6}" text-anchor="middle">${dat(x.t)}</text>`;
    if (i === best && x.v) g += `<text class="lb" x="${cx}" y="${y - 7}" text-anchor="middle">${esc(s.f(x.v))}</text>`;
    g += `<rect class="hit" tabindex="-1" data-i="${i}" x="${L + band * i}" y="${T - 10}" width="${band}" height="${H - B - T + 10}"/>`; });
  el.innerHTML = g + '</svg><div class="tip"></div>'; const tip = $('.tip', el);
  $$('.hit', el).forEach(h => { const i = +h.dataset.i, x = a[i], cx = L + band * (i + .5); const aan = () => { $$('.bar', el).forEach(b => b.style.filter = +b.dataset.i === i ? 'brightness(1.18)' : ''); tip.innerHTML = `<b>${esc(s.f(x.v))}</b><span>week van ${dat(x.t)}</span><br><span>${esc(x.sub)}</span>`; tip.classList.add('on'); const b = tip.offsetWidth; tip.style.left = clamp(cx - b / 2, 0, W - b) + 'px'; tip.style.top = Math.max(-8, Y(x.v) - tip.offsetHeight - 10) + 'px'; }; h.addEventListener('pointerenter', aan); h.addEventListener('pointerdown', aan); h.addEventListener('pointerleave', () => { tip.classList.remove('on'); $$('.bar', el).forEach(b => b.style.filter = ''); }); });
}
function tabelVan(s) {
  const F = v => s.k ? fv(s.k, v) : s.f(v), p = s.p.filter(q => q.t >= +s.van - 1).slice().reverse();
  return `<div class="sx" style="max-height:${s.h}px;overflow:auto"><table class="tbl"><thead><tr><th>${s.type === 'staven' ? 'Week van' : 'Datum'}</th><th>${esc(s.titel)}</th></tr></thead><tbody>${p.map(q => `<tr><td>${s.type === 'staven' ? dat(q.t) : datDg(new Date(q.t))}</td><td>${esc(F(q.v))}</td></tr>`).join('')}</tbody></table>${s.doel != null ? `<p class="mut sm" style="padding-top:10px">Doel: ${esc(F(s.doel))}</p>` : ''}</div>`;
}
const teken = el => { const s = GR.get(el.dataset.g); if (!s) return; if (s.tabel) { el.style.height = 'auto'; el.innerHTML = tabelVan(s); } else { el.style.height = s.h + 'px'; (s.type === 'staven' ? tekenStaven : tekenLijn)(el, s); } };
const tekenAlles = () => { $$('.chart[data-g]').forEach(teken); $$('.lijfkaart').forEach(tekenLijf); };
/* lijnen van de meetpunten op het lichaam naar hun label */
function tekenLijf(k) {
  const svg = $('svg.lijn', k), b = k.getBoundingClientRect(); if (!svg) return; svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
  svg.innerHTML = $$('.spot', k).map((l, i) => { const n = $(`.node[data-n="${i}"]`, k).getBoundingClientRect(), r = l.getBoundingClientRect(); if (!r.width) return ''; const x = n.left + n.width / 2 - b.left, y = n.top + n.height / 2 - b.top, links = r.left - b.left < x, lx = (links ? r.right : r.left) - b.left, ly = r.top + r.height / 2 - b.top, ex = lx + (links ? 1 : -1) * Math.min(38, Math.abs(x - lx) * .4); return `<path d="M${x},${y}L${ex},${ly}H${lx}"/>`; }).join('');
}

/* sparkline en ring */
function spark(p, c) {
  if (p.length < 2) return '<span></span>'; const kl = KLEUR[c], lo = Math.min(...p), hi = Math.max(...p), id = U + 's' + (++grN), q = p.map((v, i) => [i / (p.length - 1) * 100, 28 - (hi === lo ? .5 : (v - lo) / (hi - lo)) * 23]), d = pad(q);
  return `<svg class="spark" viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${kl}" stop-opacity=".5"/><stop offset="1" stop-color="${kl}" stop-opacity="0"/></linearGradient></defs><path d="${d}L100,34L0,34Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${kl}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
const uitdun = (p, n) => p.length <= n ? p : Array.from({ length: n }, (_, i) => p[Math.round(i * (p.length - 1) / (n - 1))]);
function ring(v, label, eenheid) {
  const r = 44, o = 2 * Math.PI * r, id = U + 'r' + (++grN), x = v == null ? 0 : v;
  return `<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7dfdd6"/><stop offset="1" stop-color="#10f0b4"/></linearGradient></defs><circle class="bg" cx="50" cy="50" r="${r}" stroke-width="7"/><circle class="fg" cx="50" cy="50" r="${r}" stroke-width="7" stroke="url(#${id})" stroke-dasharray="${o}" data-o="${o * (1 - x / 100)}" stroke-dashoffset="${o}" transform="rotate(-90 50 50)" ${x ? '' : 'opacity="0"'}/></svg><div class="v"><b data-tel="${Math.round(x)}">${v == null ? '0' : Math.round(x)}</b><sup>${eenheid}</sup><span>${label}</span></div></div>`;
}
const miniRing = v => { const r = 23, o = 2 * Math.PI * r; return `<span class="mini"><svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="${r}" fill="none" stroke="#2f3f60" stroke-width="5"/>${v ? `<circle cx="27" cy="27" r="${r}" fill="none" stroke="#2ff0bd" stroke-width="5" stroke-linecap="round" stroke-dasharray="${o * v / 100} ${o}" transform="rotate(-90 27 27)"/>` : ''}</svg><span>${Math.round(v || 0)}<i>%</i></span></span>`; };
const track = (s, tekst = true) => `<div class="track ${s.m.c === 'gold' ? '' : s.m.c}" style="--p:${s.pct.toFixed(1)}"><div class="tb" role="img" aria-label="${Math.round(s.pct)} procent van start naar doel"><i></i><b></b></div>${tekst ? `<div class="tl"><span>Start <b>${fv(s.k, s.start)}</b></span><span>Doel <b>${fv(s.k, s.ziel)}</b></span></div>` : ''}</div>`;

/* ============================================================
   KLANT
   ============================================================ */
const S = { rol: opt.rol || null, tab: 'overzicht', range: 'all', metric: 'pbf', me: 'jonas', voorbeeld: false, adm: { v: 'klanten', id: null, t: 'overzicht', q: '' }, lijf: 'nu', logAlles: false, wie: 'jonas', get klanten() { return DB.klanten; }, set klanten(v) { DB.klanten = v; } };
const klant = id => S.klanten.find(c => c.id === id);
const ik = () => klant(S.me);
const initialen = c => (c.first[0] || '') + (c.last[0] || '');
const TABS = [['overzicht', 'Overzicht', 'house'], ['doelen', 'Doelen', 'target'], ['training', 'Training', 'dumbbell'], ['lichaam', 'Lichaam', 'scan-heart'], ['herstel', 'Herstel', 'moon']];
const RANGES = [['4', '4 weken'], ['8', '8 weken'], ['12', '12 weken'], ['all', 'Sinds start']];
const periode = () => `<div class="seg" role="group" aria-label="Periode">${RANGES.map(([v, l]) => `<button data-a="range" data-v="${v}" aria-pressed="${String(S.range) === v}">${l}</button>`).join('')}</div>`;
const periodeTxt = c => S.range === 'all' ? `sinds ${datL(pd(c.start))}` : `in de laatste ${S.range} weken`;
const leeg = (icoon, t, s) => `<div class="empty">${ic(icoon)}<b>${t}</b>${s}</div>`;

function kopKlant(c) {
  const dv = MERK.find(m => m.id === c.device);
  return `<header class="top"><button class="logo" data-a="tab" data-v="overzicht" aria-label="Aurix, naar overzicht">${img('logo', 'Aurix')}</button><i class="vr"></i>
    <nav class="tabs" aria-label="Hoofdmenu">${TABS.map(([k, l]) => `<button data-a="tab" data-v="${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>
    <button class="status" data-a="naarKoppel" aria-label="${dv ? dv.n + ' gekoppeld' : 'Horloge of ring koppelen'}">${ic('watch', dv && dv.ic !== 'ring' ? '' : 'uit')}${ic('ring', dv && dv.ic === 'ring' ? '' : 'uit')}${dv ? `${ic('circle-check', 'ok')}<em>Gesynchroniseerd · 07:12</em>` : '<em>Horloge koppelen</em>'}</button><i class="vr"></i>
    <button class="ava" data-a="menu" aria-label="Menu van ${esc(c.first)}">${esc(initialen(c))}</button>
    <button class="menuknop" data-a="menu">${ic('menu')}Menu</button></header>`;
}
const onderbalk = (lijst, nu, a) => `<nav class="tabbar" aria-label="Hoofdmenu">${lijst.map(([k, l, i]) => `<button data-a="${a}" data-v="${k}" ${nu === k ? 'aria-current="page"' : ''}>${ic(i)}${l}</button>`).join('')}</nav>`;

/* ---------- hero ---------- */
const plaat = (c, extra = '') => c && c.sex === 'v'
  ? `<div class="plate v">${img('hero_v', 'Hardloopster bij zonsondergang')}<i class="zon"></i>${extra}</div>`
  : `<div class="plate">${img('hero', 'Hardloper met gouden feniksvleugels')}<i class="gloed"></i><i class="zon"></i>${extra}</div>`;
const groet = () => { const u = NU.getHours(); return u < 6 ? 'Goedenacht' : u < 12 ? 'Goedemorgen' : u < 18 ? 'Goedemiddag' : 'Goedenavond'; };
function kopzin(p, c) {
  if (p == null || p < 12) return 'Klaar om te knallen.'; if (p >= 100) return 'Alles gehaald.'; if (p >= 84) return 'Bijna daar.'; if (p >= 58) return 'Nog even knallen.'; if (p >= 50) return 'Over de helft.'; if (p >= 38) return 'Bijna halfweg.'; return 'Goed vertrokken.';
}
function onderzin(c) {
  const o = open(c).filter(s => s.nu != null); if (!c.goals.length) return 'Kevin stelt je doelen in na je eerste meting.'; if (!o.length) return 'Tijd voor nieuwe doelen. Kevin bekijkt ze met jou.';
  const a = o.slice(0, 2).map(s => s.m.rest(fRest(s.k, s.rest))); return `Nog ${a.join(' en ')} te gaan.`;
}
function rij(c, k) { const m = M[k], r = reeks(c, k), v = m.src === 'dag' ? (c.daily.length ? c.daily[c.daily.length - 1][m.k] : null) : nuW(c, k); if (v == null) return ''; return `<li>${ic(m.ic, m.c[0] === 'c' ? 'co' : m.c[0])}<div><small>${m.n}</small><b>${fv(k, v)}</b></div>${spark(uitdun(r.map(p => p.v), 26), m.c)}</li>`; }
function hero(c) {
  const p = totaal(c), n = reeksWeken(c), rijen = ['weight', 'smm', c.device ? 'rhr' : 'pbf'].map(k => rij(c, k)).join('');
  const node = (x, y, d) => `<i class="node" style="left:${x / 10.8}%;top:${(y + 110) / 5.94}%;animation-delay:${d}s"></i>`;
  return `<section class="hero">${plaat(c, c.sex === 'v' ? '' : node(551, 160, 0) + node(509, 173, -1.1) + node(592, 209, -.5) + node(572, 250, -1.8) + node(576, 315, -2.4) + node(560, 373, -.9))}
    <div class="hero-in"><div class="hero-l"><div class="eyebrow">${groet()}, ${esc(c.first)}</div><h1>${kopzin(p, c)}</h1><p>${onderzin(c)}</p>
      <button class="btn" data-a="tab" data-v="doelen">Bekijk je doelen ${ic('arrow-right')}</button>
      <div class="vlam">${ic('flame')}${n > 1 ? `Al ${n} weken op rij je weekdoel gehaald` : `${c.sessions.length} training${c.sessions.length === 1 ? '' : 'en'} sinds je start`}</div></div>
    <div class="hero-r">${ring(p, 'op weg naar<br>je doelen', '%')}<ul class="rows">${rijen || '<li><span></span><div class="mut">Je eerste meting komt hier</div></li>'}</ul></div></div></section>`;
}

/* ---------- overzicht ---------- */
function fotoDoel(s, foto) {
  const [kl, i] = DOMC[s.m.dom];
  return `<button class="foto" data-a="doel" data-v="${s.g.id}">${img(foto)}<div class="lab ${kl[0]}">${ic(i)}${s.m.dom}</div><h3>${s.nu == null ? s.m.n : 'Nog ' + fRest(s.k, s.rest)}</h3><div class="sub">${s.nu == null ? 'Nog geen meting' : `${s.m.n}: nu ${fv(s.k, s.nu)}`}</div>${track(s)}</button>`;
}
function vOverzicht(c) {
  const o = open(c), kies = ['Kracht', 'Lichaam', 'Herstel'].map(d => o.find(s => s.m.dom === d)).filter(Boolean); o.forEach(s => { if (kies.length < 3 && !kies.includes(s)) kies.push(s); });
  const fotos = { Kracht: 'c_train', Lichaam: 'c_food', Herstel: 'c_rest' }, gebruikt = {};
  const kaarten = kies.map(s => { const f = gebruikt[s.m.dom] ? s.m.img : fotos[s.m.dom]; gebruikt[s.m.dom] = 1; return fotoDoel(s, f); }).join('');
  const ls = [...c.sessions].sort((a, b) => a.date < b.date ? 1 : -1), met = ls.find(s => s.note), sc = c.scans[c.scans.length - 1];
  return `${hero(c)}<div class="wrap">
  <section class="sec na-hero"><div class="sec-h"><h2>Hoe ver nog?</h2><div class="r"><button class="lnk" data-a="tab" data-v="doelen">Alle doelen ${ic('arrow-up-right')}</button></div></div>
    ${kaarten ? `<div class="grid g3">${kaarten}</div>` : `<div class="card">${leeg('target', 'Nog geen doelen', 'Kevin stelt ze samen met jou in.')}</div>`}</section>
  ${vooruitgang(c)}
  <section class="sec"><div class="grid g3">
    <div class="card" style="grid-column:span 1"><div class="kevin"><span class="ava">${img('kevin', 'Kevin')}</span><div><blockquote>${met ? esc(met.note) : 'Welkom bij Aurix. Na elke training laat ik hier een bericht voor je achter.'}</blockquote><footer>Kevin${met ? `, na je training van ${datDg(pd(met.date))}` : ''}</footer></div></div></div>
    <div class="card zaal">${img('gym')}<div class="lab g">${ic('calendar-days')}Volgende training</div><h3 style="font-size:25px;margin:13px 0 3px">${c.next ? `${wanneer(pd(c.next.date)).replace(/^./, x => x.toUpperCase())} om ${c.next.time}` : 'Nog niet gepland'}</h3><p class="mut">${c.next ? esc(c.next.type) + ' met Kevin' : 'Boek je volgende training'}</p></div>
    <div class="card"><div class="lab m">${ic('leaf')}Voeding</div><h3 style="font-size:25px;margin:13px 0 3px">${c.protein ? `${c.protein} g eiwit per dag` : 'Nog geen richtlijn'}</h3><p class="mut">${sc ? `Kevins richtlijn na je scan van ${datL(pd(sc.date))}` : 'Volgt na je eerste scan'}</p></div>
  </div></section></div>`;
}
function vooruitgang(c) {
  const kan = ['pbf', 'weight', 'smm', 'squat', 'bench', 'deadlift', 'pullup', 'sleep'].filter(k => reeks(c, k).length); if (!kan.length) return '';
  if (!kan.includes(S.metric)) S.metric = kan[0]; const k = S.metric, m = M[k], van = bereik(c), d = openDoel(c, k), nu = nuW(c, k), dl = nu - opT(c, k, +van);
  const ses = c.sessions.filter(s => +pd(s.date) >= +van);
  const g = chart({ k, titel: m.n, c: m.c, p: reeks(c, k), van, doel: d ? d.ziel : null, richting: d ? d.r : 1, eta: d ? d.eta : null, nuv: nu, h: 310, stap: m.dur ? 30 : 0, sub: m.dur ? 'gemiddelde van 7 dagen' : '' });
  const kop2 = ['pbf', 'weight', 'smm', 'squat', 'bench'].filter(x => kan.includes(x));
  return `<section class="sec"><div class="sec-h"><h2>Jouw vooruitgang</h2><div class="r">${periode()}</div></div><div class="vp">
    <div class="card"><div class="keuze schuif" role="group" aria-label="Kies wat je wil zien">${kan.map(x => `<button class="chip" data-a="metric" data-v="${x}" aria-pressed="${x === k}">${M[x].n}</button>`).join('')}</div>
      <div class="gk"><span class="nu">${fv(k, nu)}</span><span class="ver"><b>${Math.abs(dl) < .001 ? 'Gelijk gebleven' : fDelta(k, dl)}</b> ${periodeTxt(c)}${d ? `<br>Nog <b>${fRest(k, d.rest)}</b> tot je doel` : ''}</span><span class="r">${tabKnop()}</span></div>${g}</div>
    <div class="card"><h3 style="font-size:18.5px;margin-bottom:10px">${S.range === 'all' ? 'Sinds je start' : `Laatste ${S.range} weken`}</h3><ul class="delta">
      ${kop2.map(x => { const v = nuW(c, x) - opT(c, x, +van); return `<li>${ic(M[x].ic, M[x].c[0])}<span>${M[x].n}</span><b>${Math.abs(v) < .001 ? 'gelijk' : fDelta(x, v)}</b></li>`; }).join('')}
      <li>${ic('calendar-days', 'mut')}<span>Trainingen</span><b>${ses.length}</b></li><li>${ic('trending-up', 'mut')}<span>Getild gewicht</span><b>${nf(som(ses.map(volume)) / 1000, 0)} ton</b></li></ul></div></div></section>`;
}
const tabKnop = () => `<button class="icb" data-a="tabel" aria-label="Toon als tabel" title="Toon als tabel">${ic('table-2')}</button>`;

/* ---------- doelen ---------- */
function vDoelen(c) {
  const o = open(c), k = klaar(c), p = totaal(c);
  if (!c.goals.length) return `<div class="wrap" style="padding-top:26px"><div class="card">${leeg('target', 'Nog geen doelen', 'Kevin stelt ze samen met jou in.')}</div></div>`;
  return `<div class="wrap"><section class="sec" style="margin-top:22px"><div class="sec-h"><div><h2>Van start naar doel</h2><p>${o.length ? `Gemiddeld ${Math.round(p)}% van de weg zit erop.` : 'Al je doelen zijn gehaald.'} Kevin stelt je doelen in.</p></div></div>
    ${o.length ? `<div class="card banen"><div class="baan-kop"><div><span>Start</span><span>Halfweg</span><span class="finish">Doel ${ic('flag')}</span></div></div>
      ${o.map(s => `<button class="baan" data-a="doel" data-v="${s.g.id}"><span class="th">${img(s.m.img)}</span><span class="nm"><b>${s.m.n}</b><small>${s.nu == null ? 'nog geen meting' : `nu ${fv(s.k, s.nu)}`}</small></span>${track(s)}<span class="rest">${s.rest == null ? '' : `<small>nog</small>${fRest(s.k, s.rest)}`}</span></button>`).join('')}</div>` : ''}</section>
    <section class="sec"><div class="grid g2">${o.map(s => doelKaart(c, s)).join('')}</div></section>
    ${k.length ? `<section class="sec"><div class="sec-h"><h2>Al gehaald</h2></div><div class="grid g3">${k.map(s => `<div class="card gehaald"><span class="cirk">${ic('check')}</span><div><b style="font-size:18px">${s.m.n} ${fv(s.k, s.ziel)}</b><div class="mut sm">${s.op ? datL(s.op) : ''}, van ${fv(s.k, s.start)}</div></div></div>`).join('')}</div></section>` : ''}</div>`;
}
function doelKaart(c, s) {
  const [kl, i] = DOMC[s.m.dom], r = reeks(c, s.k);
  return `<article class="card doel"><div class="kop">${img(s.m.img)}<div class="lab ${kl[0]}">${ic(i)}${s.m.dom}</div>${stag(s)}<h3>${s.m.n}</h3><div class="groot">${s.rest == null ? 'Nog te meten' : 'Nog ' + fRest(s.k, s.rest)}</div></div>
    <div class="lijf">${r.length ? chart({ k: s.k, titel: s.m.n, c: s.m.c, p: r, van: pd(c.start), doel: s.ziel, richting: s.r, eta: s.eta, nuv: s.nu, h: 158, klein: true, sub: s.m.dur ? 'gemiddelde van 7 dagen' : '' }) : ''}
      <div class="feit"><div><small>Start</small><b>${fv(s.k, s.start)}</b></div><div><small>Nu</small><b>${fv(s.k, s.nu)}</b></div><div><small>Doel${s.g.by ? ` tegen ${dat(pd(s.g.by))}` : ''}</small><b>${fv(s.k, s.ziel)}</b></div></div>
      <p class="mut sm">${tempo(s)}</p></div></article>`;
}

/* ---------- training ---------- */
function vTraining(c) {
  if (!c.sessions.length) return `<div class="wrap" style="padding-top:26px"><div class="card">${leeg('dumbbell', 'Nog geen trainingen', 'Na je eerste training zie je hier wat je getild hebt.')}</div></div>`;
  const van = bereik(c), ses = c.sessions.filter(s => +pd(s.date) >= +van), rec = records(c), vol = som(ses.map(volume)), alle = c.sessions.map(volume), gem = a => som(a) / a.length, meer = alle.length >= 8 ? Math.round((gem(alle.slice(-4)) / gem(alle.slice(0, 4)) - 1) * 100) : null;
  const w = perWeek(c), wk = []; for (let m = maandag(van); m <= VANDAAG; m = plus(m, 7)) { const a = (w[iso(m)] || []).filter(s => +pd(s.date) >= +van); wk.push({ t: +m, v: som(a.map(volume)), sub: a.length === 1 ? '1 training' : `${a.length} trainingen`, bezig: +m === +maandag(VANDAAG) }); }
  const lifts = ['squat', 'bench', 'deadlift', 'pullup'].filter(k => reeks(c, k).length), log = [...c.sessions].sort((a, b) => a.date < b.date ? 1 : -1), toon = S.logAlles ? log : log.slice(0, 6);
  return `<div class="wrap"><section class="sec" style="margin-top:22px"><div class="sec-h"><h2>Training</h2><div class="r">${periode()}</div></div>
    <div class="grid g4">${[['Trainingen', ses.length, '', `${c.perWeek} per week gepland`], ['Getild gewicht', nf(vol / 1000, 1), 'ton', 'alle herhalingen samen'], ['Per training', nf(ses.length ? vol / ses.length / 1000 : 0, 1), 'ton', meer > 0 ? `nu ${meer}% meer dan in je eerste weken` : 'gemiddeld'], ['Weken op rij', reeksWeken(c), '', 'je weekdoel gehaald']].map(([a, b, u, d]) => `<div class="card stat"><small>${a}</small><b>${b}${u ? `<span>${u}</span>` : ''}</b><p>${d}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><h2>Zwaarste set per oefening</h2></div><div class="grid ${lifts.length > 3 ? 'g4' : 'g3'} klein">${lifts.map(k => { const d = openDoel(c, k), r = reeks(c, k); return `<div class="card lift"><div class="kop">${img(M[k].img)}<h3>${M[k].n}</h3><div class="kr"><b>${fv(k, nuW(c, k))}</b><span>${d ? `nog ${fRest(k, d.rest)}` : `${fDelta(k, nuW(c, k) - opT(c, k, +van))} ${S.range === 'all' ? 'sinds je start' : ''}`}</span></div></div><div class="lijf">${chart({ k, titel: M[k].n, c: 'gold', p: r, van, doel: d ? d.ziel : null, richting: 1, eta: d ? d.eta : null, nuv: nuW(c, k), h: 150, klein: true })}</div></div>`; }).join('')}</div></section>
  <section class="sec"><div class="card"><div class="kaartkop"><h3>Getild gewicht per week</h3><span class="r">${tabKnop()}</span></div>${chart({ type: 'staven', titel: 'Getild gewicht per week', c: 'gold', p: wk, van: maandag(van), h: 230, f: (v, as) => as ? nf(v / 1000, 0, 1) + ' t' : nf(v / 1000, 1) + ' ton' })}</div></section>
  <section class="sec"><div class="sec-h"><h2>Logboek</h2></div><div class="card log">${toon.map((s, i) => logRij(s, rec, i === 0)).join('')}${log.length > 6 ? `<button class="minib" style="margin:4px 20px 14px" data-a="logAlles">${S.logAlles ? 'Toon minder' : `Toon alle ${log.length} trainingen`}</button>` : ''}</div></section></div>`;
}
function logRij(s, rec, openStaan, acties = '') {
  const d = pd(s.date), pr = rec[s.id] || {}, n = Object.keys(pr).length;
  return `<details ${openStaan ? 'open' : ''}><summary><span class="dag"><small>${MND[d.getMonth()]}</small><b>${d.getDate()}</b></span><span class="ti"><b>${esc(s.type)}</b><span>${DG[d.getDay()]} ${esc(s.time)} · ${s.dur} min · ${s.ex.length} oefeningen${n ? ` · ${n} record${n > 1 ? 's' : ''}` : ''}</span></span>${ic('chevron-down', 'chev')}</summary>
    <ul class="oef">${s.ex.map(e => `<li><b>${esc(e.n)} ${pr[e.n] ? `<span class="tag wa" style="margin-left:6px">${ic('trophy')}Record</span>` : ''}</b><span class="sets">${setTxt(e.n, e.sets)}</span></li>`).join('')}${s.note ? `<li class="nota" style="display:block"><b>Kevin:</b> ${esc(s.note)}</li>` : ''}${acties}</ul></details>`;
}

/* ---------- lichaam ---------- */
function vLichaam(c) {
  const a = c.scans[0], z = c.scans[c.scans.length - 1]; if (!z) return `<div class="wrap" style="padding-top:26px"><div class="card">${leeg('scan-heart', 'Nog geen meting', 'Kevin plant je InBody-nulmeting. Daarna zie je hier je cijfers.')}</div></div>`;
  const v = S.lijf === 'nu' ? z : a, meer = c.scans.length > 1, arm = s => s.ra + s.la, been = s => s.rl + s.ll;
  const spots = [['Armen', arm(v), arm(v) - arm(a)], ['Romp', v.tr, v.tr - a.tr], ['Benen', been(v), been(v) - been(a)]], heeft = z.tr != null && z.tr !== '';
  const sp = ([n, w, d], i) => `<div class="spot s${i}"><small>${n}</small><b>${nf(w, 1)} kg</b>${S.lijf === 'nu' && meer ? `<em>${d >= 0 ? '+' : '−'}${nf(Math.abs(d), 1)}</em>` : ''}</div>`;
  const node = (x, y, i) => `<i class="node" data-n="${i}" style="left:${x / 10.8}%;top:${(y + 110) / 5.94}%"></i>`;
  const kaart = c.sex === 'm' && heeft ? `<div class="card lijfkaart"><div class="plate">${img('hero', 'Hardloper met de meetpunten van de InBody')}<i class="gloed"></i>${node(509, 173, 0)}${node(592, 209, 1)}${node(560, 373, 2)}</div><svg class="lijn" aria-hidden="true"></svg>
      <header><div><h3 style="font-size:19px">Spiermassa per lichaamsdeel</h3><p class="mut sm">${S.lijf === 'nu' ? `Scan van ${datL(pd(z.date))}` : `Nulmeting van ${datL(pd(a.date))}`}</p></div>${meer ? `<div class="seg" role="group" aria-label="Start of nu"><button data-a="lijf" data-v="start" aria-pressed="${S.lijf === 'start'}">Start</button><button data-a="lijf" data-v="nu" aria-pressed="${S.lijf === 'nu'}">Nu</button></div>` : ''}</header>
      <div class="spots">${spots.map(sp).join('')}</div></div>`
    : heeft ? `<div class="card"><div class="kaartkop"><h3>Spiermassa per lichaamsdeel</h3></div><div class="grid g3">${spots.map(s => `<div class="stat"><small>${s[0]}</small><b>${nf(s[1], 1)}<span>kg</span></b><p>${meer ? `${s[2] >= 0 ? '+' : '−'}${nf(Math.abs(s[2]), 1)} kg sinds je start` : 'nulmeting'}</p></div>`).join('')}</div><div style="margin-top:20px">${compo(c, a, z)}</div></div>` : '';
  const rijen = [['weight', 'Gewicht'], ['pbf', 'Vetpercentage'], ['smm', 'Spiermassa'], ['visc', 'Visceraal vet']];
  const kernl = `<div class="card"><div class="kaartkop"><h3>Je laatste meting</h3><span class="mut sm r">InBody 380 · ${dat(pd(z.date))}</span></div><ul class="delta">${rijen.map(([k, n]) => `<li>${ic(M[k].ic, M[k].c[0])}<span>${n}${meer ? `<br><small class="dim">${fDelta(k, z[k] - a[k]) === '0' ? 'gelijk' : fDelta(k, z[k] - a[k])} sinds je start</small>` : ''}</span><b>${fv(k, z[k])}</b></li>`).join('')}${z.pha ? `<li>${ic('activity', 't')}<span>Fasehoek<br><small class="dim">zegt iets over de conditie van je cellen</small></span><b>${nf(z.pha, 1)}°</b></li>` : ''}</ul></div>`;
  const gr = ['weight', 'pbf', 'smm', 'visc'].filter(k => reeks(c, k).length);
  return `<div class="wrap"><section class="sec" style="margin-top:22px"><div class="sec-h"><h2>Lichaam</h2><p>${c.scans.length} InBody-meting${c.scans.length > 1 ? 'en' : ''} sinds ${datL(pd(a.date))}</p></div>
    <div class="grid lijfgrid">${kaart}<div class="grid" style="align-content:start">${kernl}${c.sex === 'm' ? `<div class="card">${compo(c, a, z)}</div>` : ''}</div></div></section>
  ${meer ? `<section class="sec"><div class="sec-h"><h2>Verloop</h2><div class="r">${periode()}</div></div><div class="grid g4 klein">${gr.map(k => { const d = openDoel(c, k), van = bereik(c); return `<div class="card"><h3>${M[k].n}</h3><div class="kr"><b>${fv(k, nuW(c, k))}</b><span>${d ? `nog ${fRest(k, d.rest)}` : fDelta(k, nuW(c, k) - opT(c, k, +van))}</span></div>${chart({ k, titel: M[k].n, c: M[k].c, p: reeks(c, k), van, doel: d ? d.ziel : null, richting: d ? d.r : 1, eta: d ? d.eta : null, h: 150, klein: true, min: k === 'smm' ? 1.4 : 1 })}</div>`; }).join('')}</div></section>` : ''}
  <section class="sec"><div class="card"><div class="kaartkop"><h3>Alle metingen</h3></div>${scanTabel(c)}</div></section></div>`;
}
function compo(c, a, z) {
  const deel = s => [['Spiermassa', s.smm, '#c4932b', '#0a1222'], ['Vetmassa', s.fat, '#14a585', '#0a1222'], ['Botten, organen en vocht', s.weight - s.smm - s.fat, '#4a5c80', '#fff']];
  const balk = (s, max, l) => `<div class="rij"><span>${l}</span><b>${nf(s.weight, 1)} kg</b></div><div class="bar" style="width:${s.weight / max * 100}%">${deel(s).map(([n, v, k, t]) => `<div style="flex:${v};background:${k};color:${t}" title="${n}: ${nf(v, 1)} kg">${nf(v, 1)}</div>`).join('')}</div>`, max = Math.max(a.weight, z.weight);
  return `<div class="compo"><div class="kaartkop"><h3>Waar je gewicht uit bestaat</h3></div>${a !== z ? balk(a, max, `Start, ${dat(pd(a.date))}`) : ''}${balk(z, max, `Nu, ${dat(pd(z.date))}`)}<div class="legend">${deel(z).map(d => `<span><i style="background:${d[2]}"></i>${d[0]}</span>`).join('')}</div></div>`;
}
function scanTabel(c) {
  const s = c.scans.slice(-6), R = [['Gewicht (kg)', 'weight', 1], ['Vetpercentage (%)', 'pbf', 1], ['Vetmassa (kg)', 'fat', 1], ['Spiermassa (kg)', 'smm', 1], ['Visceraal vet', 'visc', 0], ['Lichaamswater (l)', 'tbw', 1], ['ECW-ratio', 'ecw', 3], ['Fasehoek (°)', 'pha', 1], ['Rechterarm (kg)', 'ra', 2], ['Linkerarm (kg)', 'la', 2], ['Romp (kg)', 'tr', 1], ['Rechterbeen (kg)', 'rl', 2], ['Linkerbeen (kg)', 'll', 2], ['InBody-score', 'score', 0]].filter(r => s.some(x => x[r[1]] !== '' && x[r[1]] != null));
  return `<div class="sx"><table class="tbl"><thead><tr><th>Waarde</th>${s.map(x => `<th>${dat(pd(x.date))}</th>`).join('')}</tr></thead><tbody>${R.map(([n, k, d]) => `<tr><td>${n}</td>${s.map(x => `<td>${x[k] === '' || x[k] == null ? '' : nf(x[k], d)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/* ---------- herstel ---------- */
function vHerstel(c) {
  const dv = MERK.find(m => m.id === c.device), van = bereik(c), sc = herstel(c), d = c.daily[c.daily.length - 1];
  const boven = dv && d ? `<section class="sec" style="margin-top:22px"><div class="sec-h"><h2>Herstel</h2><p>${dv.n} · gesynchroniseerd om 07:12</p><div class="r">${periode()}</div></div><div class="grid herst">
      <div class="foto hs">${img('c_rest')}<div class="hero-r">${ring(sc, 'Herstelscore', '/100')}<ul class="rows">${['sleep', 'rhr', 'hrv'].map(k => rij(c, k)).join('')}</ul></div><p class="mut sm" style="margin-top:12px">Je slaap, rusthartslag en HRV van vannacht, vergeleken met je eigen gemiddelde van de laatste 4 weken.</p></div>
      <div class="grid klein" style="align-content:stretch">${['sleep', 'rhr', 'hrv'].map(k => { const g = openDoel(c, k), nu = nuW(c, k); return `<div class="card hk"><span class="tk">${tabKnop()}</span><div><h3>${M[k].n}</h3><div class="kr"><b>${fv(k, nu)}</b></div><span class="mut sm">gemiddelde van 7 dagen<br>${g ? `nog ${fRest(k, g.rest)} tot je doel` : `${fDelta(k, Math.round(nu - opT(c, k, +van)))} ${periodeTxt(c)}`}</span></div>${chart({ k, titel: M[k].n, c: M[k].c, p: reeks(c, k).filter((_, i) => i > 5), van: new Date(Math.max(+van, (reeks(c, k)[6] || { t: 0 }).t)), doel: g ? g.ziel : null, richting: 1, h: 132, klein: true, sub: 'gemiddelde van 7 dagen' })}</div>`; }).join('')}</div></div></section>`
    : `<section class="sec" style="margin-top:22px"><div class="sec-h"><h2>Herstel</h2></div><div class="foto hs" style="min-height:250px">${img('c_rest')}<div class="lab p">${ic('moon')}Herstel</div><h3>Koppel je horloge of ring</h3><p class="sub" style="max-width:30em;display:block">Dan zien Kevin en jij hoe je slaapt en hoe goed je hersteld bent voor je volgende training.</p></div></section>`;
  return `<div class="wrap">${boven}<section class="sec" data-id="koppel"><div class="sec-h"><div><h2>Horloge of ring</h2><p>Jij beslist wat Kevin ziet. Je kan altijd weer loskoppelen.</p></div></div><div class="card"><ul class="kopp">${MERK.map(m => { const aan = c.device === m.id; return `<li class="${aan ? 'aan' : ''}"><span class="bol">${ic(m.ic)}</span><div><b>${m.n}</b><span>${aan ? 'Gekoppeld · slaap, rusthartslag en HRV' : m.via === 'web' ? `${m.soort} · rechtstreeks via je ${m.n.split(' ')[0]}-account` : `${m.soort} · via de Aurix-app op je telefoon`}</span></div>${aan ? `<button class="btn s o" data-a="ontkoppel">Loskoppelen</button>` : `<button class="btn s ${c.device ? 'o' : ''}" data-a="koppel" data-v="${m.id}">Koppelen</button>`}</li>`; }).join('')}</ul></div></section></div>`;
}
const VIEW = { overzicht: vOverzicht, doelen: vDoelen, training: vTraining, lichaam: vLichaam, herstel: vHerstel };

/* ---------- aanmelden ---------- */
function vLogin() {
  const j = klant('jonas'), k = S.wie === 'kevin';
  return `<div class="scroll" data-id="sc"><main class="login">${plaat(null)}${img('logo', 'Aurix', 'class="lg"')}<div class="in"><h1>Zie hoe ver je al staat.</h1><p class="intro">Je metingen, je trainingen en je doelen op één plek.</p>
    <form data-f="login"><div class="wie" role="group" aria-label="Voorbeeldaccount"><button type="button" data-a="wie" data-v="jonas" aria-pressed="${!k}"><span class="ava">${initialen(j)}</span><span><b>Jonas</b><small>klant</small></span></button><button type="button" data-a="wie" data-v="kevin" aria-pressed="${k}"><span class="ava">${img('kevin')}</span><span><b>Kevin</b><small>trainer</small></span></button></div>
      <label class="veld"><span>E-mailadres</span><input class="inp" type="email" autocomplete="off" value="${k ? 'kevin@voorbeeld.be' : j.email}" readonly></label><label class="veld"><span>Wachtwoord</span><input class="inp" type="password" autocomplete="off" value="voorbeeld" readonly></label>
      <button class="btn w" type="submit" style="margin-top:5px">Aanmelden ${ic('arrow-right')}</button></form><p class="mut sm" style="margin-top:14px">Nog geen login? Kevin stuurt je een uitnodiging.</p></div></main></div>`;
}

/* ============================================================
   BEHEER (Kevin)
   ============================================================ */
const ATABS = [['klanten', 'Klanten', 'users'], ['koppelingen', 'Koppelingen', 'link-2']];
const KT = [['overzicht', 'Overzicht'], ['trainingen', 'Trainingen'], ['inbody', 'InBody'], ['doelen', 'Doelen'], ['gegevens', 'Gegevens']];
function kopAdmin() {
  return `<header class="top"><button class="logo" data-a="atab" data-v="klanten" aria-label="Aurix, naar klanten">${img('logo', 'Aurix')}</button><span class="badge-b">Beheer</span><i class="vr"></i>
    <nav class="tabs" aria-label="Beheer">${ATABS.map(([k, l]) => `<button data-a="atab" data-v="${k}" ${S.adm.v === k ? 'aria-current="page"' : ''}>${l}</button>`).join('')}<button data-a="nieuwTraining">Training ingeven</button><button data-a="nieuwScan">Meting ingeven</button></nav>
    <button class="ava" style="margin-left:auto" data-a="menu" aria-label="Menu van Kevin">${img('kevin')}</button><button class="menuknop" data-a="menu">${ic('menu')}Menu</button></header>`;
}
const laatste = (c, w) => { const a = [...c[w]].sort((x, y) => x.date < y.date ? 1 : -1); return a[0] || null; };
const geleden = d => { const n = dagen(d, VANDAAG); return n === 0 ? 'vandaag' : n === 1 ? 'gisteren' : `${n} dagen geleden`; };
function aandacht(c) {
  const a = [], s = laatste(c, 'scans'), t = laatste(c, 'sessions'), b = open(c).filter(x => x.pct >= 85 && x.nu != null).sort((x, y) => y.pct - x.pct)[0];
  if (c.access === 'uitgenodigd') a.push(['', 'mail', 'Nog niet aangemeld']);
  if (!s) a.push(['wa', 'scan-heart', 'Nulmeting plannen']); else if (dagen(pd(s.date), VANDAAG) > 28) a.push(['wa', 'scan-heart', 'Meting plannen']);
  if (t && dagen(pd(t.date), VANDAAG) > 9) a.push(['wa', 'clock', `${dagen(pd(t.date), VANDAAG)} dagen niet getraind`]);
  if (!c.goals.length) a.push(['wa', 'target', 'Doelen instellen']);
  if (b) a.push(['ok', 'trophy', `Bijna: ${b.m.n.toLowerCase()} nog ${fRest(b.k, b.rest)}`]);
  return a;
}
const tags = a => a.map(t => `<span class="tag ${t[0]}">${ic(t[1])}${esc(t[2])}</span>`).join('');

function vKlanten() {
  const K = S.klanten, week = som(K.map(c => c.sessions.filter(s => dagen(pd(s.date), VANDAAG) < 7).length)), scan = K.filter(c => { const s = laatste(c, 'scans'); return !s || dagen(pd(s.date), VANDAAG) > 28; }).length, bijna = som(K.map(c => open(c).filter(s => s.pct >= 85 && s.nu != null).length));
  return `<section class="bh">${img('gym')}<div class="bin"><div><h1>Dag Kevin</h1><p>${datL(VANDAAG)}. ${K.length} klanten, ${week} trainingen in de laatste 7 dagen.</p></div><div class="acties"><button class="btn" data-a="nieuwTraining">${ic('dumbbell')}Training ingeven</button><button class="btn o" data-a="nieuwScan">${ic('scan-heart')}Meting ingeven</button><button class="btn o" data-a="nieuwKlant">${ic('user-plus')}Nieuwe klant</button></div></div></section>
  <div class="wrap"><section class="sec" style="margin-top:12px"><div class="grid g4">${[['Klanten', K.length, `${K.filter(c => c.device).length} met horloge of ring`], ['Trainingen', week, 'laatste 7 dagen'], ['Metingen te plannen', scan, 'laatste scan ouder dan 4 weken'], ['Doelen bijna gehaald', bijna, 'meer dan 85% van de weg']].map(([a, b, d]) => `<div class="card stat"><small>${a}</small><b>${b}</b><p>${d}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><h2>Klanten</h2><div class="r zoek">${ic('search')}<input class="inp" type="search" data-i="zoek" placeholder="Zoek op naam" aria-label="Zoek een klant" value="${esc(S.adm.q)}"></div></div><div class="kl" data-id="kl">${klantRijen()}</div></section></div>`;
}
function klantRijen() {
  const q = S.adm.q.trim().toLowerCase(), K = S.klanten.filter(c => !q || `${c.first} ${c.last}`.toLowerCase().includes(q)); if (!K.length) return `<div class="card">${leeg('search', 'Geen klant gevonden', 'Probeer een andere naam.')}</div>`;
  return K.map(c => { const p = totaal(c), o = open(c).filter(s => s.nu != null).sort((a, b) => b.pct - a.pct)[0], t = laatste(c, 'sessions'), s = laatste(c, 'scans');
    return `<button class="card kr-k" data-a="klant" data-v="${c.id}">${miniRing(p)}<span class="nm"><b>${esc(c.first)} ${esc(c.last)}</b><span>${esc(c.pkg)} · week ${weekNr(c)}</span></span>
      <span class="inf"><span><small>Dichtst bij een doel</small><b>${o ? `${o.m.n}, nog ${fRest(o.k, o.rest)}` : 'Nog geen doelen'}</b></span><span><small>Laatste training</small><b>${t ? geleden(pd(t.date)) : 'geen'}</b></span><span><small>Laatste scan</small><b>${s ? dat(pd(s.date)) : 'geen'}</b></span></span>
      <span class="let">${tags(aandacht(c))}</span>${ic('chevron-right', 'chv dim')}</button>`; }).join('');
}

function vKlant() {
  const c = klant(S.adm.id); if (!c) { S.adm.v = 'klanten'; return vKlanten(); } const t = S.adm.t;
  return `<div class="wrap" style="padding-top:18px"><button class="terug" data-a="atab" data-v="klanten">${ic('arrow-left')}Alle klanten</button>
    <div class="klantkop"><div class="wie-is"><span class="ava" style="width:58px;height:58px;font-size:20px">${esc(initialen(c))}</span><div><h1 style="font-size:clamp(25px,2.4cqw,33px)">${esc(c.first)} ${esc(c.last)}</h1><p class="mut">${esc(c.pkg)} · ${c.perWeek}× per week · gestart op ${datL(pd(c.start))}</p></div></div>
      <div class="knoppen"><button class="btn s" data-a="nieuwTraining" data-v="${c.id}">${ic('dumbbell')}Training</button><button class="btn s o" data-a="nieuwScan" data-v="${c.id}">${ic('scan-heart')}Meting</button><button class="btn s o" data-a="nieuwDoel" data-v="${c.id}">${ic('target')}Doel</button><button class="btn s o" data-a="alsKlant" data-v="${c.id}">${ic('eye')}Bekijk als ${esc(c.first)}</button></div></div>
    <nav class="subtabs" aria-label="Onderdelen van ${esc(c.first)}">${KT.map(([k, l]) => `<button data-a="kt" data-v="${k}" ${t === k ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>${KV[t](c)}</div>`;
}
const doelRij = s => `<div class="baan stil"><span class="th">${img(s.m.img)}</span><span class="nm"><b>${s.m.n}</b><small>${s.nu == null ? 'nog geen meting' : `nu ${fv(s.k, s.nu)}`}</small></span>${track(s)}<span class="rest">${s.klaar ? `<span class="tag ok">${ic('trophy')}Gehaald</span>` : s.rest == null ? '' : `<small>nog</small>${fRest(s.k, s.rest)}`}</span></div>`;
const KV = {
  overzicht(c) {
    const o = doelen(c), t = laatste(c, 'sessions'), z = laatste(c, 'scans'), a = aandacht(c), dv = MERK.find(m => m.id === c.device), rec = records(c);
    return `<div class="grid">${a.length ? `<div class="card" style="display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:14px 18px"><b style="margin-right:6px">Aandacht</b>${tags(a)}</div>` : ''}
      <div class="card banen"><div class="kaartkop"><h3>Doelen</h3><button class="lnk r" data-a="kt" data-v="doelen">Aanpassen ${ic('arrow-up-right')}</button></div>${o.filter(s => !s.klaar).map(s => doelRij(s)).join('') || leeg('target', 'Nog geen doelen', `<button class="btn s" style="margin-top:12px" data-a="nieuwDoel" data-v="${c.id}">Doel toevoegen</button>`)}</div>
      <div class="grid g3"><div class="card"><div class="kaartkop"><h3>Laatste training</h3></div>${t ? `<p class="mut" style="margin-bottom:8px">${datDg(pd(t.date))} · ${esc(t.type)}</p><ul class="oef" style="padding:0">${t.ex.map(e => `<li><b>${esc(e.n)}</b><span class="sets">${OEF[e.n] === 'kg' ? nf(top(e), 0, 1) + ' kg' : top(e) + (OEF[e.n] === 'sec' ? ' sec' : '×')}${(rec[t.id] || {})[e.n] ? ' ' + ic('trophy', 'g') : ''}</span></li>`).join('')}</ul>` : '<p class="mut">Nog geen training ingegeven.</p>'}</div>
        <div class="card"><div class="kaartkop"><h3>Laatste meting</h3></div>${z ? `<p class="mut" style="margin-bottom:8px">${datDg(pd(z.date))} · InBody 380</p><ul class="oef" style="padding:0">${['weight', 'pbf', 'smm', 'visc'].map(k => `<li><b>${M[k].n}</b><span class="sets">${fv(k, z[k])}</span></li>`).join('')}</ul>` : '<p class="mut">Nog geen nulmeting.</p>'}</div>
        <div class="card"><div class="kaartkop"><h3>Praktisch</h3></div><div class="dl" style="grid-template-columns:1fr">${[['Volgende training', c.next ? `${wanneer(pd(c.next.date))} om ${c.next.time}` : 'niet gepland'], ['Horloge of ring', dv ? `${dv.n}, slaap ${c.daily.length ? duur(nuW(c, 'sleep')) : ''} gemiddeld` : 'niet gekoppeld'], ['Notitie voor jezelf', c.memo || 'geen']].map(([x, y]) => `<div><small>${x}</small><b>${esc(y)}</b></div>`).join('')}</div></div></div></div>`;
  },
  trainingen(c) {
    const rec = records(c), a = [...c.sessions].sort((x, y) => x.date < y.date ? 1 : -1), toon = S.logAlles ? a : a.slice(0, 10);
    return `<div class="card log"><div class="kaartkop" style="padding:18px 20px 4px;margin:0"><h3>${a.length} training${a.length === 1 ? '' : 'en'}</h3><button class="btn s r" data-a="nieuwTraining" data-v="${c.id}">${ic('plus')}Training ingeven</button></div>${toon.map((s, i) => logRij(s, rec, i === 0, `<li style="display:flex;flex-wrap:wrap;gap:0 18px"><button class="minib" data-a="bewerkTraining" data-v="${s.id}">${ic('pencil')}Aanpassen</button><button class="minib" data-a="kopieTraining" data-v="${s.id}">${ic('copy')}Opnieuw gebruiken</button><button class="minib" style="color:var(--mu)" data-a="wisTraining" data-v="${s.id}">${ic('trash-2')}Verwijderen</button></li>`)).join('') || leeg('dumbbell', 'Nog geen trainingen', 'Geef de eerste training in.')}${a.length > 10 ? `<button class="minib" style="margin:4px 20px 14px" data-a="logAlles">${S.logAlles ? 'Toon minder' : `Toon alle ${a.length} trainingen`}</button>` : ''}</div>`;
  },
  inbody(c) {
    const a = c.scans[0], z = c.scans[c.scans.length - 1];
    return `<div class="grid"><div class="card"><div class="kaartkop"><h3>InBody-metingen</h3><button class="btn s r" data-a="nieuwScan" data-v="${c.id}">${ic('plus')}Meting ingeven</button></div>${z ? scanTabel(c) + `<div style="display:flex;gap:18px;flex-wrap:wrap"><button class="minib" data-a="bewerkScan">${ic('pencil')}Laatste meting aanpassen</button></div>` : leeg('scan-heart', 'Nog geen meting', 'Start met een nulmeting.')}</div>
      ${z ? `<div class="grid g2"><div class="card">${compo(c, a, z)}</div><div class="card klein"><h3>Vetpercentage</h3><div class="kr"><b>${fv('pbf', z.pbf)}</b><span>${a !== z ? fDelta('pbf', z.pbf - a.pbf) + ' sinds de start' : 'nulmeting'}</span></div>${chart({ k: 'pbf', titel: 'Vetpercentage', c: 'mint', p: reeks(c, 'pbf'), van: pd(c.start), doel: openDoel(c, 'pbf') ? openDoel(c, 'pbf').ziel : null, richting: -1, h: 170, klein: true })}</div></div>` : ''}</div>`;
  },
  doelen(c) {
    const o = doelen(c);
    return `<div class="grid"><div class="kaartkop" style="margin:0"><p class="mut">Wat je hier instelt, ziet ${esc(c.first)} meteen in de app.</p><button class="btn s r" data-a="nieuwDoel" data-v="${c.id}">${ic('plus')}Doel toevoegen</button></div>${o.length ? `<div class="grid g2">${o.map(s => `<div class="card"><div class="kaartkop"><div class="lab ${DOMC[s.m.dom][0][0]}">${ic(DOMC[s.m.dom][1])}${s.m.dom}</div><span class="r">${stag(s)}</span></div><h3 style="font-size:21px;margin-bottom:14px">${s.m.n} ${fv(s.k, s.ziel)}</h3>${track(s)}<div class="feit" style="margin-bottom:2px"><div><small>Nu</small><b>${fv(s.k, s.nu)}</b></div><div><small>Nog</small><b>${s.rest == null ? 'nog geen' : s.klaar ? 'gehaald' : fRest(s.k, s.rest)}</b></div><div><small>Tegen</small><b>${s.g.by ? dat(pd(s.g.by)) : 'open'}</b></div></div><div style="display:flex;flex-wrap:wrap;gap:0 18px"><button class="minib" data-a="bewerkDoel" data-v="${s.g.id}">${ic('pencil')}Aanpassen</button><button class="minib" style="color:var(--mu)" data-a="wisDoel" data-v="${s.g.id}">${ic('trash-2')}Verwijderen</button></div></div>`).join('')}</div>` : `<div class="card">${leeg('target', 'Nog geen doelen', 'Een vetpercentage, een gewicht, kilo’s op squat of bench, pull-ups, slaap.')}</div>`}</div>`;
  },
  gegevens(c) {
    const lft = c.birth ? Math.floor(dagen(pd(c.birth), VANDAAG) / 365.25) : null, dv = MERK.find(m => m.id === c.device);
    return `<div class="grid g2"><div class="card"><div class="kaartkop"><h3>Klant</h3><button class="minib" style="margin:0 0 0 auto" data-a="bewerkKlant" data-v="${c.id}">${ic('pencil')}Aanpassen</button></div><div class="dl">${[['Naam', `${c.first} ${c.last}`], ['Geboortedatum', c.birth ? `${datL(pd(c.birth))} ${pd(c.birth).getFullYear()} (${lft} jaar)` : 'niet ingevuld'], ['E-mail', c.email || 'niet ingevuld'], ['Telefoon', c.tel || 'niet ingevuld'], ['Lengte', c.height ? c.height + ' cm' : 'niet ingevuld'], ['Geslacht', c.sex === 'm' ? 'Man' : 'Vrouw'], ['Formule', c.pkg], ['Trainingen per week', c.perWeek], ['Eiwit per dag', c.protein ? c.protein + ' g' : 'niet ingevuld'], ['Gestart', datL(pd(c.start))]].map(([a, b]) => `<div><small>${a}</small><b>${esc(b)}</b></div>`).join('')}</div>${c.memo ? `<div class="uitleg" style="margin-bottom:0"><b>Notitie, enkel voor jou.</b> ${esc(c.memo)}</div>` : ''}</div>
      <div class="card"><div class="kaartkop"><h3>Toegang tot de app</h3><span class="tag ${c.access === 'actief' ? 'ok' : 'wa'} r">${ic(c.access === 'actief' ? 'circle-check' : 'mail')}${c.access === 'actief' ? 'Actief' : 'Uitgenodigd'}</span></div><div class="dl" style="grid-template-columns:1fr">${[['Login', c.email || 'niet ingevuld'], ['Toestemming voor gezondheidsgegevens', c.consent ? `Gegeven op ${datL(pd(c.consent))}` : 'Vraagt de app bij de eerste keer aanmelden'], ['Horloge of ring', dv ? dv.n : 'Niet gekoppeld']].map(([a, b]) => `<div><small>${a}</small><b>${esc(b)}</b></div>`).join('')}</div><div style="display:flex;flex-wrap:wrap;gap:9px;margin-top:18px"><button class="btn s o" data-a="uitnodig" data-v="${c.id}">${ic('send')}${c.access === 'actief' ? 'Nieuwe loginlink sturen' : 'Uitnodiging opnieuw sturen'}</button><button class="btn s o" data-a="alsKlant" data-v="${c.id}">${ic('eye')}Bekijk als ${esc(c.first)}</button></div></div></div>`;
  }
};

function vKoppel() {
  return `<div class="wrap"><section class="sec" style="margin-top:22px"><div class="sec-h"><div><h2>InBody 380</h2><p>Drie manieren om een meting in de app te krijgen.</p></div></div><div class="grid g3">
    ${[['pencil', 'Zelf ingeven', 'Zonder abonnement', 'ok', 'Je typt de cijfers van het resultatenblad over. Je ziet meteen het verschil met de vorige scan.'], ['file-spreadsheet', 'Excel van de InBody', 'Zonder abonnement', 'ok', 'Je zet de metingen van het toestel als Excel op een USB-stick en leest het bestand hier in.'], ['refresh-cw', 'Automatisch', 'Met abonnement bij InBody', 'wa', 'Na elke scan komt de meting vanzelf binnen via LookinBody Web, de cloud van InBody. Daarvoor heb je daar een abonnement nodig.']].map(([i, t, l, k, d]) => `<div class="card"><div class="kaartkop" style="margin-bottom:9px">${ic(i, 'g')}<h3>${t}</h3></div><span class="tag ${k}">${ic(k === 'ok' ? 'circle-check' : 'info')}${l}</span><p class="mut" style="margin-top:11px">${d}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><div><h2>Horloges en ringen</h2><p>De klant koppelt zelf en geeft toestemming. Jij ziet slaap, rusthartslag en HRV.</p></div></div><div class="card"><div class="sx"><table class="tbl mk"><thead><tr><th>Merk</th><th>Werkt met</th><th>Klanten</th><th>Goed om te weten</th></tr></thead><tbody>${MERK.map(m => { const k = S.klanten.filter(c => c.device === m.id).map(c => c.first); return `<tr><td><span class="mkn">${ic(m.ic)}<b>${m.n}</b></span></td><td>${m.via === 'web' ? 'website en app' : 'enkel een app uit de store'}</td><td>${k.length ? esc(k.join(', ')) : 'nog geen'}</td><td>${m.let}</td></tr>`; }).join('')}</tbody></table></div></div></section></div>`;
}

/* ============================================================
   VENSTERS
   ============================================================ */
let F = null;
const venster = (titel, sub, inh, voet, w) => `<div class="venster" role="dialog" aria-modal="true" aria-label="${esc(titel)}" ${w ? `style="--vw:${w}px"` : ''}><header><div><h2>${titel}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="icb" data-a="sluit" aria-label="Sluiten">${ic('x')}</button></header><div class="inh">${inh}</div>${voet ? `<footer>${voet}</footer>` : ''}</div>`;
const optKlant = id => S.klanten.map(c => `<option value="${c.id}" ${c.id === id ? 'selected' : ''}>${esc(c.first)} ${esc(c.last)}</option>`).join('');
const veld = (l, i, k = '') => `<label class="veld ${k}"><span>${l}</span>${i}</label>`;

/* ---------- training ingeven ---------- */
function startTraining(cid, bron, kopie) {
  const c = klant(cid) || S.klanten[0], n = laatste(c, 'sessions');
  F = { soort: 'training', cid: c.id, id: bron && !kopie ? bron.id : null, date: bron && !kopie ? bron.date : iso(VANDAAG), time: bron ? bron.time : (c.next ? c.next.time : '18:00'), dur: bron ? bron.dur : 60, type: bron ? bron.type : (c.next ? c.next.type : n ? n.type : 'Full body'), note: bron && !kopie ? bron.note : '', ex: [] };
  if (bron) F.ex = bron.ex.map(e => ({ n: e.n, sets: e.sets.map(x => [...x]) })); else sjabloon();
}
function sjabloon() {
  const c = klant(F.cid), v = [...c.sessions].sort((a, b) => a.date < b.date ? 1 : -1).find(s => s.type === F.type);
  F.ex = v ? v.ex.map(e => ({ n: e.n, sets: e.sets.map(x => [...x]) })) : (SCHEMA[F.type] || []).map(n => { const o = vorige(c, n); return { n, sets: o ? o.e.sets.map(x => [...x]) : OEF[n] === 'kg' ? [[20, 8], [20, 8], [20, 8]] : OEF[n] === 'reps' ? [[0, 3], [0, 3]] : [[0, 30], [0, 30]] }; });
}
function sTraining() {
  const c = klant(F.cid);
  return venster(F.id ? 'Training aanpassen' : 'Training ingeven', `${esc(c.first)} ziet dit meteen in de app`, `<div class="fg f4">${veld('Klant', `<select class="inp" data-i="cid">${optKlant(F.cid)}</select>`)}${veld('Datum', `<input class="inp" type="date" data-i="date" value="${F.date}" max="${iso(VANDAAG)}">`)}${veld('Uur', `<input class="inp" type="time" data-i="time" value="${F.time}">`)}${veld('Duur', `<select class="inp" data-i="dur">${[30, 45, 60, 75, 90].map(x => `<option value="${x}" ${x === +F.dur ? 'selected' : ''}>${x} min</option>`).join('')}</select>`)}</div>
    <div class="keuze" style="margin:16px 0 14px" role="group" aria-label="Soort training">${[...new Set([...Object.keys(SCHEMA), F.type])].map(t => `<button class="chip" data-a="ttype" data-v="${esc(t)}" aria-pressed="${t === F.type}">${esc(t)}</button>`).join('')}</div>
    <div data-id="oefs">${F.ex.map((e, i) => oefKaart(e, i)).join('')}</div>
    <div class="veld"><span>Oefening toevoegen</span><select class="inp" data-i="oefplus"><option value="">Kies een oefening</option>${Object.keys(OEF).filter(n => !F.ex.some(e => e.n === n)).map(n => `<option>${n}</option>`).join('')}</select></div>
    ${veld(`Bericht aan ${esc(c.first)}`, `<textarea class="inp" data-i="note" placeholder="Wat ging goed? Waar werken we volgende keer aan?">${esc(F.note)}</textarea>`, 'vol').replace('class="veld vol"', 'class="veld vol" style="margin-top:16px"')}`,
    `<button class="btn o" data-a="sluit">Annuleren</button><button class="btn" data-a="bewaarTraining">${ic('check')}Bewaren</button>`, 780);
}
const eenh = n => OEF[n] === 'sec' ? 'seconden' : 'keer';
function stepper(i, j, k, v, l, st) { return `<div class="step"><button type="button" data-a="stap" data-i2="${i},${j},${k},${-st}" aria-label="${l} lager">−</button><label><input inputmode="decimal" data-i="set" data-p="${i},${j},${k}" value="${nf(v, 0, 1)}" aria-label="${l}, set ${j + 1}"><small>${l}</small></label><button type="button" data-a="stap" data-i2="${i},${j},${k},${st}" aria-label="${l} hoger">+</button></div>`; }
function oefKaart(e, i) {
  const c = klant(F.cid), o = vorige(c, e.n, F.id), kg = OEF[e.n] === 'kg';
  return `<section class="oefk" data-oef="${i}"><header><b>${esc(e.n)}</b><span class="r"><span class="rec">${recTag(e)}</span><button class="weg" data-a="oefWeg" data-v="${i}" aria-label="${esc(e.n)} verwijderen">${ic('trash-2')}</button></span></header><p class="hint">${o ? `Vorige keer, ${dat(pd(o.s.date))}: <b>${setTxt(e.n, o.e.sets)}</b>` : 'Eerste keer voor deze klant'}</p>
    ${e.sets.map((x, j) => `<div class="setr" ${kg ? '' : 'style="grid-template-columns:22px 1fr 36px"'}><span>${j + 1}</span>${kg ? stepper(i, j, 0, x[0], 'kg', 2.5) : ''}${stepper(i, j, 1, x[1], eenh(e.n), OEF[e.n] === 'sec' ? 5 : 1)}<button class="weg" data-a="setWeg" data-v="${i},${j}" aria-label="Set ${j + 1} verwijderen">${ic('x')}</button></div>`).join('')}<button class="minib" data-a="setPlus" data-v="${i}">${ic('plus')}Set toevoegen</button></section>`;
}
function recTag(e) { const b = beste(klant(F.cid), e.n, F.id), t = top(e); return b != null && t > b ? `<span class="tag wa">${ic('trophy')}Record: +${nf(t - b, 0, 1)}${OEF[e.n] === 'kg' ? ' kg' : OEF[e.n] === 'sec' ? ' sec' : ''}</span>` : ''; }

/* ---------- meting ingeven ---------- */
function startScan(cid, bron) { const c = klant(cid) || S.klanten[0]; F = { soort: 'scan', cid: c.id, id: bron ? bron.date : null, date: bron ? bron.date : iso(VANDAAG), bron: 'zelf', v: bron ? { ...bron } : {}, extra: !!bron, vb: false }; }
function sScan() {
  const c = klant(F.cid), v = [...c.scans].reverse().find(s => s.date !== F.id), inp = ([k, l, u, st]) => `<div class="veld"><label for="${U}v_${k}">${l}</label><div class="eenheid"><input class="inp" data-id="v_${k}" id="${U}v_${k}" inputmode="decimal" data-i="scan" data-k="${k}" value="${F.v[k] == null || F.v[k] === '' ? '' : nf(F.v[k], 0, 3)}" placeholder="${v && v[k] != null && v[k] !== '' ? nf(v[k], 0, 3) : ''}"><i>${u}</i></div><span class="hint" data-h="${k}">${hint(k, v)}</span></div>`;
  const form = `${F.vb ? `<div class="uitleg"><b>Voorbeeldscan ingevuld.</b> Zo zou een meting van de InBody binnenkomen. Kijk na en bewaar.</div>` : ''}<h3 class="kop3">Hoofdwaarden</h3><div class="fg f3">${VELDEN.map(inp).join('')}</div>
    ${F.extra ? `<h3 class="kop3">Spiermassa per lichaamsdeel</h3><div class="fg f3">${SEG.map(([k, l]) => inp([k, l, 'kg'])).join('')}</div><h3 class="kop3">Extra waarden</h3><div class="fg f4">${EXTRA.map(inp).join('')}</div>` : `<button class="minib" style="margin-top:14px" data-a="scanExtra">${ic('plus')}Lichaamsdelen en extra waarden</button>`}<p class="fout" data-id="fout" role="alert"></p>`;
  const excel = `<div class="uitleg"><b>Metingen van het toestel inlezen</b><ol><li>Kies op de InBody voor <b>Export Data as a MS Excel File</b> en bewaar op een USB-stick.</li><li>Kies het bestand hier.</li><li>Aurix zoekt bij elke meting de juiste klant op via het telefoonnummer.</li></ol>${F.xls ? '' : `<button class="btn s" data-a="xls">${ic('file-spreadsheet')}Toon met een voorbeeldbestand</button>`}</div>${F.xls ? `<h3 class="kop3">3 nieuwe metingen gevonden</h3><div class="sx"><table class="tbl"><thead><tr><th>Klant</th><th>Telefoon</th><th>Gewicht</th><th>Vet</th><th>Spier</th></tr></thead><tbody>${F.xls.map(x => `<tr><td>${ic('circle-check', 'm')} ${esc(klant(x.cid).first)} ${esc(klant(x.cid).last)}</td><td>${esc(klant(x.cid).tel)}</td><td>${nf(x.v.weight, 1)} kg</td><td>${nf(x.v.pbf, 1)}%</td><td>${nf(x.v.smm, 1)} kg</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  const auto = `<div class="uitleg"><b>Automatisch na elke scan</b><ol><li>Je neemt een abonnement op LookinBody Web, de cloud van InBody.</li><li>Je vraagt bij InBody een API-sleutel aan. Zij bevestigen de prijs.</li><li>De InBody 380 staat op wifi. Na elke scan komt de meting vanzelf bij de juiste klant.</li></ol><button class="btn s" data-a="autoscan">${ic('refresh-cw')}Toon hoe een scan binnenkomt</button></div>`;
  return venster(F.id ? 'Meting aanpassen' : 'Meting ingeven', 'InBody 380', `<div class="fg">${veld('Klant', `<select class="inp" data-i="cid" ${F.id ? 'disabled' : ''}>${optKlant(F.cid)}</select>`)}${veld('Datum van de scan', `<input class="inp" type="date" data-i="date" value="${F.date}" max="${iso(VANDAAG)}">`)}</div>
    ${F.id ? '' : `<div class="bron" style="margin-top:16px" role="group" aria-label="Hoe komt de meting binnen">${[['zelf', 'pencil', 'Zelf ingeven', 'Overtypen van het resultatenblad'], ['excel', 'file-spreadsheet', 'Excel inlezen', 'Bestand van de InBody'], ['auto', 'refresh-cw', 'Automatisch', 'Via LookinBody Web']].map(([k, i, t, d]) => `<button type="button" data-a="bron" data-v="${k}" aria-pressed="${F.bron === k}"><b>${ic(i)}${t}</b><span>${d}</span></button>`).join('')}</div>`}
    ${F.bron === 'zelf' ? form : F.bron === 'excel' ? excel : auto}`, `<button class="btn o" data-a="sluit">Annuleren</button>${F.bron === 'zelf' ? `<button class="btn" data-a="bewaarScan">${ic('check')}Bewaren</button>` : F.bron === 'excel' && F.xls ? `<button class="btn" data-a="bewaarXls">${ic('check')}3 metingen bewaren</button>` : ''}`, 800);
}
function hint(k, v) {
  const x = F.v[k]; if (k === 'pbf' && +F.v.weight && +F.v.fat && (x == null || x === '')) return `Berekend: <b>${nf(+F.v.fat / +F.v.weight * 100, 1)}%</b>`;
  if (!v || v[k] == null || v[k] === '') return '&nbsp;'; const d = x == null || x === '' ? null : Math.round((+x - v[k]) * 1000) / 1000;
  return d == null ? `Vorige: ${nf(v[k], 0, 3)}` : d === 0 ? 'Gelijk aan vorige' : `<b>${d > 0 ? '+' : '−'}${nf(Math.abs(d), 0, 3)}</b> tegenover vorige`;
}
/* een aannemelijke volgende scan, enkel om te tonen hoe het werkt */
function volgendeScan(c) {
  const z = c.scans[c.scans.length - 1], a = c.scans[c.scans.length - 2] || z; if (!z) return maakScan(c, iso(VANDAAG), c.sex === 'm' ? 64 : 45, c.sex === 'm' ? 18 : 20, { visc: 8, score: 72, ecw: .381, pha: 5.6 });
  const ffm = (z.weight - z.fat) + ((z.weight - z.fat) - (a.weight - a.fat)) * .3 + .1, fat = z.fat + (z.fat - a.fat) * .35;
  return maakScan(c, iso(VANDAAG), ffm, fat, { visc: z.visc, score: z.score + 1, ecw: z.ecw, pha: z.pha + .1 });
}

/* ---------- doel ---------- */
function startDoel(cid, g) { const c = klant(cid) || S.klanten[0], heeft = c.goals.map(x => x.type), t = g ? g.type : DOELTYPES.find(k => !heeft.includes(k) && nuW(c, k) != null) || 'pbf'; F = { soort: 'doel', cid: c.id, id: g ? g.id : null, type: t, start: g ? g.start : nuW(c, t) ?? '', target: g ? g.target : '', by: g ? g.by : iso(eersteVan(plus(VANDAAG, 80))) }; if (F.type === 'sleep') { if (F.start !== '') F.start = Math.round(F.start); } else if (F.start !== '') F.start = r1(F.start); }
function sDoel() {
  const c = klant(F.cid), m = M[F.type], u = m.dur ? 'min' : m.u.trim() || (F.type === 'pullup' ? '×' : 'niveau');
  return venster(F.id ? 'Doel aanpassen' : 'Doel toevoegen', `Voor ${esc(c.first)} ${esc(c.last)}`, `<div class="veld"><span>Wat wil je volgen?</span><div class="keuze">${DOELTYPES.map(k => `<button type="button" class="chip" data-a="dtype" data-v="${k}" aria-pressed="${k === F.type}">${M[k].n}</button>`).join('')}</div></div>
    <div class="fg f3" style="margin-top:18px">${veld('Start', `<div class="eenheid"><input class="inp" inputmode="decimal" data-i="doel" data-k="start" value="${F.start === '' ? '' : nf(F.start, 0, 1)}"><i>${u}</i></div>`)}${veld('Doel', `<div class="eenheid"><input class="inp" inputmode="decimal" data-i="doel" data-k="target" value="${F.target === '' ? '' : nf(F.target, 0, 1)}" data-id="dt"><i>${u}</i></div>`)}${veld('Tegen', `<input class="inp" type="date" data-i="doel" data-k="by" value="${F.by}">`)}</div><div data-id="dprev">${doelPrev()}</div><p class="fout" data-id="fout" role="alert"></p>`, `<button class="btn o" data-a="sluit">Annuleren</button><button class="btn" data-a="bewaarDoel">${ic('check')}Bewaren</button>`, 720);
}
function doelPrev() {
  const c = klant(F.cid), nu = nuW(c, F.type); if (F.start === '' || F.target === '' || +F.start === +F.target) return `<div class="uitleg">${nu != null ? `${M[F.type].n} is nu <b>${fv(F.type, nu)}</b>. Vul het doel in, dan zie je hoe ${esc(c.first)} het te zien krijgt.` : `Nog geen meting voor ${M[F.type].n.toLowerCase()}. Vul zelf een startwaarde in.`}</div>`;
  const s = stand(c, { type: F.type, start: +F.start, target: +F.target, by: F.by }), w = Math.max(.5, dagen(VANDAAG, pd(F.by || iso(VANDAAG))) / 7), pw = s.rest != null ? s.rest / w : 0, snel = F.type === 'weight' && +F.target < +F.start && nu && pw / nu > .01;
  return `<div class="uitleg"><b>Zo ziet ${esc(c.first)} het:</b> ${s.nu == null ? 'nog geen meting' : s.klaar ? 'doel gehaald' : 'nog ' + fRest(F.type, s.rest)}<div style="margin:14px 0 8px">${track(s)}</div>${s.rest && !s.klaar && F.by ? `<span class="mut">Nodig: ${M[F.type].dur ? duur(pw, true) : nf(pw, 0, 2) + (F.type === 'pbf' ? '%-punt' : F.type === 'pullup' ? '' : M[F.type].u)} per week. ${tempo(s)}${s.eta && s.eta > +pd(F.by) + 9 * DAY ? ', dus later dan gepland' : ''}.</span>` : ''}${snel ? `<p class="fout" style="margin-top:8px">Dat is meer dan 1% van het lichaamsgewicht per week. Neem liever een latere datum.</p>` : ''}</div>`;
}

/* ---------- klant ---------- */
function startKlant(c) { F = { soort: 'klant', id: c ? c.id : null, v: c ? { ...c } : { first: '', last: '', email: '', tel: '', birth: '', height: '', sex: 'm', pkg: 'Ritme', start: iso(VANDAAG), perWeek: 1, protein: '', memo: '' }, mail: !c }; }
function sKlant() {
  const v = F.v, t = (k, l, ty = 'text', x = '') => veld(l, `<input class="inp" type="${ty}" data-i="klant" data-k="${k}" value="${esc(v[k])}" ${x}>`);
  return venster(F.id ? 'Gegevens aanpassen' : 'Nieuwe klant', '', `<div class="fg">${t('first', 'Voornaam')}${t('last', 'Naam')}${t('email', 'E-mailadres', 'email')}${t('tel', 'Telefoon', 'tel', 'placeholder="Zelfde nummer als op de InBody"')}</div><div class="fg f3" style="margin-top:14px">${t('birth', 'Geboortedatum', 'date')}${t('height', 'Lengte (cm)', 'text', 'inputmode="numeric"')}${veld('Geslacht', `<select class="inp" data-i="klant" data-k="sex"><option value="m" ${v.sex === 'm' ? 'selected' : ''}>Man</option><option value="v" ${v.sex === 'v' ? 'selected' : ''}>Vrouw</option></select>`)}${veld('Formule', `<select class="inp" data-i="klant" data-k="pkg">${['Ritme', 'Ritme+', 'Losse sessies'].map(x => `<option ${x === v.pkg ? 'selected' : ''}>${x}</option>`).join('')}</select>`)}${veld('Trainingen per week', `<select class="inp" data-i="klant" data-k="perWeek">${[1, 2, 3, 4].map(x => `<option ${x === +v.perWeek ? 'selected' : ''}>${x}</option>`).join('')}</select>`)}${t('protein', 'Eiwit per dag (g)', 'text', 'inputmode="numeric"')}</div>
    <div class="fg" style="margin-top:14px">${veld('Notitie, enkel voor jou', `<textarea class="inp" data-i="klant" data-k="memo" placeholder="Blessures, voorkeuren">${esc(v.memo)}</textarea>`, 'vol')}</div>${F.id ? '' : `<label class="vink" style="margin-top:16px"><input type="checkbox" data-i="mail" ${F.mail ? 'checked' : ''}><span>Stuur een uitnodiging per e-mail. De klant kiest zelf een wachtwoord en geeft toestemming voor zijn gezondheidsgegevens.</span></label>`}<p class="fout" data-id="fout" role="alert"></p>`, `<button class="btn o" data-a="sluit">Annuleren</button><button class="btn" data-a="bewaarKlant">${ic('check')}${F.id ? 'Bewaren' : 'Klant toevoegen'}</button>`, 760);
}

/* ---------- vensters voor de klant ---------- */
function sDoelDetail() {
  const c = ik(), s = stand(c, c.goals.find(g => g.id === F.gid)), r = reeks(c, s.k), [kl, i] = DOMC[s.m.dom];
  return venster(s.m.n, `<span class="${kl[0]}">${s.m.dom}</span>`, `<div class="gk" style="margin-top:0"><span class="nu">${s.rest == null ? 'Nog te meten' : 'Nog ' + fRest(s.k, s.rest)}</span><span class="r" style="display:flex;gap:12px;align-items:center">${stag(s)}${r.length ? tabKnop() : ''}</span></div><div style="margin:18px 0 20px">${track(s)}</div>${r.length ? chart({ k: s.k, titel: s.m.n, c: s.m.c, p: r, van: pd(c.start), doel: s.ziel, richting: s.r, eta: s.eta, nuv: s.nu, h: 280, stap: s.m.dur ? 30 : 0, sub: s.m.dur ? 'gemiddelde van 7 dagen' : '' }) : ''}
    <div class="feit"><div><small>Start, ${dat(pd(c.start))}</small><b>${fv(s.k, s.start)}</b></div><div><small>Nu</small><b>${fv(s.k, s.nu)}</b></div><div><small>Doel${s.g.by ? ` tegen ${dat(pd(s.g.by))}` : ''}</small><b>${fv(s.k, s.ziel)}</b></div></div><p class="mut">${tempo(s)}. Dat is een schatting op basis van je laatste weken.</p>`, '', 780);
}
function sKoppel() {
  const m = MERK.find(x => x.id === F.id);
  return venster(`${m.n} koppelen`, m.soort, `${m.via === 'app' ? `<div class="uitleg" style="margin-top:0"><b>Dit loopt via de app op je telefoon.</b> ${m.id === 'apple' ? 'Apple geeft deze gegevens enkel aan een app op je iPhone, niet aan een website.' : 'Samsung geeft deze gegevens enkel aan een app op je telefoon, niet aan een website.'}</div>` : `<p class="mut" style="margin-bottom:16px">Je meldt je één keer aan bij ${m.n}. Daarna komen je cijfers vanzelf binnen.</p>`}
    <div style="display:grid;gap:13px">${[['Slaap', 1], ['Rusthartslag', 1], ['HRV (hartslagvariatie)', 1], ['Stappen', 0]].map(([l, a]) => `<label class="vink"><input type="checkbox" ${a ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div><hr style="border:0;border-top:1px solid var(--line);margin:18px 0"><label class="vink"><input type="checkbox" data-i="akkoord" ${F.ok ? 'checked' : ''}><span>Ik geef Aurix toestemming om deze gezondheidsgegevens te bewaren en met Kevin te delen. Ik kan dit altijd stopzetten.</span></label><p class="fout" data-id="fout" role="alert"></p>`, `<button class="btn o" data-a="sluit">Annuleren</button><button class="btn" data-a="koppelOk">${ic('link-2')}Koppelen</button>`, 560);
}
const SHEET = { training: sTraining, scan: sScan, doel: sDoel, klant: sKlant, detail: sDoelDetail, koppel: sKoppel };

/* ============================================================
   TEKENEN EN KNOPPEN
   ============================================================ */
const app = wortel; let vorigeFocus = null;
const rustig = matchMedia('(prefers-reduced-motion:reduce)').matches;

function render(houd) {
  const sc = $('[data-id=sc]'), y = houd && sc ? sc.scrollTop : 0; GR.clear(); $$('.mnu,.dicht', app).forEach(x => x.remove());
  let h;
  if (!S.rol) h = vLogin();
  else if (S.rol === 'klant') { const c = ik(); h = `<div class="scroll" data-id="sc">${S.voorbeeld ? `<div class="voorb">${ic('eye')}<span>Zo ziet ${esc(c.first)} de app</span><button data-a="terugBeheer">Terug naar beheer</button></div>` : ''}${kopKlant(c)}<main data-id="main" class="${houd ? '' : 'in-anim'}">${VIEW[S.tab](c)}</main></div>${onderbalk(TABS, S.tab, 'tab')}`; }
  else h = `<div class="scroll" data-id="sc">${kopAdmin()}<main data-id="main" class="${houd ? '' : 'in-anim'}">${S.adm.v === 'klanten' ? vKlanten() : S.adm.v === 'koppelingen' ? vKoppel() : vKlant()}</main></div>${onderbalk([...ATABS.slice(0, 1), ['t', 'Training', 'dumbbell'], ['m', 'Meting', 'scan-heart'], ...ATABS.slice(1)], S.adm.v === 'klant' ? 'klanten' : S.adm.v, 'atab')}`;
  $('.scherm').innerHTML = h; const n = $('[data-id=sc]'); n.scrollTop = y; n.addEventListener('scroll', () => n.classList.toggle('scrolled', n.scrollTop > 24), { passive: true }); n.classList.toggle('scrolled', y > 24);
  leven($('.scherm'), houd); opt.naTekenen && opt.naTekenen();
}
/* ringen, tellers en trajecten laten vertrekken vanaf nul */
function leven(r, direct) {
  tekenAlles(); const fg = $$('.fg[data-o]', r).filter(e => e.tagName === 'circle');
  if (direct || rustig) { fg.forEach(e => e.style.strokeDashoffset = e.dataset.o); return; }
  const tr = $$('.track', r); tr.forEach(t => t.classList.add('pre'));
  requestAnimationFrame(() => requestAnimationFrame(() => { fg.forEach(e => e.style.strokeDashoffset = e.dataset.o); tr.forEach(t => t.classList.remove('pre')); }));
  $$('[data-tel]', r).forEach(e => { const z = +e.dataset.tel; if (!z) return; const t0 = performance.now(); const f = t => { const x = clamp((t - t0) / 1100, 0, 1); e.textContent = Math.round(z * (1 - (1 - x) ** 3)); if (x < 1 && e.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); });
}

/* ---------- venster openen, sluiten, melding ---------- */
function sheet(houd) {
  const s = $('.sheet'), inh = $('.inh', s), y = houd && inh ? inh.scrollTop : 0; if (!houd) vorigeFocus = document.activeElement;
  s.innerHTML = SHEET[F.soort](); s.hidden = false; const n = $('.inh', s); n.scrollTop = y; $$('.chart', s).forEach(teken); if (houd) { $('.venster', s).style.animation = 'none'; s.style.animation = 'none'; } else { s.style.animation = ''; $('.icb', s).focus({ preventScroll: true }); $('.scherm').inert = true; }
}
function sluit() { const s = $('.sheet'); s.hidden = true; s.innerHTML = ''; $('.scherm').inert = false; F = null; if (vorigeFocus && vorigeFocus.isConnected) vorigeFocus.focus({ preventScroll: true }); }
let tm; function meld(t, knop, boven) { const e = $('.toast'); e.classList.toggle('boven', !!boven); e.innerHTML = `${ic('circle-check')}<span>${t}</span>${knop ? `<button data-a="${knop[1]}" data-v="${knop[2] || ''}">${knop[0]}</button>` : ''}`; e.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => e.classList.remove('on'), 6000); }
const fout = t => { const e = $('[data-id=fout]'); if (e) { e.textContent = t; e.scrollIntoView({ block: 'nearest' }); } };
const getal = s => { const v = parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); return isFinite(v) ? v : ''; };
const naarBoven = () => { const s = $('[data-id=sc]'); if (s) s.scrollTop = 0; };
/* welke doelen zijn door deze invoer gehaald? */
const gehaaldNu = (c, voor) => klaar(c).filter(s => !voor.includes(s.g.id)).map(s => `${s.m.n} ${fv(s.k, s.ziel)}`);
let ongedaan = null;
/* het andere toestel krijgt elke wijziging meteen te zien */
const deel = (c, tekst) => { if (opt.deel) opt.deel(c, tekst); };

const A = {
  wie(b) { S.wie = b.dataset.v; const f = $('.login form'), k = S.wie === 'kevin'; $$('[data-a=wie]', f).forEach(x => x.setAttribute('aria-pressed', String(x === b))); $('input[type=email]', f).value = k ? 'kevin@voorbeeld.be' : klant('jonas').email; },
  /* klant */
  tab(b) { S.tab = b.dataset.v; S.logAlles = false; render(); naarBoven(); },
  naarKoppel() { S.tab = 'herstel'; render(); const e = $('[data-id=koppel]'); if (e) $('[data-id=sc]').scrollTop = e.offsetTop - 60; },
  range(b) { S.range = b.dataset.v === 'all' ? 'all' : +b.dataset.v; render(true); },
  metric(b) { const x = b.parentElement.scrollLeft; S.metric = b.dataset.v; render(true); const k = $('.keuze.schuif'); if (k) k.scrollLeft = x; },
  lijf(b) { S.lijf = b.dataset.v; render(true); },
  logAlles() { S.logAlles = !S.logAlles; render(true); },
  tabel(b) { const e = $('.chart', b.closest('.card,.inh')), s = GR.get(e.dataset.g); s.tabel = !s.tabel; b.innerHTML = ic(s.tabel ? 'chart-line' : 'table-2'); b.setAttribute('aria-label', s.tabel ? 'Toon als grafiek' : 'Toon als tabel'); teken(e); },
  doel(b) { F = { soort: 'detail', gid: b.dataset.v }; sheet(); },
  koppel(b) { F = { soort: 'koppel', id: b.dataset.v, ok: false }; sheet(); },
  koppelOk() { if (!F.ok) return fout('Vink je toestemming aan om te koppelen.'); const c = ik(), m = MERK.find(x => x.id === F.id); c.device = m.id; if (!c.daily.length) { const p = maakKlant({ id: 'x', first: '', last: '', dagen: [2], weken: 4, tijd: '18:00', ffm: [60, 60], fat: [15, 15], visc: [5, 5], score: [70, 70], ecw: [.38, .38], pha: [5, 5], lifts: {}, doelen: [], device: m.id, slaap: [425, 440], rust: [61, 59], hrv: [48, 52] }, 7); c.daily = p.daily; } bust(c); sluit(); render(true); meld(`${m.n} is gekoppeld`); deel(c); },
  ontkoppel() { const c = ik(), m = MERK.find(x => x.id === c.device); c.device = null; render(true); meld(`${m.n} is losgekoppeld`); deel(c); },
  menu(b) {
    const oud = $('.mnu', app); if (oud) { $$('.mnu,.dicht', app).forEach(x => x.remove()); return; }
    const L = S.rol === 'klant' ? [...TABS.map(([k, l, i]) => ['tab', k, l, i, S.tab === k]), 0, ['naarKoppel', '', 'Horloge of ring', 'watch'], ['uit', '', 'Afmelden', 'log-out']] : [['atab', 'klanten', 'Klanten', 'users', S.adm.v !== 'koppelingen'], ['nieuwTraining', '', 'Training ingeven', 'dumbbell'], ['nieuwScan', '', 'Meting ingeven', 'scan-heart'], ['nieuwKlant', '', 'Nieuwe klant', 'user-plus'], ['atab', 'koppelingen', 'Koppelingen', 'link-2', S.adm.v === 'koppelingen'], 0, ['uit', '', 'Afmelden', 'log-out']];
    app.insertAdjacentHTML('beforeend', `<div class="dicht" data-a="menu"></div><div class="mnu" role="menu">${L.map(x => x ? `<button role="menuitem" data-a="${x[0]}" data-v="${x[1]}" ${x[4] ? 'aria-current="page"' : ''}>${ic(x[3])}${x[2]}</button>` : '<hr>').join('')}</div>`); $('.mnu button', app).focus();
  },
  uit() { S.rol = null; S.voorbeeld = false; render(); },
  sluit() { sluit(); },
  /* beheer */
  atab(b) { const v = b.dataset.v; if (v === 't') return A.nieuwTraining(b); if (v === 'm') return A.nieuwScan(b); S.adm.v = v; S.logAlles = false; render(); naarBoven(); },
  klant(b) { S.adm.v = 'klant'; S.adm.id = b.dataset.v; S.adm.t = 'overzicht'; S.logAlles = false; render(); naarBoven(); },
  kt(b) { S.adm.t = b.dataset.v; S.logAlles = false; render(true); },
  alsKlant(b) { S.me = b.dataset.v; S.rol = 'klant'; S.voorbeeld = true; S.tab = 'overzicht'; $('.toast').classList.remove('on'); render(); naarBoven(); },
  terugBeheer() { S.rol = 'kevin'; S.voorbeeld = false; S.adm.v = 'klant'; S.adm.id = S.me; render(); naarBoven(); },
  uitnodig(b) { meld(`In de echte app krijgt ${esc(klant(b.dataset.v).first)} nu een e-mail`); },
  /* training */
  nieuwTraining(b) { $$('.mnu,.dicht', app).forEach(x => x.remove()); startTraining(klant(b.dataset.v) ? b.dataset.v : S.adm.v === 'klant' ? S.adm.id : null); sheet(); },
  bewerkTraining(b) { startTraining(S.adm.id, klant(S.adm.id).sessions.find(s => s.id === b.dataset.v)); sheet(); },
  kopieTraining(b) { startTraining(S.adm.id, klant(S.adm.id).sessions.find(s => s.id === b.dataset.v), true); sheet(); },
  wisTraining(b) { const c = klant(S.adm.id), oud = c.sessions; c.sessions = oud.filter(s => s.id !== b.dataset.v); bust(c); render(true); ongedaan = () => { c.sessions = oud; bust(c); }; meld('Training verwijderd', ['Ongedaan maken', 'terug']); deel(c); },
  terug() { if (ongedaan) { ongedaan(); ongedaan = null; render(true); $('.toast').classList.remove('on'); deel(); } },
  ttype(b) { F.type = b.dataset.v; sjabloon(); sheet(true); },
  stap(b) { const [i, j, k, d] = b.dataset.i2.split(',').map(Number), x = F.ex[i].sets[j]; x[k] = Math.max(0, r1(x[k] + d)); $(`[data-p="${i},${j},${k}"]`).value = nf(x[k], 0, 1); rec(i); },
  setPlus(b) { const e = F.ex[+b.dataset.v]; e.sets.push([...(e.sets[e.sets.length - 1] || [20, 8])]); herOef(+b.dataset.v); },
  setWeg(b) { const [i, j] = b.dataset.v.split(',').map(Number); F.ex[i].sets.splice(j, 1); if (!F.ex[i].sets.length) { F.ex.splice(i, 1); sheet(true); } else herOef(i); },
  oefWeg(b) { F.ex.splice(+b.dataset.v, 1); sheet(true); },
  bewaarTraining() {
    const c = klant(F.cid), voor = klaar(c).map(s => s.g.id), ex = F.ex.map(e => ({ n: e.n, sets: e.sets.filter(x => x[1] > 0) })).filter(e => e.sets.length); if (!ex.length) return meld('Voeg minstens één oefening toe');
    const s = { id: F.id || 'n' + Date.now(), date: F.date, time: F.time, dur: +F.dur, type: F.type, ex, note: F.note.trim() }; c.sessions = [...c.sessions.filter(x => x.id !== s.id), s]; bust(c);
    const pr = Object.keys(records(c)[s.id] || {}).length, g = gehaaldNu(c, voor); sluit(); S.adm = { ...S.adm, v: 'klant', id: c.id, t: S.adm.v === 'klant' ? S.adm.t : 'overzicht' }; render(true); meld(g.length ? `Doel gehaald: ${esc(g.join(' en '))}` : `Training bewaard${pr ? `, ${pr} nieuw${pr > 1 ? 'e' : ''} record${pr > 1 ? 's' : ''}` : ''}`, [`Bekijk als ${esc(c.first)}`, 'alsKlant', c.id]);
    deel(c, g.length ? `Doel gehaald: ${esc(g.join(' en '))}` : 'Kevin heeft je training ingegeven');
  },
  /* meting */
  nieuwScan(b) { $$('.mnu,.dicht', app).forEach(x => x.remove()); startScan(klant(b.dataset.v) ? b.dataset.v : S.adm.v === 'klant' ? S.adm.id : null); sheet(); },
  bewerkScan() { const c = klant(S.adm.id); startScan(c.id, c.scans[c.scans.length - 1]); sheet(); },
  scanExtra() { F.extra = true; sheet(true); },
  bron(b) { F.bron = b.dataset.v; F.vb = false; sheet(true); },
  autoscan() { const c = klant(F.cid); F.v = volgendeScan(c); F.date = iso(VANDAAG); F.bron = 'zelf'; F.extra = true; F.vb = true; sheet(true); $('.inh').scrollTop = 0; },
  xls() { F.xls = ['jonas', 'sofie', 'tom'].filter(klant).map(id => ({ cid: id, v: volgendeScan(klant(id)) })); sheet(true); },
  bewaarXls() { const wie = F.xls.map(x => klant(x.cid)); F.xls.forEach(x => { const c = klant(x.cid); c.scans = [...c.scans.filter(s => s.date !== x.v.date), x.v].sort((a, b) => a.date < b.date ? -1 : 1); bust(c); }); sluit(); render(true); meld('3 metingen bewaard bij de juiste klanten'); wie.forEach(c => deel(c, 'Je nieuwe InBody-meting staat klaar')); },
  bewaarScan() {
    const c = klant(F.cid), v = { ...F.v }; if (!v.weight) return fout('Vul minstens het gewicht in.'); if ((v.pbf == null || v.pbf === '') && v.fat) v.pbf = r1(v.fat / v.weight * 100); if ((v.fat == null || v.fat === '') && v.pbf) v.fat = r1(v.weight * v.pbf / 100);
    if (!v.pbf || !v.smm) return fout('Vul ook de skeletspiermassa en het vetpercentage (of de vetmassa) in.'); if (v.weight < 30 || v.weight > 300 || v.pbf < 3 || v.pbf > 70 || v.smm > v.weight) return fout('Een van de waarden kan niet kloppen. Kijk het gewicht, het vet en de spiermassa na.');
    const voor = klaar(c).map(s => s.g.id); [...VELDEN, ...EXTRA, ...SEG].forEach(f => { if (v[f[0]] === undefined) v[f[0]] = ''; }); v.date = F.date; c.scans = [...c.scans.filter(s => s.date !== F.date && s.date !== F.id), v].sort((a, b) => a.date < b.date ? -1 : 1); bust(c);
    const g = gehaaldNu(c, voor); sluit(); S.adm = { ...S.adm, v: 'klant', id: c.id, t: S.adm.v === 'klant' ? S.adm.t : 'overzicht' }; render(true); meld(g.length ? `Doel gehaald: ${esc(g.join(' en '))}` : 'Meting bewaard', [`Bekijk als ${esc(c.first)}`, 'alsKlant', c.id]);
    deel(c, g.length ? `Doel gehaald: ${esc(g.join(' en '))}` : 'Je nieuwe InBody-meting staat klaar');
  },
  /* doel */
  nieuwDoel(b) { startDoel(b.dataset.v); sheet(); },
  bewerkDoel(b) { const c = klant(S.adm.id); startDoel(c.id, c.goals.find(g => g.id === b.dataset.v)); sheet(); },
  dtype(b) { F.type = b.dataset.v; const n = nuW(klant(F.cid), F.type); F.start = n == null ? '' : F.type === 'sleep' ? Math.round(n) : r1(n); F.target = ''; sheet(true); $('[data-id=dt]').focus(); },
  wisDoel(b) { const c = klant(S.adm.id), oud = c.goals; c.goals = oud.filter(g => g.id !== b.dataset.v); render(true); ongedaan = () => { c.goals = oud; }; meld('Doel verwijderd', ['Ongedaan maken', 'terug']); deel(c); },
  bewaarDoel() { if (F.start === '' || F.target === '') return fout('Vul een startwaarde en een doel in.'); if (+F.start === +F.target) return fout('Start en doel zijn gelijk.'); const c = klant(F.cid), g = { id: F.id || 'd' + Date.now(), type: F.type, start: +F.start, target: +F.target, by: F.by }; const nieuw = !F.id; c.goals = F.id ? c.goals.map(x => x.id === F.id ? g : x) : [g, ...c.goals]; sluit(); S.adm = { ...S.adm, v: 'klant', id: c.id }; render(true); meld('Doel bewaard', [`Bekijk als ${esc(c.first)}`, 'alsKlant', c.id]); deel(c, nieuw ? 'Kevin heeft een doel toegevoegd' : 'Kevin heeft een doel aangepast'); },
  /* klant */
  nieuwKlant() { $$('.mnu,.dicht', app).forEach(x => x.remove()); startKlant(); sheet(); },
  bewerkKlant(b) { startKlant(klant(b.dataset.v)); sheet(); },
  bewaarKlant() {
    const v = F.v; if (!v.first.trim() || !v.last.trim()) return fout('Vul een voornaam en een naam in.'); if (!/^\S+@\S+\.\S+$/.test(v.email)) return fout('Kijk het e-mailadres na.');
    ['height', 'protein'].forEach(k => v[k] = v[k] === '' ? '' : getal(v[k])); v.perWeek = +v.perWeek;
    if (F.id) { Object.assign(klant(F.id), v, { _r: null }); sluit(); render(true); meld('Gegevens bewaard'); return deel(); }
    const c = { ...v, id: 'k' + Date.now(), access: 'uitgenodigd', consent: null, device: null, scans: [], sessions: [], goals: [], daily: [], next: null }, mail = F.mail; S.klanten = [...S.klanten, c]; sluit(); S.adm = { ...S.adm, v: 'klant', id: c.id, t: 'overzicht' }; render(); naarBoven(); meld(`${esc(c.first)} is toegevoegd${mail ? '. In de echte app vertrekt nu de uitnodiging' : ''}`); deel();
  }
};
function sluitAls() { if (F) sluit(); $('.toast').classList.remove('on'); }
const herOef = i => { const e = $(`[data-oef="${i}"]`); e.outerHTML = oefKaart(F.ex[i], i); };
const rec = i => { $(`[data-oef="${i}"] .rec`).innerHTML = recTag(F.ex[i]); };

const I = {
  zoek(e) { S.adm.q = e.value; $('[data-id=kl]').innerHTML = klantRijen(); },
  cid(e) { F.cid = e.value; if (F.soort === 'training') { const c = klant(F.cid); if (c.next) { F.type = c.next.type; F.time = c.next.time; } sjabloon(); } sheet(true); },
  date(e) { F.date = e.value; }, time(e) { F.time = e.value; }, dur(e) { F.dur = e.value; }, note(e) { F.note = e.value; }, mail(e) { F.mail = e.checked; }, akkoord(e) { F.ok = e.checked; },
  oefplus(e) { if (!e.value) return; const n = e.value, o = vorige(klant(F.cid), n); F.ex.push({ n, sets: o ? o.e.sets.map(x => [...x]) : OEF[n] === 'kg' ? [[20, 8], [20, 8], [20, 8]] : OEF[n] === 'reps' ? [[0, 5], [0, 5]] : [[0, 30], [0, 30]] }); sheet(true); },
  set(e) { const [i, j, k] = e.dataset.p.split(',').map(Number), v = getal(e.value); F.ex[i].sets[j][k] = v === '' ? 0 : Math.max(0, v); rec(i); },
  scan(e) { const v = getal(e.value); F.v[e.dataset.k] = v; const c = klant(F.cid), o = [...c.scans].reverse().find(s => s.date !== F.id); ['weight', 'fat', 'pbf', e.dataset.k].forEach(k => { const h = $(`[data-h="${k}"]`); if (h) h.innerHTML = hint(k, o); }); },
  doel(e) { F[e.dataset.k] = e.dataset.k === 'by' ? e.value : getal(e.value); $('[data-id=dprev]').innerHTML = doelPrev(); },
  klant(e) { F.v[e.dataset.k] = e.value; }
};
wortel.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) { e.preventDefault(); A[b.dataset.a](b); } else if (e.target.classList.contains('sheet')) sluit(); });
wortel.addEventListener('input', e => { const f = e.target.dataset && I[e.target.dataset.i]; if (f && e.target.tagName !== 'SELECT') f(e.target); });
wortel.addEventListener('change', e => { const f = e.target.dataset && I[e.target.dataset.i]; if (f && e.target.tagName === 'SELECT') f(e.target); });
wortel.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('.step input')) e.target.select(); });
wortel.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.f === 'login') { S.voorbeeld = false; if (S.wie === 'kevin') { S.rol = 'kevin'; S.adm.v = 'klanten'; } else { S.rol = 'klant'; S.me = 'jonas'; S.tab = 'overzicht'; } render(); } });
document.addEventListener('keydown', e => {
  if (!wortel.contains(e.target) && !(e.target === document.body && DB.actief === wortel)) return;   // elk toestel luistert naar zijn eigen toetsen
  if (e.key === 'Escape') { if ($('.mnu', app)) $$('.mnu,.dicht', app).forEach(x => x.remove()); else if (F) sluit(); }
  if (e.key === 'Tab' && F) { const l = $$('.sheet button,.sheet input,.sheet select,.sheet textarea').filter(x => !x.disabled && x.offsetParent); if (!l.length) return; const a = document.activeElement; if (e.shiftKey && a === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && a === l[l.length - 1]) { e.preventDefault(); l[0].focus(); } }
});
let br = 0, rt; new ResizeObserver(() => { if (app.clientWidth === br) return; br = app.clientWidth; clearTimeout(rt); rt = setTimeout(tekenAlles, 60); }).observe(app);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(tekenAlles);
render();
return {
  get rol() { return S.rol; },
  kies(rol) { sluitAls(); S.voorbeeld = false; S.rol = rol; if (rol === 'kevin') S.adm.v = 'klanten'; else { S.me = 'jonas'; S.tab = 'overzicht'; } render(); },
  ververs(c, tekst) { render(true); if (c && tekst && S.rol === 'klant' && S.me === c.id && !S.voorbeeld) meld(tekst, null, true); }
};

}

/* ============================================================
   TOESTELLEN: de app op een gsm, op een computer of allebei naast elkaar
   ============================================================ */
const balk = document.getElementById('demo'), podium = document.getElementById('podium');
const klein = matchMedia('(max-width:759px),(max-height:519px)');               // echte gsm: de app vult het scherm
const breed = matchMedia('(min-width:1200px) and (min-height:520px)');           // plaats genoeg voor allebei
const ZIET = { vol: ['gsm'], gsm: ['gsm'], computer: ['computer'], beide: ['gsm', 'computer'] };
const T = {}; let keuze = null;
const vak = k => podium.querySelector('.toestel.' + k);
const weergave = () => klein.matches ? 'vol' : !keuze ? (breed.matches ? 'beide' : 'gsm') : keuze === 'beide' && !breed.matches ? 'gsm' : keuze;

function start(k) {
  if (T[k]) return; const el = vak(k).querySelector('.app'); el.addEventListener('pointerdown', () => { DB.actief = el; }, true); el.addEventListener('focusin', () => { DB.actief = el; });
  T[k] = maakApp(el, { id: k[0], rol: 'klant', naTekenen: () => { if (T[k]) knoppen(); }, deel: (c, tekst) => { for (const a in T) if (a !== k) T[a].ververs(c, tekst); } });
}
function maat(k, b, h, s) {
  const v = vak(k), m = v.querySelector('.maat').style, a = v.querySelector('.app').style;
  a.width = b ? b + 'px' : ''; a.height = h ? h + 'px' : ''; a.transform = b && s !== 1 ? `scale(${s})` : ''; m.width = b ? b * s + 'px' : ''; m.height = h ? h * s + 'px' : ''; v.querySelector('.bij').style.width = m.width;
}
function schik() {
  const w = weergave(), zicht = ZIET[w]; document.body.dataset.w = w; ['gsm', 'computer'].forEach(k => { vak(k).hidden = !zicht.includes(k); });
  if (w === 'vol' || w === 'computer') maat(zicht[0]);
  else {
    const allebei = w === 'beide', hoog = podium.clientHeight - (allebei ? 98 : 64), h = Math.min(hoog, 858 * 1.15), s = Math.min(1.15, Math.max(.8, h / 858)); maat('gsm', 402, h / s, s);
    if (allebei) { const b = Math.min(podium.clientWidth - 402 * s - 128, h * 1.72), sc = Math.min(1.15, b / 1280); maat('computer', b / sc, h / sc, sc); }
  }
  zicht.forEach(start); knoppen();
}
function knoppen() {
  const w = document.body.dataset.w; balk.querySelectorAll('[data-kies]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kies === w)));
  document.querySelectorAll('[data-rol]').forEach(b => { const t = b.closest('.toestel'), a = T[t ? t.dataset.t : ZIET[w][0]]; b.setAttribute('aria-pressed', String(!!a && a.rol === b.dataset.rol)); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-kies],[data-rol]'); if (!b) return;
  if (b.dataset.kies) { keuze = b.dataset.kies; schik(); } else { const t = b.closest('.toestel'); T[t ? t.dataset.t : ZIET[weergave()][0]].kies(b.dataset.rol); }
});
new ResizeObserver(schik).observe(podium); schik();
const vooraf = []; addEventListener('load', () => Object.values(BEELD).forEach(u => { if (u.startsWith('data:')) return; const i = new Image(); i.src = u; vooraf.push(i); }));   // beelden klaarzetten zodat wisselen vlot gaat

})();
