import { readFile, writeFile, mkdir } from 'node:fs/promises';

const RA_USER = process.env.RA_USER;
const RA_KEY = process.env.RA_API_KEY;
const YT_HANDLE = process.env.YT_HANDLE;
const OUT = 'data/status.json';
const RA_BASE = 'https://retroachievements.org/API';
const RA_MEDIA = 'https://media.retroachievements.org';

if (!RA_KEY) {
  console.error('RA_API_KEY não definida (crie o secret no GitHub: Settings > Secrets and variables > Actions).');
  process.exit(1);
}

if (!RA_USER) {
  console.error('RA_USER não definido (configure a variável ou secret no GitHub Actions).');
  process.exit(1);
}

let prev = {};
try {
  prev = JSON.parse(await readFile(OUT, 'utf8'));
} catch {}

async function ra(endpoint, params = {}) {
  const url = new URL(`${RA_BASE}/${endpoint}.php`);
  url.searchParams.set('y', RA_KEY);
  url.searchParams.set('u', RA_USER);
  if (RA_USER && !('t' in params)) {
    url.searchParams.set('t', RA_USER);
  }
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }
  const res = await fetch(url, { headers: { 'User-Agent': 'cowbas-hub-updater' } });
  if (!res.ok) throw new Error(`${endpoint}: HTTP ${res.status}`);
  return res.json();
}

const media = (p) => (p ? (p.startsWith('http') ? p : `${RA_MEDIA}${p.startsWith('/') ? '' : '/'}${p}`) : '');
const num = (n) => Number(n || 0).toLocaleString('pt-BR');

/* RetroAchievements */
async function fetchRA() {
  const out = { ...(prev.ra || {}) };
  const errors = [];

  // Perfil: pontos e avatar
  try {
    const p = await ra('API_GetUserProfile');
    out.points = num(p.TotalPoints);
    out.softcorePoints = num(p.TotalSoftcorePoints);
    out.truePoints = num(p.TotalTruePoints);
    out.avatar = media(p.UserPic);
  } catch (e) {
    errors.push(e.message);
  }

  // Progresso: masterizados e zerados
  try {
    const c = await ra('API_GetUserCompletionProgress', { c: 500, o: 0 });
    const list = c.Results || [];
    let mastered = 0;
    let beaten = 0;
    for (const g of list) {
      const k = g.HighestAwardKind;
      if (k === 'mastered' || k === 'completed') mastered++;
      else if (k === 'beaten-hardcore' || k === 'beaten-softcore') beaten++;
    }
    out.mastered = String(mastered);
    out.beaten = String(beaten);
  } catch (e) {
    errors.push(e.message);
  }

  // Últimos 3 jogos jogados
  try {
    const games = await ra('API_GetUserRecentlyPlayedGames', { c: 3 });
    out.recentGames = (games || []).slice(0, 3).map((g) => ({
      id: g.GameID,
      title: g.Title,
      console: g.ConsoleName,
      cover: media(g.ImageIcon),
      achievements: g.NumPossibleAchievements,
      unlocked: g.NumAchieved,
      points: g.ScoreAchieved,
      lastPlayed: g.LastPlayed,
      url: `https://retroachievements.org/game/${g.GameID}`
    }));
  } catch (e) {
    errors.push(e.message);
  }

  // Últimas 4 conquistas
  try {
    const ach = await ra('API_GetUserRecentAchievements', { m: 525600 });
    out.recentAchievements = (ach || [])
      .sort((a, b) => String(b.Date).localeCompare(String(a.Date)))
      .slice(0, 4)
      .map((a) => ({
        title: a.Title,
        description: a.Description,
        points: a.Points,
        game: a.GameTitle,
        console: a.ConsoleName,
        badge: media(a.BadgeURL),
        date: a.Date,
        hardcore: !!a.HardcoreMode,
        url: `https://retroachievements.org/achievement/${a.AchievementID}`
      }));
  } catch (e) {
    errors.push(e.message);
  }

  errors.forEach((m) => console.warn('RA aviso:', m));
  return out;
}

/* YouTube: está em live? */
async function fetchLive() {
  if (!YT_HANDLE) {
    console.warn('YouTube aviso: YT_HANDLE não definido (mantendo status anterior)');
    return prev.live || { isLive: false, videoUrl: '', checkedAt: new Date().toISOString() };
  }

  const normalizedHandle = YT_HANDLE.startsWith('@') ? YT_HANDLE : `@${YT_HANDLE}`;

  try {
    const res = await fetch(`https://www.youtube.com/${normalizedHandle}/live`, {
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
        'Accept-Language': 'pt-BR,pt;q=0.9',
        Cookie: 'CONSENT=YES+1; SOCS=CAI'
      }
    });
    if (!res.ok) throw new Error(`YouTube HTTP ${res.status}`);
    const html = await res.text();

    const live = /"isLiveNow"\s*:\s*true/.test(html);
    const idMatch = html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/);
    return {
      isLive: live,
      videoUrl: live && idMatch ? `https://www.youtube.com/watch?v=${idMatch[1]}` : '',
      checkedAt: new Date().toISOString()
    };
  } catch (e) {
    console.warn('YouTube aviso:', e.message, '(mantendo status anterior)');
    return prev.live || { isLive: false, videoUrl: '', checkedAt: new Date().toISOString() };
  }
}

const [raData, live] = await Promise.all([fetchRA(), fetchLive()]);
const status = { updatedAt: new Date().toISOString(), live, ra: raData };

await mkdir('data', { recursive: true });
await writeFile(OUT, JSON.stringify(status, null, 2) + '\n');
console.log(`OK: live=${live.isLive} | pontos=${raData.points} | masterizados=${raData.mastered} | zerados=${raData.beaten}`);
