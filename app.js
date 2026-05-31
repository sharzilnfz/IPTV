// ═══════════════════════════════════════════════════════════════════
//  FIFA WORLD CUP 2026 – Schedule App
//  All times in Bangladesh Time (BDT, UTC+6)
//  Admin password: admin2026
// ═══════════════════════════════════════════════════════════════════

const ADMIN_PASSWORD = 'admin2026';
// First match: June 12, 2026 at 1:00 AM BDT.
// BDT = UTC+6, so June 12, 1:00 AM BDT is equivalent to June 11, 7:00 PM (19:00:00) UTC.
const TOURNAMENT_START = new Date('2026-06-11T19:00:00Z');

// ═══════════════════════════════════════════════════════════════════
//  MATCH DATA – All times in BDT (Bangladesh Time)
// ═══════════════════════════════════════════════════════════════════

const MATCHES = [
  // ── GROUP STAGE ─────────────────────────────────────────────────
  // June 12, 2026
  {
    id: 'm001',
    date: '2026-06-12',
    time: '01:00',
    team1: 'Mexico',
    team2: 'South Africa',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm002',
    date: '2026-06-12',
    time: '08:00',
    team1: 'South Korea',
    team2: 'UEFA playoff D: Denmark/Czech Republic/Ireland/North Macedonia',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group A',
    stage: 'Group Stage',
  },

  // June 13, 2026
  {
    id: 'm003',
    date: '2026-06-13',
    time: '01:00',
    team1: 'Canada',
    team2: 'UEFA playoff A: Italy/Wales/Bosnia Herzegovina/Northern Ireland',
    venue: 'BMO Field',
    city: 'Toronto',
    group: 'Group B',
    stage: 'Group Stage',
  },
  {
    id: 'm004',
    date: '2026-06-13',
    time: '07:00',
    team1: 'USA',
    team2: 'Paraguay',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: 'Group D',
    stage: 'Group Stage',
  },
  {
    id: 'm005',
    date: '2026-06-13',
    time: '10:00',
    team1: 'Australia',
    team2: 'UEFA playoff C: Turkey/Slovakia/Kosovo/Romania',
    venue: 'BMO Field',
    city: 'Vancouver',
    group: 'Group D',
    stage: 'Group Stage',
  },

  // June 14, 2026
  {
    id: 'm006',
    date: '2026-06-14',
    time: '01:00',
    team1: 'Qatar',
    team2: 'Switzerland',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group B',
    stage: 'Group Stage',
  },
  {
    id: 'm007',
    date: '2026-06-14',
    time: '04:00',
    team1: 'Brazil',
    team2: 'Morocco',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 'm008',
    date: '2026-06-14',
    time: '07:00',
    team1: 'Haiti',
    team2: 'Scotland',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 'm009',
    date: '2026-06-14',
    time: '23:00',
    team1: 'Germany',
    team2: 'Curaçao',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group E',
    stage: 'Group Stage',
  },

  // June 15, 2026
  {
    id: 'm010',
    date: '2026-06-15',
    time: '02:00',
    team1: 'Netherlands',
    team2: 'Japan',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm011',
    date: '2026-06-15',
    time: '05:00',
    team1: 'Ivory Coast',
    team2: 'Ecuador',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: 'Group E',
    stage: 'Group Stage',
  },
  {
    id: 'm012',
    date: '2026-06-15',
    time: '08:00',
    team1: 'UEFA playoff B: Ukraine/Poland/Albania/Sweden',
    team2: 'Tunisia',
    venue: 'Estadio BBVA',
    city: 'Monterrey',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm013',
    date: '2026-06-15',
    time: '22:00',
    team1: 'Spain',
    team2: 'Cape Verde',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group H',
    stage: 'Group Stage',
  },

  // June 16, 2026
  {
    id: 'm014',
    date: '2026-06-16',
    time: '01:00',
    team1: 'Belgium',
    team2: 'Egypt',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 'm015',
    date: '2026-06-16',
    time: '04:00',
    team1: 'Saudi Arabia',
    team2: 'Uruguay',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: 'Group H',
    stage: 'Group Stage',
  },
  {
    id: 'm016',
    date: '2026-06-16',
    time: '07:00',
    team1: 'Iran',
    team2: 'New Zealand',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 'm017',
    date: '2026-06-16',
    time: '10:00',
    team1: 'Austria',
    team2: 'Jordan',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group J',
    stage: 'Group Stage',
  },

  // June 17, 2026
  {
    id: 'm018',
    date: '2026-06-17',
    time: '01:00',
    team1: 'France',
    team2: 'Senegal',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm019',
    date: '2026-06-17',
    time: '04:00',
    team1: 'FIFA playoff 2: Iraq/Bolivia/Suriname',
    team2: 'Norway',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm020',
    date: '2026-06-17',
    time: '07:00',
    team1: 'Argentina',
    team2: 'Algeria',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: 'Group J',
    stage: 'Group Stage',
  },
  {
    id: 'm021',
    date: '2026-06-17',
    time: '23:00',
    team1: 'Portugal',
    team2: 'FIFA playoff 1: DR Congo/Jamaica/New Caledonia',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group K',
    stage: 'Group Stage',
  },

  // June 18, 2026
  {
    id: 'm022',
    date: '2026-06-18',
    time: '02:00',
    team1: 'England',
    team2: 'Croatia',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: 'Group L',
    stage: 'Group Stage',
  },
  {
    id: 'm023',
    date: '2026-06-18',
    time: '05:00',
    team1: 'Ghana',
    team2: 'Panama',
    venue: 'BMO Field',
    city: 'Toronto',
    group: 'Group L',
    stage: 'Group Stage',
  },
  {
    id: 'm024',
    date: '2026-06-18',
    time: '08:00',
    team1: 'Uzbekistan',
    team2: 'Colombia',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: 'Group K',
    stage: 'Group Stage',
  },
  {
    id: 'm025',
    date: '2026-06-18',
    time: '22:00',
    team1: 'TBD',
    team2: 'South Africa',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group A',
    stage: 'Group Stage',
  },

  // June 19, 2026
  {
    id: 'm026',
    date: '2026-06-19',
    time: '01:00',
    team1: 'Switzerland',
    team2: 'TBD',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: 'Group B',
    stage: 'Group Stage',
  },
  {
    id: 'm027',
    date: '2026-06-19',
    time: '04:00',
    team1: 'Canada',
    team2: 'Qatar',
    venue: 'BC Place',
    city: 'Vancouver',
    group: 'Group B',
    stage: 'Group Stage',
  },
  {
    id: 'm028',
    date: '2026-06-19',
    time: '07:00',
    team1: 'Mexico',
    team2: 'South Korea',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm029',
    date: '2026-06-19',
    time: '10:00',
    team1: 'TBD',
    team2: 'Paraguay',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group D',
    stage: 'Group Stage',
  },

  // June 20, 2026
  {
    id: 'm030',
    date: '2026-06-20',
    time: '01:00',
    team1: 'USA',
    team2: 'Australia',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: 'Group D',
    stage: 'Group Stage',
  },
  {
    id: 'm031',
    date: '2026-06-20',
    time: '04:00',
    team1: 'Scotland',
    team2: 'Morocco',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 'm032',
    date: '2026-06-20',
    time: '07:00',
    team1: 'Brazil',
    team2: 'Haiti',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 'm033',
    date: '2026-06-20',
    time: '10:00',
    team1: 'Tunisia',
    team2: 'Japan',
    venue: 'Estadio BBVA',
    city: 'Monterrey',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm034',
    date: '2026-06-20',
    time: '23:00',
    team1: 'Netherlands',
    team2: 'TBD',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group F',
    stage: 'Group Stage',
  },

  // June 21, 2026
  {
    id: 'm035',
    date: '2026-06-21',
    time: '02:00',
    team1: 'Germany',
    team2: 'Ivory Coast',
    venue: 'BMO Field',
    city: 'Toronto',
    group: 'Group E',
    stage: 'Group Stage',
  },
  {
    id: 'm036',
    date: '2026-06-21',
    time: '06:00',
    team1: 'Ecuador',
    team2: 'Curaçao',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: 'Group E',
    stage: 'Group Stage',
  },
  {
    id: 'm037',
    date: '2026-06-21',
    time: '22:00',
    team1: 'Spain',
    team2: 'Saudi Arabia',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group H',
    stage: 'Group Stage',
  },

  // June 22, 2026
  {
    id: 'm038',
    date: '2026-06-22',
    time: '01:00',
    team1: 'Belgium',
    team2: 'Iran',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 'm039',
    date: '2026-06-22',
    time: '04:00',
    team1: 'Uruguay',
    team2: 'Cape Verde',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: 'Group H',
    stage: 'Group Stage',
  },
  {
    id: 'm040',
    date: '2026-06-22',
    time: '07:00',
    team1: 'New Zealand',
    team2: 'Egypt',
    venue: 'BC Place',
    city: 'Vancouver',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 'm041',
    date: '2026-06-22',
    time: '23:00',
    team1: 'Argentina',
    team2: 'Austria',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: 'Group J',
    stage: 'Group Stage',
  },

  // June 23, 2026
  {
    id: 'm042',
    date: '2026-06-23',
    time: '03:00',
    team1: 'France',
    team2: 'TBD',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm043',
    date: '2026-06-23',
    time: '06:00',
    team1: 'Norway',
    team2: 'Senegal',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm044',
    date: '2026-06-23',
    time: '09:00',
    team1: 'Jordan',
    team2: 'Algeria',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group J',
    stage: 'Group Stage',
  },
  {
    id: 'm045',
    date: '2026-06-23',
    time: '23:00',
    team1: 'Portugal',
    team2: 'Uzbekistan',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group K',
    stage: 'Group Stage',
  },

  // June 24, 2026
  {
    id: 'm046',
    date: '2026-06-24',
    time: '02:00',
    team1: 'England',
    team2: 'Ghana',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: 'Group L',
    stage: 'Group Stage',
  },
  {
    id: 'm047',
    date: '2026-06-24',
    time: '05:00',
    team1: 'Panama',
    team2: 'Croatia',
    venue: 'BMO Field',
    city: 'Toronto',
    group: 'Group L',
    stage: 'Group Stage',
  },
  {
    id: 'm048',
    date: '2026-06-24',
    time: '08:00',
    team1: 'Colombia',
    team2: 'TBD',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group K',
    stage: 'Group Stage',
  },

  // June 25, 2026
  {
    id: 'm049',
    date: '2026-06-25',
    time: '01:00',
    team1: 'Switzerland',
    team2: 'Canada',
    venue: 'BC Place',
    city: 'Vancouver',
    group: 'Group B',
    stage: 'Group Stage',
  },
  {
    id: 'm050',
    date: '2026-06-25',
    time: '01:00',
    team1: 'TBD',
    team2: 'Qatar',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: 'Group B',
    stage: 'Group Stage',
  },
  {
    id: 'm051',
    date: '2026-06-25',
    time: '04:00',
    team1: 'Morocco',
    team2: 'Haiti',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 'm052',
    date: '2026-06-25',
    time: '04:00',
    team1: 'Scotland',
    team2: 'Brazil',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: 'Group C',
    stage: 'Group Stage',
  },
  {
    id: 'm053',
    date: '2026-06-25',
    time: '07:00',
    team1: 'South Africa',
    team2: 'South Korea',
    venue: 'Estadio BBVA',
    city: 'Monterrey',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm054',
    date: '2026-06-25',
    time: '07:00',
    team1: 'TBD',
    team2: 'Mexico',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: 'Group A',
    stage: 'Group Stage',
  },

  // June 26, 2026
  {
    id: 'm055',
    date: '2026-06-26',
    time: '02:00',
    team1: 'Curaçao',
    team2: 'Ivory Coast',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: 'Group E',
    stage: 'Group Stage',
  },
  {
    id: 'm056',
    date: '2026-06-26',
    time: '02:00',
    team1: 'Ecuador',
    team2: 'Germany',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: 'Group E',
    stage: 'Group Stage',
  },
  {
    id: 'm057',
    date: '2026-06-26',
    time: '05:00',
    team1: 'Tunisia',
    team2: 'Netherlands',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm058',
    date: '2026-06-26',
    time: '05:00',
    team1: 'Japan',
    team2: 'TBD',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm059',
    date: '2026-06-26',
    time: '08:00',
    team1: 'TBD',
    team2: 'USA',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: 'Group D',
    stage: 'Group Stage',
  },
  {
    id: 'm060',
    date: '2026-06-26',
    time: '08:00',
    team1: 'Paraguay',
    team2: 'Australia',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group D',
    stage: 'Group Stage',
  },

  // June 27, 2026
  {
    id: 'm061',
    date: '2026-06-27',
    time: '01:00',
    team1: 'Norway',
    team2: 'France',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm062',
    date: '2026-06-27',
    time: '01:00',
    team1: 'Senegal',
    team2: 'TBD',
    venue: 'BMO Field',
    city: 'Toronto',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm063',
    date: '2026-06-27',
    time: '06:00',
    team1: 'Cape Verde',
    team2: 'Saudi Arabia',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group H',
    stage: 'Group Stage',
  },
  {
    id: 'm064',
    date: '2026-06-27',
    time: '06:00',
    team1: 'Uruguay',
    team2: 'Spain',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group H',
    stage: 'Group Stage',
  },
  {
    id: 'm065',
    date: '2026-06-27',
    time: '09:00',
    team1: 'New Zealand',
    team2: 'Belgium',
    venue: 'BC Place',
    city: 'Vancouver',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 'm066',
    date: '2026-06-27',
    time: '09:00',
    team1: 'Egypt',
    team2: 'Iran',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: 'Group G',
    stage: 'Group Stage',
  },

  // June 28, 2026
  {
    id: 'm067',
    date: '2026-06-28',
    time: '03:00',
    team1: 'Panama',
    team2: 'England',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: 'Group L',
    stage: 'Group Stage',
  },
  {
    id: 'm068',
    date: '2026-06-28',
    time: '03:00',
    team1: 'Croatia',
    team2: 'Ghana',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: 'Group L',
    stage: 'Group Stage',
  },
  {
    id: 'm069',
    date: '2026-06-28',
    time: '05:30',
    team1: 'Colombia',
    team2: 'Portugal',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: 'Group K',
    stage: 'Group Stage',
  },
  {
    id: 'm070',
    date: '2026-06-28',
    time: '05:30',
    team1: 'TBD',
    team2: 'Uzbekistan',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group K',
    stage: 'Group Stage',
  },
  {
    id: 'm071',
    date: '2026-06-28',
    time: '08:00',
    team1: 'Algeria',
    team2: 'Austria',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: 'Group J',
    stage: 'Group Stage',
  },
  {
    id: 'm072',
    date: '2026-06-28',
    time: '08:00',
    team1: 'Jordan',
    team2: 'Argentina',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: 'Group J',
    stage: 'Group Stage',
  },

  // ── ROUND OF 32 ──────────────────────────────────────────────
  {
    id: 'm073',
    date: '2026-06-29',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm074',
    date: '2026-06-29',
    time: '23:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm075',
    date: '2026-06-30',
    time: '02:30',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm076',
    date: '2026-06-30',
    time: '07:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Estadio BBVA',
    city: 'Monterrey',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm077',
    date: '2026-06-30',
    time: '23:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm078',
    date: '2026-07-01',
    time: '03:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm079',
    date: '2026-07-01',
    time: '07:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm080',
    date: '2026-07-01',
    time: '22:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm081',
    date: '2026-07-02',
    time: '02:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm082',
    date: '2026-07-02',
    time: '06:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm083',
    date: '2026-07-03',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm084',
    date: '2026-07-03',
    time: '05:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'BMO Field',
    city: 'Toronto',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm085',
    date: '2026-07-03',
    time: '09:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'BC Place',
    city: 'Vancouver',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm086',
    date: '2026-07-04',
    time: '00:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm087',
    date: '2026-07-04',
    time: '04:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm088',
    date: '2026-07-04',
    time: '07:30',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: '',
    stage: 'Round of 32',
  },

  // ── ROUND OF 16 ──────────────────────────────────────────────
  {
    id: 'm089',
    date: '2026-07-04',
    time: '23:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm090',
    date: '2026-07-05',
    time: '03:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm091',
    date: '2026-07-06',
    time: '02:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm092',
    date: '2026-07-06',
    time: '06:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm093',
    date: '2026-07-07',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm094',
    date: '2026-07-07',
    time: '06:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm095',
    date: '2026-07-07',
    time: '22:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm096',
    date: '2026-07-08',
    time: '02:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'BC Place',
    city: 'Vancouver',
    group: '',
    stage: 'Round of 16',
  },

  // ── QUARTERFINALS ────────────────────────────────────────────
  {
    id: 'm097',
    date: '2026-07-10',
    time: '02:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm098',
    date: '2026-07-11',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm099',
    date: '2026-07-12',
    time: '03:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm100',
    date: '2026-07-12',
    time: '07:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: '',
    stage: 'Quarterfinals',
  },

  // ── SEMIFINALS ───────────────────────────────────────────────
  {
    id: 'm101',
    date: '2026-07-15',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Semifinals',
  },
  {
    id: 'm102',
    date: '2026-07-16',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: '',
    stage: 'Semifinals',
  },

  // ── THIRD PLACE PLAY-OFF ─────────────────────────────────────
  {
    id: 'm103',
    date: '2026-07-19',
    time: '03:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: '',
    stage: 'Third Place Play-off',
  },

  // ── FINAL ────────────────────────────────────────────────────
  {
    id: 'm104',
    date: '2026-07-20',
    time: '01:00',
    team1: 'TBD',
    team2: 'TBD',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: '',
    stage: '🏆 Final',
  },
];

