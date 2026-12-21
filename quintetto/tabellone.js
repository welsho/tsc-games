/* TSC GAMES · IL TABELLONE DELLA LIVE — per ogni ruolo già giocato, tutte le sfide del TSCFUFU in live:
   voti della chat, scelte del club, chi è passato, il percorso del campione e la proiezione della chat. Solo lettura. */
(async () => {
  'use strict';
  const T = window.TSCQ, Q = T.Q, esc = T.esc, $ = s => document.querySelector(s);
  await T.carica();
  $('#social').innerHTML = T.social(); T.video();

  const TURNI = { 64: 'TRENTADUESIMI', 32: 'SEDICESIMI', 16: 'OTTAVI', 8: 'QUARTI', 4: 'SEMIFINALI', 2: 'FINALE' };
  const CLUB = ['LORENZO', 'PROF', 'EDITOR', 'PASQUALE'];
  const giocati = Q.ruoli.filter(r => T.risultato(r.id) && T.dati(r.id));
  const qs = new URLSearchParams(location.search);
  let R = giocati.find(r => r.id === qs.get('ruolo')) || giocati[0], turno = null;
  let vista = qs.get('vista') === 'community' ? 'community' : 'live', ordina = null;      // vista: la live o i tabelloni giocati sul sito

  if (!R) { $('#tcorpo').innerHTML = '<p class="vsub lime">IL PRIMO TABELLONE ARRIVA DOPO LA PRIMA LIVE</p>'; return; }

  function ruoli() {
    $('#truoli').innerHTML = Q.ruoli.map(r => { const ok = giocati.includes(r); return `<button class="tchip${r === R ? ' on' : ''}" ${ok ? `data-r="${r.id}"` : 'disabled'}>${esc(r.nome)}</button>`; }).join('');
    $('#truoli').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { R = giocati.find(r => r.id === b.dataset.r); turno = null; ordina = null; indirizzo(); disegna(); });
    $('#tviste').innerHTML = [['live', 'LA LIVE'], ['community', 'LA COMMUNITY']].map(([v, t]) => `<button class="tchip${v === vista ? ' on' : ''}" data-v="${v}">${t}</button>`).join('');
    $('#tviste').querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vista = b.dataset.v; indirizzo(); disegna(); });
    $('#ttitolo').textContent = vista === 'community' ? 'IL TABELLONE DELLA COMMUNITY' : 'IL TABELLONE DELLA LIVE';
  }
  const indirizzo = () => history.replaceState(null, '', '?ruolo=' + R.id + (vista === 'community' ? '&vista=community' : ''));

  /* Il tabellone della community: ogni tabellone giocato sul sito a voto aperto (uno per dispositivo). Il sorteggio cambia per ognuno,
     quindi non ci sono sfide fisse: per ogni giocatore si vede in quanti tabelloni è arrivato a ogni fase, dai sedicesimi al titolo. */
  const FASI = { 32: ['32', 'SEDICESIMI'], 16: ['16', 'OTTAVI'], 8: ['8', 'QUARTI'], 4: ['SEMI', 'SEMIFINALI'], 2: ['FIN.', 'FINALE'], 1: ['VINCE', 'CAMPIONE'] };
  function disegnaCommunity(c) {
    const tc = T.tabelloneCommunity(R.id), d = T.dati(R.id), N = d.giocatori.length, NR = tc.turni, gioca = 'vota.html?ruolo=' + encodeURIComponent(R.id);
    const sv = T.statoVoto(R.id), tit = esc(d.titolo ? d.titolo + ' ' + (d.titolo2 || '') : R.nome);
    if (!tc.n) {
      const v = document.createElement('div'); v.className = 'tproi tcvuoto';
      v.innerHTML = `<h3 class="lime">${tit}</h3><p>Ancora nessun tabellone giocato sul sito per questo ruolo.${sv.aperto ? ' Gioca il TSCFUFU: il tuo tabellone entra qui, con le percentuali di ogni fase.' : ''}</p><a class="t4go" href="${gioca}">▶ GIOCA IL TSCFUFU</a>`;
      c.appendChild(v); return;
    }
    if (ordina == null) ordina = NR - 1;
    const righe = tc.righe.slice().sort((x, y) => { for (let k = ordina; k < NR; k++) if (y.perc[k] !== x.perc[k]) return y.perc[k] - x.perc[k]; for (let k = ordina - 1; k >= 0; k--) if (y.perc[k] !== x.perc[k]) return y.perc[k] - x.perc[k]; return 0; });
    const primo = tc.righe.slice().sort((x, y) => { for (let k = NR - 1; k >= 0; k--) if (y.perc[k] !== x.perc[k]) return y.perc[k] - x.perc[k]; return 0; })[0];
    const top = document.createElement('div'); top.className = 'tcamp';
    top.innerHTML = `<div class="tcf"></div><div><span class="lime">${tit}</span><b>${esc(primo.p.nome)}</b><em>CAMPIONE NEL ${T.pc(primo.perc[NR - 1])} DEI TABELLONI</em><small>${tc.n} ${tc.n === 1 ? 'TABELLONE GIOCATO' : 'TABELLONI GIOCATI'} SUL SITO${sv.aperto && sv.quando ? ' · VOTO APERTO FINO AL ' + sv.quando : sv.aperto ? ' · VOTO APERTO' : ' · VOTO CHIUSO'}</small></div>`;
    top.querySelector('.tcf').appendChild(T.ritratto(R.id, primo.p, 170, 150)); c.appendChild(top);
    const fasi = [...Array(NR).keys()].map(k => FASI[N >> (k + 1)] || ['T' + (k + 2), 'TURNO ' + (k + 2)]);
    const tb = document.createElement('div'); tb.className = 'tcm'; tb.style.setProperty('--fasi', NR);
    tb.innerHTML = `<div class="tcr tch"><span>ARRIVA A…</span>${fasi.map((f, k) => `<button class="${k === ordina ? 'on' : ''}" data-k="${k}" title="${f[1]}">${f[0]}</button>`).join('')}</div>` +
      righe.map((x, i) => `<div class="tcr${x.perc[0] ? '' : ' zero'}"><span><i>${i + 1}</i>${nome(x.p)}</span>${x.perc.map((v, k) => `<em class="${k === ordina ? 'on' : ''}" style="--v:${(v * 100).toFixed(1)}%">${v ? T.pc(v) : '–'}</em>`).join('')}</div>`).join('');
    tb.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { ordina = +b.dataset.k; disegna(); });
    c.appendChild(tb);
    const n = document.createElement('p'); n.className = 'nota';
    n.textContent = 'Percentuale dei tabelloni giocati sul sito in cui il giocatore è arrivato a quella fase: 32 = sedicesimi, 16 = ottavi, 8 = quarti, poi semifinali, finale e titolo. Tocca una fase per ordinare. Ogni tabellone ha il suo sorteggio.';
    c.appendChild(n);
  }

  const nome = (p, x) => p ? esc(p.corto || p.nome) : x || '?';
  function riga(s, n) {
    const a = T.giocatore(R.id, s.a), b = T.giocatore(R.id, s.b), tot = s.chat[0] + s.chat[1];
    const pa = tot ? Math.round(s.chat[0] / tot * 100) : 0, pb = tot ? 100 - pa : 0;
    const club = CLUB.map(c => ({ c, v: (s.club || {})[c] })).filter(x => x.v);
    const lato = (p, pid, perc, voti, dx) => {
      const vince = s.v === pid, cv = club.filter(x => x.v === pid).map(x => `<i>${esc(x.c)}</i>`).join('');
      return `<div class="tl${dx ? ' dx' : ''}${vince ? ' vince' : ''}" data-p="${esc(pid)}"><div class="tf"></div><div class="tn"><b>${nome(p, pid)}</b><span>${tot ? perc + '% CHAT · ' + voti + (voti === 1 ? ' VOTO' : ' VOTI') : 'NESSUN VOTO CHAT'}</span><div class="tc">${cv}</div></div></div>`;
    };
    const d = document.createElement('div'); d.className = 'tsfida';
    d.innerHTML = lato(a, s.a, pa, s.chat[0], false) + `<div class="tvs"><div class="tbar"><i style="width:${tot ? pa : 50}%"></i></div><small>${n === 2 ? 'FINALE' : 'SFIDA ' + (s.m + 1)}</small></div>` + lato(b, s.b, pb, s.chat[1], true);
    d.querySelectorAll('.tl').forEach((el, k) => { const p = k ? b : a; const pic = innerWidth < 600; el.querySelector('.tf').appendChild(T.ritratto(R.id, p, pic ? 50 : 86, pic ? 46 : 78)); });
    return d;
  }

  function disegna() {
    ruoli();
    const Rs = T.risultato(R.id), N = Rs.giocatori || Rs.ordine.length, NR = Math.round(Math.log2(N));
    if (turno == null) turno = NR - 1;
    const c = $('#tcorpo'); c.innerHTML = '';
    if (vista === 'community') { disegnaCommunity(c); return; }
    // il campione e il suo percorso
    const camp = T.giocatore(R.id, Rs.campione), fin = T.giocatore(R.id, Rs.finalista);
    const perc = Rs.sfide.filter(s => s.v === Rs.campione).sort((x, y) => x.r - y.r).map(s => { const o = T.giocatore(R.id, s.a === Rs.campione ? s.b : s.a), k = s.a === Rs.campione ? 0 : 1, t = s.chat[0] + s.chat[1]; return `${nome(o)}${t ? ' ' + Math.round(s.chat[k] / t * 100) + '%' : ''}`; });
    const top = document.createElement('div'); top.className = 'tcamp';
    top.innerHTML = `<div class="tcf"></div><div><span class="lime">${esc(Rs.titolo || R.nome)}</span><b>${esc(camp ? camp.nome : '')}</b><em>${fin ? 'IN FINALE SU ' + esc(fin.nome) : ''}</em><small>IL PERCORSO: ${perc.join(' · ')}</small>${Rs.data ? `<small>LIVE DEL ${Rs.data.split('-').reverse().join('/')}</small>` : ''}</div>`;
    top.querySelector('.tcf').appendChild(T.ritratto(R.id, camp, 170, 150)); c.appendChild(top);
    // i turni
    const tabs = document.createElement('div'); tabs.className = 'tturni';
    for (let r = 0; r < NR; r++) { const n = N >> r, b = document.createElement('button'); b.className = 'tchip' + (r === turno ? ' on' : ''); b.textContent = TURNI[n] || 'TURNO ' + (r + 1); b.onclick = () => { turno = r; disegna(); }; tabs.appendChild(b); }
    c.appendChild(tabs);
    const lista = document.createElement('div'); lista.className = 'tlista';
    Rs.sfide.filter(s => s.r === turno).sort((x, y) => x.m - y.m).forEach(s => lista.appendChild(riga(s, N >> turno)));
    c.appendChild(lista);
    // la proiezione della chat
    const pj = T.proiezione(R.id);
    if (pj) {
      const cl = Object.entries(pj).sort((a, b) => b[1] - a[1]).slice(0, 8), mx = cl[0][1];
      const p = document.createElement('div'); p.className = 'tproi';
      p.innerHTML = `<h3 class="lime">LA SCELTA DELLA COMMUNITY</h3><p>Chi avrebbe vinto se avessero contato solo i voti della chat: probabilità di vincere il torneo, calcolata dai voti di ogni sfida.</p>` + cl.map(([pid, v], i) => `<div class="t4"><span>${i + 1}. ${nome(T.giocatore(R.id, pid), pid)}</span><em>${T.pc(v)}</em><i style="width:${(v / mx * 100).toFixed(1)}%"></i></div>`).join('');
      c.appendChild(p);
    }
  }
  disegna();
})();
