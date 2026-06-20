const fs = require('fs');

const data = fs.readFileSync('app.js', 'utf8');

// evaluate everything up to fetchMatchScores just to get variables and MATCHES
// wait, we can just extract MATCHES, isMatchOver, and normalizeTeamName

const matchRegex = /team1:\s*'([^']+)',\s*team2:\s*'([^']+)',\s*date:\s*'([^']+)',\s*time:\s*'([^']+)'/g;
let matchInfo;
const MATCHES = [];
while ((matchInfo = matchRegex.exec(data)) !== null) {
  MATCHES.push({
    team1: matchInfo[1],
    team2: matchInfo[2],
    date: matchInfo[3],
    time: matchInfo[4]
  });
}

function isMatchOver(bdtDate, bdtTime) {
  const kickoffStr = `${bdtDate}T${bdtTime}:00+06:00`;
  const kickoffMs = new Date(kickoffStr).getTime();
  const nowMs = new Date().getTime();
  return nowMs >= kickoffMs + 90 * 60000;
}

const ESPN_TEAM_MAP = {
  'Korea Republic': 'South Korea',
  'Bosnia and Herzegovina': 'Bosnia-Herzegovina',
  'USA': 'United States',
  'Cabo Verde': 'Cape Verde',
  'IR Iran': 'Iran',
  "Côte d'Ivoire": 'Ivory Coast'
};

function normalizeTeamName(name) {
  return ESPN_TEAM_MAP[name] || name;
}

function getBdtTodayStr() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
}

async function fetchMatchScores() {
    const todayStr = getBdtTodayStr().replace(/-/g, '');
    console.log("Fetching for:", `20260611-${todayStr}`);
    const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard?dates=20260611-${todayStr}&limit=200`);
    const data = await res.json();
    
    const scoreMap = {};
    data.events.forEach(event => {
      if (event.status.type.completed) {
        const comp = event.competitions[0];
        const teamA = comp.competitors[0].team.displayName;
        const scoreA = comp.competitors[0].score;
        const teamB = comp.competitors[1].team.displayName;
        const scoreB = comp.competitors[1].score;
        
        const key = [teamA, teamB].sort().join('::');
        scoreMap[key] = {
          [teamA]: scoreA,
          [teamB]: scoreB
        };
      }
    });

    console.log("Score Map Keys:", Object.keys(scoreMap));

    let updated = false;
    MATCHES.forEach(match => {
      if (isMatchOver(match.date, match.time)) {
        const norm1 = normalizeTeamName(match.team1);
        const norm2 = normalizeTeamName(match.team2);
        const key = [norm1, norm2].sort().join('::');
        
        if (scoreMap[key]) {
          match.score1 = scoreMap[key][norm1];
          match.score2 = scoreMap[key][norm2];
          updated = true;
          console.log(`Updated ${match.team1} vs ${match.team2}: ${match.score1} - ${match.score2}`);
        } else {
            console.log(`Missing score for key: ${key}`);
        }
      }
    });

    console.log("Updated matches?", updated);
}

fetchMatchScores();
