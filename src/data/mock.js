import { CASINO_NAMES, CRASH_NAMES, slug } from './casinoList'
import { footballRows } from './football'
import { tennisRows } from './tennis'
import { moreSportsRows } from './moreSports'
import { IMAGES } from './images'

export const BRAND = { poweredBy: 'ALLPANELEXCH' }

export const TOP_NAV = [
  { label: 'HOME', to: '/' },
  { label: 'LOTTERY', to: '/casino/lottery' },
  { label: 'CRICKET', to: '/sport/cricket' },
  { label: 'TENNIS', to: '/sport/tennis' },
  { label: 'FOOTBALL', to: '/sport/football' },
  { label: 'TABLE TENNIS', to: '/sport/table-tennis' },
  { label: 'BACCARAT', to: '/casino/baccarat' },
  { label: '32 CARDS', to: '/casino/32-cards' },
  { label: 'TEENPATTI', to: '/casino/teenpatti' },
  { label: 'POKER', to: '/casino/poker' },
  { label: 'LUCKY 7', to: '/casino/lucky-7' },
  { label: 'CRASH', to: '/casino/crash', crash: true },
]

export const RACING = [
  { label: 'Horse Racing', to: '/sport/horse-racing' },
  { label: 'Greyhound Racing', to: '/sport/greyhound-racing' },
]
export const OTHERS = [
  { label: 'Our Casino', to: '/casino/all-casino' },
  { label: 'Our Virtual', to: '/casino/our-virtual' },
  { label: 'Live Casino', to: '/casino/live-casino' },
  { label: 'Slot Game', to: '/casino/slot-game' },
  { label: 'Fantasy Game', to: '/casino/fantasy-game' },
]
export const ALL_SPORTS = ['Politics', 'Cricket', 'Football', 'Tennis', 'Table Tennis', 'Badminton', 'Esoccer', 'Basketball', 'Volleyball', 'Snooker', 'Ice Hockey', 'E Games', 'Futsal', 'Handball', 'Kabaddi', 'Golf', 'Rugby League', 'Boxing', 'Beach Volleyball', 'Mixed Martial Arts', 'MotoGP', 'Chess', 'Cycling', 'Motorbikes', 'Athletics', 'Basketball 3X3', 'Sumo', 'Virtual sports', 'Motor Sports', 'Baseball', 'Rugby Union', 'Darts', 'American Football', 'Soccer', 'Esports', 'Boat Racing', 'Wrestling']

export const SPORT_TABS = ['Cricket', 'Football', 'Tennis', 'Table Tennis', 'Horse Racing', 'Greyhound Racing', 'Basketball', 'Wrestling', 'Volleyball', 'Badminton', 'E Games', 'Snooker', 'American Football', 'Boxing', 'Mixed Martial Arts', 'Motor Sports', 'Ice Hockey', 'Darts', 'Futsal', 'Esoccer', 'Kabaddi', 'Politics', 'Boat Racing']
export const sportSlug = (s) => s.toLowerCase().replace(/\s+/g, '-')

export const FEATURED = [
  { id: 101, name: 'Tyson Fury v Anthony Joshua', icon: 'boxing' },
  { id: 102, name: 'Hamburger SV v Schalke 04', icon: 'ball' },
  { id: 103, name: 'Elche v Sevilla', icon: 'ball' },
  { id: 104, name: 'Udinese v Frosinone', icon: 'ball' },
  { id: 105, name: 'Auxerre v Toulouse', icon: 'ball' },
]

// odds: [back1, lay1, backX, layX, back2, lay2]; null = "-"; lock: pair indexes shown as suspended
const n6 = [null, null, null, null, null, null]
let id = 1
const m = (sport, name, date, flags, odds = n6) => ({ id: id++, sport, name, date, odds, ...flags })
const LIVE = { live: true }

