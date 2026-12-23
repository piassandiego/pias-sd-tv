// Live Sports Scores slide. Fetches client-side from ESPN's public scoreboard
// (no API key, CORS-friendly) so this stays a static GitHub Pages site.
// Leagues: NHL, MLB, NFL, NBA, PWHL, Premier League. A league with no games
// in the look-back / look-ahead window is skipped; a failed league never
// blocks the others. If nothing usable loads, render() returns null and the
// slideshow skips the slide.
(() => {
  'use strict';
  const REFRESH_MS = 3 * 60 * 1000;
  const STALE_MS = 30 * 60 * 1000;
  const LOOKBACK_DAYS = 2;
  const LOOKAHEAD_DAYS = 6;
  const MAX_GAMES = 8;
  // site.web.api.espn.com is the CORS-friendly browser endpoint; site.api.espn.com
  // blocks some TV/headless user agents with HTTP 403 and no CORS headers.
  const ESPN = 'https://site.web.api.espn.com/apis/site/v2/sports/';
  const LEAGUES = [
    { id: 'nhl', path: 'hockey/nhl', label: 'NHL', local: ['LA', 'ANA'] },
    { id: 'mlb', path: 'baseball/mlb', label: 'MLB', local: ['SD'] },
    { id: 'nfl', path: 'football/nfl', label: 'NFL', local: ['LAC'] },
    { id: 'nba', path: 'basketball/nba', label: 'NBA', local: ['LAL', 'LAC'] },
    { id: 'pwhl', path: 'hockey/pwhl', label: 'PWHL', local: [] },
    { id: 'epl', path: 'soccer/eng.1', label: 'Premier League', local: [] },
  ];
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const laDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', {timeZone: 'America/Los_Angeles'}).format(d);
  const logo = '<img class="live-logo" src="images/pias-logo-white.png" alt="Play It Again Sports">';

  function shiftLaDate(days) {
    const [y, m, d] = laDate().split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return dt.toISOString().slice(0, 10);
  }
  function espnDay(isoDate) { return isoDate.replace(/-/g, ''); }
  function inWindow(iso) {
    if (!iso) return false;
    const day = laDate(new Date(iso));
    return day >= shiftLaDate(-LOOKBACK_DAYS) && day <= shiftLaDate(LOOKAHEAD_DAYS);
  }
  function ptWhen(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const time = d.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles'});
    const day = laDate(d);
    if (day === laDate()) return time + ' PT';
    const weekday = d.toLocaleDateString('en-US', {weekday: 'short', timeZone: 'America/Los_Angeles'});
    return weekday + ' ' + time + ' PT';
  }

  function parseEvent(event, league) {
    const comp = (event.competitions || [])[0];
    if (!comp) return null;
    const status = comp.status || event.status || {};
    const type = status.type || {};
    const sides = (comp.competitors || []).slice().sort((a, b) => (a.homeAway === 'away' ? 0 : 1) - (b.homeAway === 'away' ? 0 : 1));
    if (sides.length < 2) return null;
    const teams = sides.map(c => {
      const t = c.team || {};
      return {
        abbr: t.abbreviation || t.shortDisplayName || '',
        name: t.shortDisplayName || t.name || t.abbreviation || '',
        logo: t.logoDark || t.logo || '',
        score: c.score == null || c.score === '' ? '' : String(c.score),
        homeAway: c.homeAway,
        winner: c.winner === true,
      };
    });
    const local = teams.some(t => league.local.includes(t.abbr));
    const state = type.state || 'pre';
    const start = event.date || comp.date || comp.startDate;
    let detail = '';
    if (state === 'in') detail = type.shortDetail || status.displayClock || 'Live';
    else if (state === 'post') detail = type.shortDetail || type.detail || 'Final';
    else if (comp.timeValid === false || type.shortDetail === 'TBD') detail = 'TBD';
    else detail = ptWhen(start);
    return {
      id: String(event.id || comp.id || start + teams.map(t => t.abbr).join('')),
      league: league.id,
      start,
      day: start ? laDate(new Date(start)) : '',
      state,
      detail,
      local,
      teams,
    };
  }

  function rank(game) {
    let n = 0;
    if (game.local) n += 1000;
    if (game.state === 'in') n += 400;
    if (game.day === laDate()) n += 200;
    if (game.state === 'pre') n += 80;
    if (game.state === 'post') n += 40;
    const t = Date.parse(game.start) || 0;
    // Prefer sooner upcoming games and more recent finals.
    n += game.state === 'post' ? t / 1e13 : -t / 1e13;
    return n;
  }

  async function fetchJson(url) {
    const res = await fetch(url, {cache: 'no-store'});
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }

  async function loadLeague(league) {
    const days = [shiftLaDate(-2), shiftLaDate(-1), shiftLaDate(0), shiftLaDate(1)];
    const urls = [ESPN + league.path + '/scoreboard'].concat(days.map(d => ESPN + league.path + '/scoreboard?dates=' + espnDay(d)));
    const seen = new Set();
    const games = [];
    let anyOk = false;
    await Promise.all(urls.map(async url => {
      try {
        const data = await fetchJson(url);
        anyOk = true;
        (data.events || []).forEach(event => {
          const game = parseEvent(event, league);
          if (!game || seen.has(game.id) || !inWindow(game.start)) return;
          seen.add(game.id);
          games.push(game);
        });
      } catch (_) { /* one date or the default slate can fail without dropping the league */ }
    }));
    if (!anyOk) throw new Error(league.id);
    games.sort((a, b) => rank(b) - rank(a));
    return games.slice(0, MAX_GAMES);
  }

  let cache = {at: 0, leagues: []};
  let inflight = null;

  function activeFrom(leagues) {
    return (leagues || []).filter(l => l.games && l.games.length);
  }

  async function refresh() {
    if (inflight) return inflight;
    inflight = (async () => {
      const results = await Promise.all(LEAGUES.map(async league => {
        try {
          const games = await loadLeague(league);
          return {id: league.id, label: league.label, games, ok: true};
        } catch (_) {
          return {id: league.id, label: league.label, games: [], ok: false};
        }
      }));
      const usable = results.filter(r => r.ok);
      if (usable.length) cache = {at: Date.now(), leagues: results};
      return cache;
    })().finally(() => { inflight = null; });
    return inflight;
  }

  function nextLeague(active) {
    let i = 0;
    try { i = Number(localStorage.getItem('tv-scores-i') || 0); } catch (_) {}
    const league = active[i % active.length];
    try { localStorage.setItem('tv-scores-i', String(i + 1)); } catch (_) {}
    return league;
  }

  function card(game) {
    const live = game.state === 'in';
    const rows = game.teams.map(t => {
      const lose = game.state === 'post' && game.teams.some(x => x.winner) && !t.winner;
      return `<div class="sc-row${lose ? ' lose' : ''}${t.winner ? ' win' : ''}">
        ${t.logo ? `<img src="${esc(t.logo)}" alt="">` : '<span class="sc-logo-fallback"></span>'}
        <b>${esc(t.abbr)}</b><span class="sc-name">${esc(t.name)}</span>
        <span class="sc-score">${game.state === 'pre' ? '' : esc(t.score)}</span></div>`;
    }).join('');
    return `<article class="sc-card${live ? ' is-live' : ''}${game.local ? ' is-local' : ''}">
      <div class="sc-status${live ? ' live' : ''}">${live ? '<i></i>' : ''}${esc(game.detail)}</div>${rows}</article>`;
  }

  function boardHtml(league, updatedAt) {
    const games = league.games || [];
    if (!games.length) return null;
    const liveCount = games.filter(g => g.state === 'in').length;
    const updated = new Date(updatedAt).toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles'});
    const kicker = liveCount ? 'Live Scores' : 'Sports Scores';
    return `<header class="live-head"><div><div class="live-kicker">${esc(kicker)}</div>
      <h1>${esc(league.label)}</h1></div><div class="sc-head-right">${logo}
      <div class="live-updated">Updated ${esc(updated)} PT</div></div></header>
      <div class="sc-grid sc-n${Math.min(games.length, MAX_GAMES)}">${games.map(card).join('')}</div>
      <footer class="live-src">Scores from ESPN · Times in Pacific Time${liveCount ? ' · ' + liveCount + ' live now' : ''}</footer>`;
  }

  async function html() {
    const now = Date.now();
    if (cache.at && now - cache.at <= STALE_MS) {
      if (now - cache.at > REFRESH_MS) refresh().catch(() => {});
    } else {
      try { await Promise.race([refresh(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 8000))]); }
      catch (_) { /* skip below if nothing usable arrived */ }
    }
    if (!cache.at || Date.now() - cache.at > STALE_MS) return null;
    const active = activeFrom(cache.leagues);
    if (!active.length) return null;
    return boardHtml(nextLeague(active), cache.at);
  }

  refresh();
  setInterval(() => { refresh().catch(() => {}); }, REFRESH_MS);

  window.TV_SCORES = { refresh, html, snapshot: () => cache };
})();
