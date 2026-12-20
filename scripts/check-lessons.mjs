import { Chess } from 'chess.js';
import { LESSONS } from '../src/lessons.js';
import { CATALOG, WHITE_DEFENSES, TAG_GROUPS } from '../src/catalog.js';
import { FAMILIES, GROUPS } from '../src/families.js';
let ok = true;
for (const o of LESSONS) {
  const userMove = new Map();
  for (const l of o.lines) {
    const c = new Chess();
    for (const m of l.moves.split(' ')) {
      const turn = c.turn() === 'w' ? 'white' : 'black';
      const k = c.fen().split(' ').slice(0, 4).join(' ');
      let r; try { r = c.move(m); } catch { console.log('ILLEGAL', o.id, l.name, m); ok = false; break; }
      if (turn === o.side) {
        if (userMove.has(k) && userMove.get(k) !== r.san) { console.log('CONFLICT', o.id, l.name, 'pos', k, userMove.get(k), 'vs', r.san); ok = false; }
        userMove.set(k, r.san);
      }
      if (r.san !== m) console.log('SAN differs', o.id, m, r.san);
    }
  }
  console.log(o.id, o.lines.length, 'lines ok');
}
// Openings page: legal moves, known tags, real course ids
const ids = new Set(LESSONS.map((o) => o.id));
const tags = new Set(TAG_GROUPS.flatMap((g) => g.tags));
for (const e of [...CATALOG, ...WHITE_DEFENSES]) {
  const c = new Chess();
  for (const m of e.moves.split(' ')) { try { c.move(m); } catch { console.log('ILLEGAL catalog', e.name, m); ok = false; break; } }
  for (const id of [e.course, ...(e.courses || [])].filter(Boolean)) if (!ids.has(id)) { console.log('UNKNOWN course', e.name, id); ok = false; }
  for (const t of e.tags || []) if (!tags.has(t)) { console.log('UNKNOWN tag', e.name, t); ok = false; }
}
console.log('catalog', CATALOG.length, 'openings,', WHITE_DEFENSES.length, 'defences checked');
// Openings trainer families: legal moves, variations start from the family base, real course ids
const groups = new Set(GROUPS.map((g) => g.key));
for (const f of FAMILIES) {
  if (!groups.has(f.group)) { console.log('UNKNOWN group', f.id, f.group); ok = false; }
  for (const v of [{ name: 'base', moves: f.moves }, ...f.vars]) {
    const c = new Chess();
    for (const m of v.moves.split(' ')) { let r; try { r = c.move(m); } catch { console.log('ILLEGAL family', f.id, v.name, m); ok = false; break; } if (r.san !== m) console.log('SAN differs', f.id, m, r.san); }
    if (v.course && !ids.has(v.course)) { console.log('UNKNOWN course', f.id, v.name, v.course); ok = false; }
    if (!v.moves.startsWith(f.moves) && !(f.id === 'pirc' && v.moves.startsWith('e4 g6'))) { console.log('NOT FROM BASE', f.id, v.name); ok = false; }
  }
}
console.log('families', FAMILIES.length, 'with', FAMILIES.reduce((s, f) => s + f.vars.length, 0), 'variations checked');
console.log(ok ? 'ALL OK' : 'PROBLEMS');
