// ═══════════════════════════════════════════════════════════════════
//  FIFA WORLD CUP 2026 – Schedule App
//  All times in Bangladesh Time (BDT, UTC+6)
// ═══════════════════════════════════════════════════════════════════

// Fixed live stream URL for all matches
const STREAM_URL = 'https://himelhimuishere.pages.dev/fwc2k26.m3u8';

// First match: June 12, 2026 at 1:00 AM BDT.
// BDT = UTC+6, so June 12, 1:00 AM BDT is equivalent to June 11, 7:00 PM (19:00:00) UTC.
const TOURNAMENT_START = new Date('2026-06-11T19:00:00Z');

// ═══════════════════════════════════════════════════════════════════
//  MATCH DATA – All times in BDT (Bangladesh Time)
// ═══════════════════════════════════════════════════════════════════

const MATCHES = [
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
    team1: 'Korea Republic',
    team2: 'Czechia',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm003',
    date: '2026-06-13',
    time: '01:00',
    team1: 'Canada',
    team2: 'Bosnia and Herzegovina',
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
    date: '2026-06-14',
    time: '10:00',
    team1: 'Australia',
    team2: 'Türkiye',
    venue: 'BC Place',
    city: 'Vancouver',
    group: 'Group D',
    stage: 'Group Stage',
  },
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
    team1: "Côte d'Ivoire",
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
    team1: 'Sweden',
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
    team2: 'Cabo Verde',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group H',
    stage: 'Group Stage',
  },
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
    team1: 'IR Iran',
    team2: 'New Zealand',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: 'Group G',
    stage: 'Group Stage',
  },
  {
    id: 'm017',
    date: '2026-06-17',
    time: '10:00',
    team1: 'Austria',
    team2: 'Jordan',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group J',
    stage: 'Group Stage',
  },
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
    team1: 'Iraq',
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
    team2: 'Congo DR',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group K',
    stage: 'Group Stage',
  },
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
    team1: 'Czechia',
    team2: 'South Africa',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm026',
    date: '2026-06-19',
    time: '01:00',
    team1: 'Switzerland',
    team2: 'Bosnia and Herzegovina',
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
    team2: 'Korea Republic',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm029',
    date: '2026-06-20',
    time: '10:00',
    team1: 'Türkiye',
    team2: 'Paraguay',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: 'Group D',
    stage: 'Group Stage',
  },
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
    date: '2026-06-21',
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
    team2: 'Sweden',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm035',
    date: '2026-06-21',
    time: '02:00',
    team1: 'Germany',
    team2: "Côte d'Ivoire",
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
  {
    id: 'm038',
    date: '2026-06-22',
    time: '01:00',
    team1: 'Belgium',
    team2: 'IR Iran',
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
    team2: 'Cabo Verde',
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
  {
    id: 'm042',
    date: '2026-06-23',
    time: '03:00',
    team1: 'France',
    team2: 'Iraq',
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
    team2: 'Congo DR',
    venue: 'Estadio Akron',
    city: 'Guadalajara',
    group: 'Group K',
    stage: 'Group Stage',
  },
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
    team1: 'Bosnia and Herzegovina',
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
    team2: 'Korea Republic',
    venue: 'Estadio BBVA',
    city: 'Monterrey',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm054',
    date: '2026-06-25',
    time: '07:00',
    team1: 'Czechia',
    team2: 'Mexico',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: 'Group A',
    stage: 'Group Stage',
  },
  {
    id: 'm055',
    date: '2026-06-26',
    time: '02:00',
    team1: 'Curaçao',
    team2: "Côte d'Ivoire",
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
    team2: 'Sweden',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: 'Group F',
    stage: 'Group Stage',
  },
  {
    id: 'm059',
    date: '2026-06-26',
    time: '08:00',
    team1: 'Türkiye',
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
    team2: 'Iraq',
    venue: 'BMO Field',
    city: 'Toronto',
    group: 'Group I',
    stage: 'Group Stage',
  },
  {
    id: 'm063',
    date: '2026-06-27',
    time: '06:00',
    team1: 'Cabo Verde',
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
    team2: 'IR Iran',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: 'Group G',
    stage: 'Group Stage',
  },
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
    team1: 'Congo DR',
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
  {
    id: 'm073',
    date: '2026-06-29',
    time: '01:00',
    team1: 'Group A runners-up',
    team2: 'Group B runners-up',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm074',
    date: '2026-06-30',
    time: '02:30',
    team1: 'Group E winners',
    team2: 'Group A/B/C/D/F third place',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm076',
    date: '2026-06-29',
    time: '23:00',
    team1: 'Group C winners',
    team2: 'Group F runners-up',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm075',
    date: '2026-06-30',
    time: '07:00',
    team1: 'Group F winners',
    team2: 'Group C runners-up',
    venue: 'Estadio BBVA',
    city: 'Monterrey',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm078',
    date: '2026-06-30',
    time: '23:00',
    team1: 'Group E runners-up',
    team2: 'Group I runners-up',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm077',
    date: '2026-07-01',
    time: '03:00',
    team1: 'Group I winners',
    team2: 'Group C/D/F/G/H third place',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm079',
    date: '2026-07-01',
    time: '07:00',
    team1: 'Group A winners',
    team2: 'Group C/E/F/H/I third place',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm080',
    date: '2026-07-01',
    time: '22:00',
    team1: 'Group L winners',
    team2: 'Group E/H/I/J/K third place',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm082',
    date: '2026-07-02',
    time: '02:00',
    team1: 'Group G winners',
    team2: 'Group A/E/H/I/J third place',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm081',
    date: '2026-07-02',
    time: '06:00',
    team1: 'Group D winners',
    team2: 'Group B/E/F/I/J third place',
    venue: "Levi's Stadium",
    city: 'San Francisco',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm084',
    date: '2026-07-03',
    time: '01:00',
    team1: 'Group H winners',
    team2: 'Group J runners-up',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm083',
    date: '2026-07-03',
    time: '05:00',
    team1: 'Group K runners-up',
    team2: 'Group L runners-up',
    venue: 'BMO Field',
    city: 'Toronto',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm085',
    date: '2026-07-03',
    time: '09:00',
    team1: 'Group B winners',
    team2: 'Group E/F/G/I/J third place',
    venue: 'BC Place',
    city: 'Vancouver',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm088',
    date: '2026-07-04',
    time: '00:00',
    team1: 'Group D runners-up',
    team2: 'Group G runners-up',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm086',
    date: '2026-07-04',
    time: '04:00',
    team1: 'Group J winners',
    team2: 'Group H runners-up',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm087',
    date: '2026-07-04',
    time: '07:30',
    team1: 'Group K winners',
    team2: 'Group D/E/I/J/L third place',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: '',
    stage: 'Round of 32',
  },
  {
    id: 'm090',
    date: '2026-07-04',
    time: '23:00',
    team1: 'Winner Match 73',
    team2: 'Winner Match 75',
    venue: 'NRG Stadium',
    city: 'Houston',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm089',
    date: '2026-07-05',
    time: '03:00',
    team1: 'Winner Match 74',
    team2: 'Winner Match 77',
    venue: 'Lincoln Financial Field',
    city: 'Philadelphia',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm091',
    date: '2026-07-06',
    time: '02:00',
    team1: 'Winner Match 76',
    team2: 'Winner Match 78',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm092',
    date: '2026-07-06',
    time: '06:00',
    team1: 'Winner Match 79',
    team2: 'Winner Match 80',
    venue: 'Estadio Azteca',
    city: 'Mexico City',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm093',
    date: '2026-07-07',
    time: '01:00',
    team1: 'Winner Match 83',
    team2: 'Winner Match 84',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm094',
    date: '2026-07-07',
    time: '06:00',
    team1: 'Winner Match 81',
    team2: 'Winner Match 82',
    venue: 'Lumen Field',
    city: 'Seattle',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm095',
    date: '2026-07-07',
    time: '22:00',
    team1: 'Winner Match 86',
    team2: 'Winner Match 88',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm096',
    date: '2026-07-08',
    time: '02:00',
    team1: 'Winner Match 85',
    team2: 'Winner Match 87',
    venue: 'BC Place',
    city: 'Vancouver',
    group: '',
    stage: 'Round of 16',
  },
  {
    id: 'm097',
    date: '2026-07-10',
    time: '02:00',
    team1: 'Winner Match 89',
    team2: 'Winner Match 90',
    venue: 'Gillette Stadium',
    city: 'Boston',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm098',
    date: '2026-07-11',
    time: '01:00',
    team1: 'Winner Match 93',
    team2: 'Winner Match 94',
    venue: 'SoFi Stadium',
    city: 'Los Angeles',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm099',
    date: '2026-07-12',
    time: '03:00',
    team1: 'Winner Match 91',
    team2: 'Winner Match 92',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm100',
    date: '2026-07-12',
    time: '07:00',
    team1: 'Winner Match 95',
    team2: 'Winner Match 96',
    venue: 'Arrowhead Stadium',
    city: 'Kansas City',
    group: '',
    stage: 'Quarterfinals',
  },
  {
    id: 'm101',
    date: '2026-07-15',
    time: '01:00',
    team1: 'Winner Match 97',
    team2: 'Winner Match 98',
    venue: 'AT&T Stadium',
    city: 'Dallas',
    group: '',
    stage: 'Semifinals',
  },
  {
    id: 'm102',
    date: '2026-07-16',
    time: '01:00',
    team1: 'Winner Match 99',
    team2: 'Winner Match 100',
    venue: 'Mercedes-Benz Stadium',
    city: 'Atlanta',
    group: '',
    stage: 'Semifinals',
  },
  {
    id: 'm103',
    date: '2026-07-19',
    time: '03:00',
    team1: 'Runner-up Match 101',
    team2: 'Runner-up Match 102',
    venue: 'Hard Rock Stadium',
    city: 'Miami',
    group: '',
    stage: 'Third Place Play-off',
  },
  {
    id: 'm104',
    date: '2026-07-20',
    time: '01:00',
    team1: 'Winner Match 101',
    team2: 'Winner Match 102',
    venue: 'MetLife Stadium',
    city: 'New York–New Jersey',
    group: '',
    stage: '🏆 Final',
  },
];