export const MATCHES = [
  m('cricket', 'Super Over2', '', { live: true, tv: true, f: true, bm: true }),
  m('cricket', 'Kolkata Knight Riders (e) - Sunrisers Hyderabad (e)', '12/12/2026 01:54:00', { ...LIVE, tv: true, e: true }),
  m('cricket', 'Kolkata Knight Riders (e) - Chennai Super Kings (e)', '12/12/2026 01:54:00', { ...LIVE, tv: true, e: true }),
  m('cricket', 'Punjab Kings (e) - Delhi Capitals (e)', '12/12/2026 01:57:00', { ...LIVE, tv: true, e: true }),
  m('cricket', 'Mumbai Indians (e) - Sunrisers Hyderabad (e)', '12/12/2026 01:57:00', { ...LIVE, tv: true, e: true }),
  m('cricket', 'North West Dragons v Western Province', '09/12/2026 13:30:00', { ...LIVE, f: true }),
  m('cricket', 'Lions v Warriors', '10/12/2026 13:30:00', { ...LIVE, f: true }),
  m('cricket', 'South Africa A v England Lions', '10/12/2026 13:30:00', { ...LIVE, f: true }),
  m('cricket', 'SYDNEY SIXERS XI v MELBOURNE STARS XI', '12/12/2026 01:30:00', { ...LIVE, f: true, game: 'dice' }),
  m('cricket', 'SLZ XI v BT XI', '12/12/2026 01:40:00', { ...LIVE, f: true, bm: true, game: 'dice' }),
  m('cricket', 'Pakistan T10 v South Africa T10', '12/12/2026 01:50:00', { ...LIVE, tv: true, f: true, game: 'pad' }),
  m('cricket', 'Australia v New Zealand', '09/12/2026 07:50:00', { f: true, bm: true }, [10, 11, 1.41, 1.42, 5, 5.1]),
  m('cricket', 'South Africa W v India W', '09/12/2026 13:30:00', { f: true, bm: true }, [250, 270, 1.59, 1.6, 2.68, 2.72]),
  m('cricket', 'Lucknow Super Giants (e) - Gujarat Titans (e)', '12/12/2026 02:00:00', { e: true }),
  m('cricket', 'Sunrisers Hyderabad (e) - Delhi Capitals (e)', '12/12/2026 02:00:00', { e: true }),
  m('cricket', 'New Zealand W v Bangladesh W', '12/12/2026 05:30:00', { f: true, bm: true }, [1.11, 1.12, null, null, 9.2, 9.6]),
  m('cricket', 'United Arab Emirates v Nepal W U19', '12/12/2026 10:30:00', { f: true, lock: [1] }, [2.04, 5.7, null, null, 1.43, 1.94]),
  m('cricket', 'Bangladesh W U19 v Sri Lanka U19 W', '12/12/2026 14:30:00', { f: true }, [2.34, 2.84, null, null, 1.54, 1.74]),
  m('cricket', 'Twenty20 Big Bash', '12/12/2026 14:40:00', { f: true, bm: true }),
  m('cricket', 'Melbourne Renegades v Perth Scorchers', '12/12/2026 15:20:00', { f: true, bm: true }, [2.66, 2.7, null, null, 1.59, 1.6]),
  m('cricket', 'Abu Dhabi Knight Riders v Desert Vipers', '12/12/2026 20:00:00', { f: true, bm: true }, [1.79, 1.83, null, null, 2.2, 2.26]),
  m('cricket', 'South Africa v Bangladesh', '12/12/2026 21:30:00', { f: true, bm: true }, [1.3, 1.31, null, null, 4.3, 4.4]),
  m('cricket', 'West Indies W v Pakistan W', '13/12/2026 04:00:00', { f: true }, [1.44, 1.5, null, null, 3, 3.25]),
  m('cricket', 'India v Sri Lanka', '13/12/2026 14:00:00', { f: true, bm: true }, [1.22, 1.23, null, null, 5.3, 5.6]),
  m('cricket', 'Dubai Capitals v MI Emirates', '13/12/2026 15:30:00', { f: true }, [2.04, 2.92, null, null, 1.52, 1.96]),
  m('cricket', 'Brisbane Heat v Sydney Sixers', '15/12/2026 13:45:00', {}, [2.46, 2.52, null, null, 1.66, 1.68]),
  m('cricket', 'Sydney Thunder v Adelaide Strikers', '16/12/2026 13:45:00', {}, [1.89, 2.2, null, null, 1.84, 2.14]),
  m('cricket', 'testing', '31/12/2026 00:00:00', {}),
  ...footballRows(m),
  ...tennisRows(m),
  ...moreSportsRows(m),
]
// Featured strip links to real matches
FEATURED.forEach((f) => { const x = MATCHES.find((mm) => mm.name === f.name); if (x) f.id = x.id })

