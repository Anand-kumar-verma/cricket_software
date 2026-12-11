import { toMatches } from './rows'

// Tennis tab rows, transcribed from the live site (12/12/2026). Format: see rows.js
const _ = null
const ROWS = [
  ['Dar Blanch v Joe Schwaerzler', '01:30:00', 'dtb', [1.26, 1.27, _, _, 4.7, 4.8]],
  ['Storck Franca v Lo Rodriguez', '00:30:00', 'dtb', [1.56, 1.61, _, _, 2.66, 2.78]],
  ['Archie Stewart - Aleksandar Govedarica', '02:30:00', 'd', [1.2, 1.24, _, _, 5.15, 6.02], [0, 2]],
  ['Isaac Becroft / Kai Milburn - Chen Dong / Lachlan Vickery', '03:30:00', '', [1.48, 1.53, _, _, 2.87, 3.1]],
  // time was cut off in the screenshot; 05:30 is a placeholder between its neighbours
  ['Cody Atkinson / Daniel Jovanovski - Ymerali Ibraimi / Mustafa Ege Sik', '05:30:00', '', [1.78, 1.83, _, _, 2.18, 2.3]],
  ['Max Jones v Purcell', '09:30:00', '', [3.8, 4.1, _, _, 1.33, 1.36]],
  ['Dellavedova v C Hoole', '09:30:00', '', [1.76, 1.79, _, _, 2.26, 2.3]],
  ['Ivan Ivanov v Mi Karol', '15:30:00', '', [2.42, 2.58, _, _, 1.64, 1.7]],
  ['Ka Bennani v Carballes Baena', '15:30:00', '', [2.52, 2.72, _, _, 1.58, 1.65]],
  ['Balshaw v Pa Lagutin', '16:40:00', '', [1.56, 1.71, _, _, 2.4, 2.8]],
  ['Wiskandt v Lu Maxted', '16:40:00', '', [3, 3.6, _, _, 1.38, 1.5]],
  ['Da Rincon v Joh Monday', '17:00:00', '', [2, 2.1, _, _, 1.9, 2]],
  ['Cazaux v Bu Gadamauri', '19:00:00', '', [1.14, 1.21, _, _, 5.7, 8.2]],
  ['Villanueva v Fede Gomez', '19:30:00', '', [2.06, 2.38, _, _, 1.72, 1.94]],
  ['Test 1 v Test 2', '30/06/2030 00:00:00', 'b', [_, _, _, _, _, _], [0, 2]],
]

export const tennisRows = (make) => toMatches('tennis', ROWS, make)