// ═══════════════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════════════

let streamLinks = {};
let isAdminLoggedIn = false;
let currentView = 'schedule';
let selectedDate = null;
let currentMatchId = null;

// ═══════════════════════════════════════════════════════════════════
//  DATE/TIME AND FLAG HELPERS (Deterministically BDT, UTC+6)
// ═══════════════════════════════════════════════════════════════════

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

// Get TODAY's date string in BDT (YYYY-MM-DD)
function getBdtTodayStr() {
  try {
    return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Dhaka' });
  } catch (e) {
    // Fallback: manually offset UTC by +6 hours
    const bdtDate = new Date(new Date().getTime() + 6 * 60 * 60 * 1000);
    const y = bdtDate.getUTCFullYear();
    const m = String(bdtDate.getUTCMonth() + 1).padStart(2, '0');
    const d = String(bdtDate.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}

// Convert "01:00" to "1:00 AM", "23:00" to "11:00 PM"
function formatBdtTime(timeStr) {
  const [hStr, mStr] = timeStr.split(':');
  const h = parseInt(hStr, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${mStr} ${ampm}`;
}

// Format date string "2026-06-12" to "Fri, Jun 12"
function formatBdtDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dayName = DAYS[dt.getUTCDay()];
  const monthName = MONTHS[dt.getUTCMonth()];
  return `${dayName}, ${monthName} ${d}`;
}

// Format date string "2026-06-12" to "Friday, June 12, 2026"
function formatBdtDateLong(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dayName = DAYS_LONG[dt.getUTCDay()];
  const monthName = MONTHS_LONG[dt.getUTCMonth()];
  return `${dayName}, ${monthName} ${d}, ${y}`;
}

// Check if match is currently live based on current time and kickoff time
function isLive(bdtDate, bdtTime) {
  // Parse BDT date and time into a Date object representing the kickoff in UTC+6
  const kickoff = new Date(`${bdtDate}T${bdtTime}:00+06:00`);
  const end = new Date(kickoff.getTime() + 120 * 60 * 1000); // Live window: 2 hours
  const now = new Date();
  return now >= kickoff && now <= end;
}

// Resolve team flag emoji dynamically
function getTeamFlag(team) {
  if (!team) return '⚽';
  const name = team.toLowerCase();
  if (name.includes('mexico')) return '🇲🇽';
  if (name.includes('south africa')) return '🇿🇦';
  if (name.includes('south korea')) return '🇰🇷';
  if (name.includes('denmark')) return '🇩🇰';
  if (name.includes('czech')) return '🇨🇿';
  if (name.includes('ireland')) return '🇮🇪';
  if (name.includes('macedonia')) return '🇲🇰';
  if (name.includes('canada')) return '🇨🇦';
  if (name.includes('italy')) return '🇮🇹';
  if (name.includes('wales')) return '🏴󠁧󠁢󠁷󠁬󠁳󠁿';
  if (name.includes('bosnia')) return '🇧🇦';
  if (name.includes('northern ireland')) return '🇬🇧';
  if (name.includes('usa') || name.includes('united states')) return '🇺🇸';
  if (name.includes('paraguay')) return '🇵🇾';
  if (name.includes('australia')) return '🇦🇺';
  if (name.includes('turkey')) return '🇹🇷';
  if (name.includes('slovakia')) return '🇸🇰';
  if (name.includes('kosovo')) return '🇽🇰';
  if (name.includes('romania')) return '🇷🇴';
  if (name.includes('qatar')) return '🇶🇦';
  if (name.includes('switzerland')) return '🇨🇭';
  if (name.includes('brazil')) return '🇧🇷';
  if (name.includes('morocco')) return '🇲🇦';
  if (name.includes('haiti')) return '🇭🇹';
  if (name.includes('scotland')) return '🏴󠁧󠁢󠁳󠁣󠁴󠁿';
  if (name.includes('germany')) return '🇩🇪';
  if (name.includes('curaçao') || name.includes('curacao')) return '🇨🇼';
  if (name.includes('netherlands')) return '🇳🇱';
  if (name.includes('japan')) return '🇯🇵';
  if (name.includes('ivory coast')) return '🇨🇮';
  if (name.includes('ecuador')) return '🇪🇨';
  if (name.includes('ukraine')) return '🇺🇦';
  if (name.includes('poland')) return '🇵🇱';
  if (name.includes('albania')) return '🇦🇱';
  if (name.includes('sweden')) return '🇸🇪';
  if (name.includes('tunisia')) return '🇹🇳';
  if (name.includes('spain')) return '🇪🇸';
  if (name.includes('cape verde')) return '🇨🇻';
  if (name.includes('belgium')) return '🇧🇪';
  if (name.includes('egypt')) return '🇪🇬';
  if (name.includes('saudi arabia')) return '🇸🇦';
  if (name.includes('uruguay')) return '🇺🇾';
  if (name.includes('iran')) return '🇮🇷';
  if (name.includes('new zealand')) return '🇳🇿';
  if (name.includes('austria')) return '🇦🇹';
  if (name.includes('jordan')) return '🇯🇴';
  if (name.includes('france')) return '🇫🇷';
  if (name.includes('senegal')) return '🇸🇳';
  if (name.includes('iraq')) return '🇮🇶';
  if (name.includes('bolivia')) return '🇧🇴';
  if (name.includes('suriname')) return '🇸🇷';
  if (name.includes('norway')) return '🇳🇴';
  if (name.includes('argentina')) return '🇦🇷';
  if (name.includes('algeria')) return '🇩🇿';
  if (name.includes('portugal')) return '🇵🇹';
  if (name.includes('congo') || name.includes('dr congo')) return '🇨🇩';
  if (name.includes('jamaica')) return '🇯🇲';
  if (name.includes('new caledonia')) return '🇳🇨';
  if (name.includes('england')) return '🏴󠁧󠁢󠁥󠁮󠁧󠁿';
  if (name.includes('croatia')) return '🇭🇷';
  if (name.includes('ghana')) return '🇬🇭';
  if (name.includes('panama')) return '🇵🇦';
  if (name.includes('uzbekistan')) return '🇺🇿';
  if (name.includes('colombia')) return '🇨🇴';
  return '⚽';
}

// ═══════════════════════════════════════════════════════════════════
//  API INTEGRATION
// ═══════════════════════════════════════════════════════════════════

// Fetch links from Express backend database
async function loadLinks() {
  try {
    const res = await fetch('/api/links');
    const result = await res.json();
    if (result.ok && result.links) {
      streamLinks = result.links;
      renderSchedule();
    }
  } catch (err) {
    console.error('Error loading stream links from API:', err);
  }
}

// Save all links from the admin panel to the Express backend database
window.saveAllLinks = async function () {
  const inputs = document.querySelectorAll('.admin-url-input');
  const payload = {};
  inputs.forEach((input) => {
    const id = input.dataset.matchId;
    const val = input.value.trim();
    payload[id] = val; // Empty strings tell the backend to delete the link
  });

  try {
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (result.ok) {
      // Re-hydrate local cache
      for (const [id, val] of Object.entries(payload)) {
        if (val) {
          streamLinks[id] = val;
        } else {
          delete streamLinks[id];
        }
      }
      const msg = document.getElementById('admin-saved-msg');
      msg.textContent = '✅ Saved successfully!';
      msg.style.display = 'block';
      setTimeout(() => (msg.style.display = 'none'), 3000);
      renderSchedule();
    } else {
      alert('Error saving: ' + result.error);
    }
  } catch (err) {
    alert('Error saving: ' + err.message);
  }
};

// ═══════════════════════════════════════════════════════════════════
//  HELPERS & RENDERERS
// ═══════════════════════════════════════════════════════════════════

function getUniqueDates(matches) {
  const seen = new Set();
  const dates = [];
  for (const m of matches) {
    if (!seen.has(m.date)) {
      seen.add(m.date);
      dates.push(m.date);
    }
  }
  return dates.sort();
}

function getStageColor(stage) {
  if (stage.includes('Final') || stage.includes('🏆')) return '#f59e0b';
  if (stage.includes('Semi')) return '#a855f7';
  if (stage.includes('Quarter')) return '#3b82f6';
  if (stage.includes('Round of 16')) return '#06b6d4';
  if (stage.includes('Round of 32')) return '#10b981';
  return 'var(--text-muted)';
}

// ═══════════════════════════════════════════════════════════════════
//  COUNTDOWN
// ═══════════════════════════════════════════════════════════════════

function updateCountdown() {
  const now = new Date();
  const diff = TOURNAMENT_START - now;

  if (diff <= 0) {
    document.getElementById('hero-countdown').style.display = 'none';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('c-days').textContent = String(days).padStart(2, '0');
  document.getElementById('c-hours').textContent = String(hours).padStart(
    2,
    '0',
  );
  document.getElementById('c-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('c-secs').textContent = String(secs).padStart(2, '0');
}

// ═══════════════════════════════════════════════════════════════════
//  DATE FILTER BAR
// ═══════════════════════════════════════════════════════════════════

function buildDateFilter(dates) {
  const container = document.getElementById('date-filter');
  container.innerHTML = '';

  // "All" chip
  const allChip = document.createElement('button');
  allChip.className = 'date-chip' + (selectedDate === null ? ' active' : '');
  allChip.innerHTML = `<span class="date-chip-day">All</span><span class="date-chip-num">104</span><span class="date-chip-month">matches</span>`;
  allChip.onclick = () => {
    selectedDate = null;
    renderSchedule();
    buildDateFilter(dates);
  };
  container.appendChild(allChip);

  const todayStr = getBdtTodayStr();

  for (const d of dates) {
    const [y, m, dayNum] = d.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, dayNum));
    const dayName = DAYS[dt.getUTCDay()];
    const monthName = MONTHS[dt.getUTCMonth()];
    const isToday = d === todayStr;

    const chip = document.createElement('button');
    chip.className = 'date-chip' + (selectedDate === d ? ' active' : '');
    chip.dataset.date = d;
    chip.innerHTML = `
      <span class="date-chip-day">${isToday ? 'TODAY' : dayName.toUpperCase()}</span>
      <span class="date-chip-num">${dayNum}</span>
      <span class="date-chip-month">${monthName}</span>
      <div class="match-dot"></div>
    `;
    chip.onclick = () => {
      selectedDate = d;
      renderSchedule();
      buildDateFilter(dates);
      setTimeout(() => {
        const el = document.getElementById('day-' + d);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    };
    container.appendChild(chip);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  MATCH CARD RENDERER
// ═══════════════════════════════════════════════════════════════════

function createMatchCard(match) {
  const link = streamLinks[match.id] || '';
  const hasStream = link.length > 0;
  const live = isLive(match.date, match.time);
  const displayTime = formatBdtTime(match.time);
  const stageColor = getStageColor(match.stage);

  const flag1 = getTeamFlag(match.team1);
  const flag2 = getTeamFlag(match.team2);

  const card = document.createElement('div');
  card.className =
    'match-card' + (hasStream ? ' has-stream' : '') + (live ? ' is-live' : '');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute(
    'aria-label',
    `${match.team1} vs ${match.team2} – Click to watch`,
  );
  card.dataset.matchId = match.id;

  card.innerHTML = `
    <div class="card-top">
      <div class="card-stage" style="color:${stageColor};border-color:${stageColor}22">${match.stage}${match.group ? ` · ${match.group}` : ''}</div>
      <div class="card-time">
        ${live ? '<span class="live-badge">● LIVE</span>' : ''}
        ${displayTime}
      </div>
    </div>
    <div class="card-teams">
      <div class="team">
        <div class="team-flag">${flag1}</div>
        <div class="team-name">${match.team1}</div>
      </div>
      <div class="vs-divider">
        <span class="vs-text">VS</span>
      </div>
      <div class="team">
        <div class="team-flag">${flag2}</div>
        <div class="team-name">${match.team2}</div>
      </div>
    </div>
    <div class="card-bottom">
      <div class="card-venue">
        <span>📍</span>
        <span>${match.venue !== 'TBD' ? match.city : 'Venue TBD'}</span>
      </div>
      <div class="stream-indicator ${hasStream ? 'available' : 'unavailable'}">
        ${hasStream ? '▶ Watch' : '🔒 Soon'}
      </div>
    </div>
  `;

  card.addEventListener('click', () => openStreamModal(match));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openStreamModal(match);
  });

  return card;
}

// ═══════════════════════════════════════════════════════════════════
//  SCHEDULE RENDERER
// ═══════════════════════════════════════════════════════════════════

function renderSchedule() {
  const container = document.getElementById('matches-container');
  container.innerHTML = '';

  const matchesToShow = selectedDate
    ? MATCHES.filter((m) => m.date === selectedDate)
    : MATCHES;

  if (matchesToShow.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-msg">No matches on this date.</div></div>`;
    return;
  }

  // Group matches by date
  const groups = {};
  for (const m of matchesToShow) {
    if (!groups[m.date]) groups[m.date] = [];
    groups[m.date].push(m);
  }

  const sortedDates = Object.keys(groups).sort();
  const todayStr = getBdtTodayStr();

  for (const date of sortedDates) {
    const matches = groups[date];
    const label = formatBdtDateLong(date);

    const section = document.createElement('div');
    section.className = 'day-section';
    section.id = 'day-' + date;

    section.innerHTML = `
      <div class="day-header">
        <span class="day-label">${date === todayStr ? '📅 Today — ' : ''}${label}</span>
        <span class="day-match-count">${matches.length} match${matches.length !== 1 ? 'es' : ''}</span>
        <div class="day-header-line"></div>
      </div>
    `;

    const grid = document.createElement('div');
    grid.className = 'matches-grid';

    for (const match of matches) {
      grid.appendChild(createMatchCard(match));
    }

    section.appendChild(grid);
    container.appendChild(section);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  STREAM MODAL
// ═══════════════════════════════════════════════════════════════════

function openStreamModal(match) {
  currentMatchId = match.id;
  const link = streamLinks[match.id] || '';
  const displayTime = formatBdtTime(match.time);
  const displayDate = formatBdtDate(match.date);

  document.getElementById('modal-teams').textContent =
    `${match.team1} vs ${match.team2}`;
  document.getElementById('modal-meta').innerHTML = `
    <span>📅 ${displayDate}</span>
    <span>·</span>
    <span>⏰ ${displayTime} (BDT)</span>
    <span>·</span>
    <span>📍 ${match.city}</span>
    ${match.group ? `<span>·</span><span>${match.group}</span>` : ''}
  `;

  const vlcBtn = document.getElementById('vlc-btn');
  const urlBox = document.getElementById('stream-url-box');
  const urlText = document.getElementById('stream-url-text');
  const noStream = document.getElementById('no-stream-msg');
  const desc = document.getElementById('modal-desc');

  if (link) {
    const vlcUrl = makeVlcUrl(link);
    vlcBtn.href = vlcUrl;
    vlcBtn.style.display = 'flex';
    urlBox.style.display = 'flex';
    urlText.textContent = link;
    noStream.style.display = 'none';
    desc.style.display = 'block';
    desc.textContent =
      'Tap the button below to open this match in VLC Media Player';
  } else {
    vlcBtn.style.display = 'none';
    urlBox.style.display = 'none';
    noStream.style.display = 'block';
    desc.style.display = 'none';
  }

  document.getElementById('stream-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function makeVlcUrl(rawUrl) {
  if (rawUrl.startsWith('vlc://')) return rawUrl;
  // If it's a relative URL or normal HTTP/HTTPS URL, remove protocol prefix and prepend vlc://
  return 'vlc://' + rawUrl.replace(/^https?:\/\//, '');
}

function closeStreamModal() {
  document.getElementById('stream-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentMatchId = null;
}

window.copyStreamUrl = function () {
  const text = document.getElementById('stream-url-text').textContent;
  navigator.clipboard
    .writeText(text)
    .then(() => {
      const btn = document.getElementById('copy-btn');
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 2000);
    })
    .catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    });
};

// ═══════════════════════════════════════════════════════════════════
//  ADMIN PANEL
// ═══════════════════════════════════════════════════════════════════

window.adminLogin = function () {
  const pw = document.getElementById('admin-password-input').value;
  if (pw === ADMIN_PASSWORD) {
    isAdminLoggedIn = true;
    document.getElementById('admin-login-section').style.display = 'none';
    document.getElementById('admin-panel-section').style.display = 'block';
    buildAdminMatchList(MATCHES);
  } else {
    const err = document.getElementById('admin-error');
    err.style.display = 'block';
    setTimeout(() => (err.style.display = 'none'), 3000);
  }
};

window.adminLogout = function () {
  isAdminLoggedIn = false;
  document.getElementById('admin-login-section').style.display = 'block';
  document.getElementById('admin-panel-section').style.display = 'none';
  document.getElementById('admin-password-input').value = '';
  closeAdminModal();
};

function buildAdminMatchList(matches) {
  const list = document.getElementById('admin-matches-list');
  list.innerHTML = '';

  for (const m of matches) {
    const displayDate = formatBdtDate(m.date);
    const displayTime = formatBdtTime(m.time);
    const currentLink = streamLinks[m.id] || '';
    const f1 = getTeamFlag(m.team1);
    const f2 = getTeamFlag(m.team2);

    const row = document.createElement('div');
    row.className = 'admin-match-row';
    row.dataset.search =
      `${m.team1} ${m.team2} ${m.city} ${m.group} ${m.stage}`.toLowerCase();

    row.innerHTML = `
      <div class="admin-match-label">
        <span class="admin-match-name">${f1} ${m.team1} vs ${m.team2} ${f2}</span>
        <span class="admin-match-date">${displayDate} · ${displayTime}</span>
      </div>
      <input type="url" class="admin-url-input" data-match-id="${m.id}" placeholder="Paste M3U / stream URL here..." value="${currentLink}" />
    `;

    list.appendChild(row);
  }
}

window.filterAdminMatches = function () {
  const q = document.getElementById('admin-search-input').value.toLowerCase();
  const rows = document.querySelectorAll('.admin-match-row');
  rows.forEach((row) => {
    row.style.display = row.dataset.search.includes(q) ? 'flex' : 'none';
  });
};

window.exportLinks = function () {
  const data = JSON.stringify(streamLinks, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wc2026-stream-links.json';
  a.click();
  URL.revokeObjectURL(url);
};

window.importLinks = function (event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const data = JSON.parse(e.target.result);
      // We will perform a merge in payload
      const payload = { ...streamLinks, ...data };

      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.ok) {
        streamLinks = payload;
        buildAdminMatchList(MATCHES);
        renderSchedule();
        alert('✅ Stream links imported and saved to database successfully!');
      } else {
        alert('❌ Error importing to database: ' + result.error);
      }
    } catch (err) {
      alert('❌ Invalid JSON file. Please check the format.');
    }
  };
  reader.readAsText(file);
};

function openAdminModal() {
  document.getElementById('admin-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  if (isAdminLoggedIn) {
    document.getElementById('admin-login-section').style.display = 'none';
    document.getElementById('admin-panel-section').style.display = 'block';
    buildAdminMatchList(MATCHES);
  }
}

function closeAdminModal() {
  document.getElementById('admin-modal').classList.remove('open');
  document.body.style.overflow = '';
}

// ═══════════════════════════════════════════════════════════════════
//  NAV / VIEW SWITCHING
// ═══════════════════════════════════════════════════════════════════

function switchView(view) {
  currentView = view;
  document
    .querySelectorAll('.nav-tab')
    .forEach((t) => t.classList.remove('active'));

  if (view === 'schedule') {
    selectedDate = null;
    document.querySelector('[data-view="schedule"]').classList.add('active');
    document.getElementById('hero-section').style.display = 'block';
    document.getElementById('date-filter-wrapper').style.display = 'block';
    renderSchedule();
  } else if (view === 'today') {
    document.querySelector('[data-view="today"]').classList.add('active');
    document.getElementById('hero-section').style.display = 'none';
    selectedDate = getBdtTodayStr();
    document.getElementById('date-filter-wrapper').style.display = 'none';
    renderTodayView();
  }
}

function renderTodayView() {
  const container = document.getElementById('matches-container');
  container.innerHTML = '';

  const todayStr = getBdtTodayStr();
  const todayMatches = MATCHES.filter((m) => m.date === todayStr);
  const label = formatBdtDateLong(todayStr);

  const header = document.createElement('div');
  header.className = 'today-header';
  header.innerHTML = `
    <span class="today-badge">Today</span>
    <span class="today-date">${label}</span>
  `;
  container.appendChild(header);

  if (todayMatches.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `<div class="empty-state-icon">😴</div><div class="empty-state-msg">No matches today. Check the full schedule!</div>`;
    container.appendChild(empty);
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'matches-grid';
  todayMatches.forEach((m) => grid.appendChild(createMatchCard(m)));
  container.appendChild(grid);
}

// ═══════════════════════════════════════════════════════════════════
//  EVENT LISTENERS & STARTUP
// ═══════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Load links from Express DB
  loadLinks();

  // Countdown timer
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Set up date filter bar
  const dates = getUniqueDates(MATCHES);
  buildDateFilter(dates);
  renderSchedule();

  // Nav tabs
  document.querySelectorAll('.nav-tab[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view) switchView(view);
    });
  });

  // Admin buttons
  document
    .getElementById('admin-nav-btn')
    .addEventListener('click', openAdminModal);
  document
    .getElementById('admin-modal-close')
    .addEventListener('click', closeAdminModal);

  // Stream modal close
  document
    .getElementById('modal-close')
    .addEventListener('click', closeStreamModal);

  // Click outside modal overlays to close
  document.getElementById('stream-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('stream-modal'))
      closeStreamModal();
  });
  document.getElementById('admin-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('admin-modal')) closeAdminModal();
  });

  // ESC key to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeStreamModal();
      closeAdminModal();
    }
  });

  // Admin login via Enter key
  document
    .getElementById('admin-password-input')
    .addEventListener('keydown', (e) => {
      if (e.key === 'Enter') adminLogin();
    });

});
