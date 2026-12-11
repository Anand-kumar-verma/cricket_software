// Shared converter for the compact row tables (football.js, tennis.js, moreSports.js).
// Row: [name, time or full date, flags, odds, locked pairs]
//   flags: d = live dot, t = TV, f = fancy, b = BM, g = game (gamepad) icon
//   odds:  [b1, l1, bX, lX, b2, l2] (null = "-"), or L = whole row locked, or N = no odds shown
//   locked pairs: 0 = "1", 1 = "X", 2 = "2" (values under a lock show faded)
export const L = 'L'
export const N = 'N'
const EMPTY = [null, null, null, null, null, null]

export const toMatches = (sport, rows, make) => rows.map(([name, time, fl, odds, lock]) => {
  const flags = { live: fl.includes('d'), tv: fl.includes('t'), f: fl.includes('f'), bm: fl.includes('b'), game: fl.includes('g') ? 'pad' : undefined, lock }
  if (odds === L) { odds = EMPTY; flags.lock = [0, 2] }
  if (odds === N) { odds = EMPTY; flags.noOdds = true }
  return make(sport, name, !time ? '' : time.includes('/') ? time : `12/12/2026 ${time}`, flags, odds)
})