// ═══════════════════════════════════════════════════════════════════
//  FIX: CHRONOLOGICAL SORTING
// ═══════════════════════════════════════════════════════════════════

// Sort all matches globally so the UI renders chronologically
MATCHES.sort((a, b) => {
  const datetimeA = `${a.date}T${a.time}`;
  const datetimeB = `${b.date}T${b.time}`;
  return datetimeA.localeCompare(datetimeB);
});

// ═══════════════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════════════

let currentView = 'schedule';
let selectedDate = null;
let hlsInstance = null;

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

// Check if the match has concluded (past its 90-minute broadcast window)
function isMatchOver(bdtDate, bdtTime) {
  // Construct the exact BDT kickoff timestamp
  const kickoffStr = `${bdtDate}T${bdtTime}:00+06:00`;
  const kickoffMs = new Date(kickoffStr).getTime();

  // Get current exact time
  const nowMs = new Date().getTime();

  // Is current time >= kickoff + 90 minutes?
  return nowMs >= kickoffMs + 90 * 60000;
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
  const live = isLive(match.date, match.time);
  const displayTime = formatBdtTime(match.time);
  const stageColor = getStageColor(match.stage);

  const flag1 = getTeamFlag(match.team1);
  const flag2 = getTeamFlag(match.team2);

  // TEMPORAL CHECK: Evaluate match status based on time and date
  const todayStr = getBdtTodayStr();
  const isFutureMatch = match.date > todayStr;
  const isOver = isMatchOver(match.date, match.time);
  const isActionable = !isOver && !isFutureMatch;

  const card = document.createElement('div');

  // Only add interactive classes if it is actionable
  card.className =
    'match-card' +
    (isActionable ? ' has-stream' : '') +
    (live ? ' is-live' : '');

  if (isActionable) {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute(
      'aria-label',
      `${match.team1} vs ${match.team2} – Click to watch`,
    );
  } else {
    card.style.cursor = 'default';
  }
  card.dataset.matchId = match.id;

  let indicatorHtml = '';
  if (isOver) {
    indicatorHtml = `<div class="stream-indicator" style="color: var(--text-muted); opacity: 0.6;">Event Ended</div>`;
  } else if (isFutureMatch) {
    indicatorHtml = `<div class="stream-indicator upcoming" style="color: var(--gold); border: 1px solid var(--border-gold); background: rgba(245, 197, 24, 0.1);">Upcoming</div>`;
  } else {
    indicatorHtml = `<div class="stream-indicator available">▶ Watch Live</div>`;
  }

  card.innerHTML = `
    <div class="card-top">
      <div class="card-stage" style="color:${stageColor};border-color:${stageColor}22">${match.stage}${match.group ? ` · ${match.group}` : ''}</div>
      <div class="card-time">
        ${live ? '<span class="live-badge">● LIVE</span>' : ''}
        ${isOver ? '<span style="color: var(--text-muted);">FT</span>' : displayTime}
      </div>
    </div>
    <div class="card-teams">
      <div class="team">
        <div class="team-flag">${flag1}</div>
        <div class="team-name">${match.team1}</div>
      </div>
      <div class="vs-divider">
        ${
          match.score1 !== undefined && match.score2 !== undefined
            ? `<span class="match-score">${match.score1} - ${match.score2}</span>`
            : `<span class="vs-text">VS</span>`
        }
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
      ${indicatorHtml}
    </div>
  `;

  // Only bind memory-consuming event listeners if the match is actionable
  if (isActionable) {
    card.addEventListener('click', () => openStreamModal(match));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openStreamModal(match);
    });
  }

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
//  STREAM MODAL  (inline HLS player)
// ═══════════════════════════════════════════════════════════════════