// Casino category menu (left column on the casino pages), in the live site's order.
// Each category filters the casino list by game name; 'others' = games no other category matched.
export const CASINO_CATEGORIES = [
  ['All Casino', 'all-casino', null],
  ['Roulette', 'roulette', /ROULETTE/],
  ['Teenpatti', 'teenpatti', /TEENPATTI|JOKER/],
  ['Poker', 'poker', /POKER/],
  ['Baccarat', 'baccarat', /BACCARAT/],
  ['Dragon Tiger', 'dragon-tiger', /DRAGON|D T L/],
  ['32 Cards', '32-cards', /32 CARDS/],
  ['Andar Bahar', 'andar-bahar', /ANDAR BAHAR/],
  ['Lucky 7', 'lucky-7', /LUCKY 7/],
  ['3 Card Judgement', '3-card-judgement', /3 CARDS JUDGEMENT/],
  ['Casino War', 'casino-war', /CASINO WAR/],
  ['Worli', 'worli', /WORLI|MATKA/],
  ['Sports', 'sports', /SUPER ?OVER|CRICKET|GOAL|BALL BY BALL|LUCKY 15/],
  ['Bollywood', 'bollywood', /BOLLYWOOD|AMAR AKBAR|DOLIDANA|MOGAMBO/],
  ['Lottery', 'lottery', /LOTTERY/],
  ['Queen', 'queen', /QUEEN/],
  ['Race', 'race', /RACE/],
  ['Others', 'others', 'rest'],
].map(([label, slug, re]) => ({ label, slug, re }))

export const CASINO = CASINO_NAMES.map((name) => ({ name, slug: slug(name), img: IMAGES.casino(name) }))
export const CRASH = CRASH_NAMES.map((name) => ({ name, slug: slug(name), img: IMAGES.casino(name) }))

export const casinoByCategory = (cat) => {
  const c = CASINO_CATEGORIES.find((x) => x.slug === cat)
  if (!c || !c.re) return CASINO
  if (c.re === 'rest') return CASINO.filter((g) => !CASINO_CATEGORIES.some((x) => x.re instanceof RegExp && x.re.test(g.name)))
  return CASINO.filter((g) => c.re.test(g.name))
}

export const DEMO_USER = { username: 'Demo', balance: 1500, exposure: 0 }

export const DEFAULT_BUTTONS = [
  ['1k', 1000], ['2k', 2000], ['5k', 5000], ['10k', 10000], ['20k', 20000],
  ['25k', 25000], ['50k', 50000], ['75k', 75000], ['90k', 90000], ['95k', 95000],
]

export const STATEMENT = [
  { date: '12/12/2026 01:12:44', sr: 1, credit: 1500, debit: 0, pts: 1500, remark: 'Opening Balance (Demo)' },
]

export const CASINO_RESULTS = Array.from({ length: 12 }, (_, i) => ({
  round: `${2612120} ${String(41230 + i * 7).padStart(6, '0')}`,
  winner: ['Player A', 'Player B', 'Dragon', 'Tiger', 'Andar', 'Bahar'][i % 6],
}))

export const RULES = {
  Cricket: ['Match odds bets will be settled on the official result.', 'If a match is abandoned or tied, all Match Odds bets will be void unless a result is declared.', 'Fancy bets are settled on the runs scored as per the official scorecard.', 'Bookmaker market rates are in decimal (e.g. 50 = 1.50).', 'Any bet placed after the market is suspended will be void.'],
  Football: ['All football bets are settled on 90 minutes play plus injury time unless otherwise stated.', 'Extra time and penalty shoot-outs do not count unless stated.'],
  Tennis: ['If a player retires, all undecided markets will be void.', 'Bets stand if the match is moved to another court or surface.'],
  Casino: ['All casino games are settled as per the result shown on screen.', 'In case of technical error, the round will be void and stakes refunded.'],
  General: ['Minimum bet is 100. Maximum bet varies by market.', 'The company reserves the right to void any bets placed with obvious error.', 'Players must be 18 years or older.'],
}