function openStreamModal(match) {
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

  // Show URL in box
  document.getElementById('stream-url-text').textContent = STREAM_URL;
  // Set fallback link
  const openLink = document.getElementById('open-stream-link');
  if (openLink) openLink.href = STREAM_URL;

  // Boot HLS player
  const video = document.getElementById('live-player');
  const loading = document.getElementById('player-loading');
  const errEl = document.getElementById('player-error');

  // Destroy any previous hls instance
  if (hlsInstance) {
    hlsInstance.destroy();
    hlsInstance = null;
  }

  loading.style.display = 'flex';
  errEl.style.display = 'none';
  video.style.display = 'none';

  if (Hls.isSupported()) {
    let triedProxy = false;

    const initHls = (sourceUrl, useProxy) => {
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }

      const hlsConfig = {
        enableWorker: true,
        lowLatencyMode: true,
      };

      if (useProxy) {
        hlsConfig.xhrSetup = function (xhr, url) {
          if (!url.startsWith('/proxy?url=')) {
            xhr.open('GET', '/proxy?url=' + encodeURIComponent(url), true);
          }
        };
      }

      hlsInstance = new Hls(hlsConfig);
      hlsInstance.loadSource(sourceUrl);
      hlsInstance.attachMedia(video);

      hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
        loading.style.display = 'none';
        video.style.display = 'block';
        video.play().catch(() => {});
      });

      hlsInstance.on(Hls.Events.ERROR, (event, data) => {
        console.warn('[HLS error]', data);
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK && !triedProxy) {
            console.log(
              'Network/CORS error loading stream directly. Retrying with local proxy...',
            );
            triedProxy = true;
            initHls(STREAM_URL, true);
          } else {
            loading.style.display = 'none';
            errEl.style.display = 'flex';
          }
        }
      });
    };

    // Load direct by default
    initHls(STREAM_URL, false);
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    // Native HLS (Safari / iOS)
    video.src = STREAM_URL;
    video.addEventListener(
      'loadedmetadata',
      () => {
        loading.style.display = 'none';
        video.style.display = 'block';
        video.play().catch(() => {});
      },
      { once: true },
    );
    video.addEventListener(
      'error',
      () => {
        loading.style.display = 'none';
        errEl.style.display = 'flex';
      },
      { once: true },
    );
  } else {
    loading.style.display = 'none';
    errEl.style.display = 'flex';
  }

  document.getElementById('stream-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeStreamModal() {
  // Stop and clean up player
  const video = document.getElementById('live-player');
  video.pause();
  if (hlsInstance) {
    hlsInstance.destroy();
    hlsInstance = null;
  }
  video.src = '';
  video.style.display = 'none';
  document.getElementById('player-loading').style.display = 'flex';
  document.getElementById('player-error').style.display = 'none';

  document.getElementById('stream-modal').classList.remove('open');
  document.body.style.overflow = '';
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
//  FETCH ESPN SCORES
// ═══════════════════════════════════════════════════════════════════

const ESPN_TEAM_MAP = {
  'Korea Republic': 'South Korea',
  'Bosnia and Herzegovina': 'Bosnia-Herzegovina',
  USA: 'United States',
  'Cabo Verde': 'Cape Verde',
  'IR Iran': 'Iran',
  "Côte d'Ivoire": 'Ivory Coast',
};

function normalizeTeamName(name) {
  return ESPN_TEAM_MAP[name] || name;
}

async function fetchMatchScores() {
  try {
    const todayStr = getBdtTodayStr().replace(/-/g, '');
    const res = await fetch(
      `https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard?dates=20260611-${todayStr}&limit=200`,
    );
    const data = await res.json();

    const scoreMap = {};
    data.events.forEach((event) => {
      if (event.status.type.completed) {
        const comp = event.competitions[0];
        const teamA = comp.competitors[0].team.displayName;
        const scoreA = comp.competitors[0].score;
        const teamB = comp.competitors[1].team.displayName;
        const scoreB = comp.competitors[1].score;

        const key = [teamA, teamB].sort().join('::');
        scoreMap[key] = {
          [teamA]: scoreA,
          [teamB]: scoreB,
        };
      }
    });

    let updated = false;
    MATCHES.forEach((match) => {
      if (isMatchOver(match.date, match.time)) {
        const norm1 = normalizeTeamName(match.team1);
        const norm2 = normalizeTeamName(match.team2);
        const key = [norm1, norm2].sort().join('::');

        if (scoreMap[key]) {
          match.score1 = scoreMap[key][norm1];
          match.score2 = scoreMap[key][norm2];
          updated = true;
        }
      }
    });

    if (updated) {
      if (currentView === 'schedule') {
        renderSchedule();
      } else if (currentView === 'today') {
        renderTodayView();
      }
    }
  } catch (err) {
    console.error('Failed to fetch match scores:', err);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  EVENT LISTENERS & STARTUP
// ═══════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Countdown timer
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Set up date filter bar
  const dates = getUniqueDates(MATCHES);
  buildDateFilter(dates);
  renderSchedule();

  // Fetch scores asynchronously so it doesn't block UI
  fetchMatchScores();

  // Nav tabs
  document.querySelectorAll('.nav-tab[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view) switchView(view);
    });
  });

  // Stream modal close
  document
    .getElementById('modal-close')
    .addEventListener('click', closeStreamModal);

  // Click outside modal overlay to close
  document.getElementById('stream-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('stream-modal'))
      closeStreamModal();
  });

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeStreamModal();
  });
});
