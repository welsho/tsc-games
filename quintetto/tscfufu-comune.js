/* TSC GAMES · parti in comune tra le pagine del quintetto e il sito di voto:
   carica i dati di ogni ruolo, disegna i ritratti scontornati, calcola le scelte di TSC e della community. */
(() => {
  'use strict';
  const BASE = ((document.currentScript || {}).src || '').replace(/[^/]*$/, '');
  const Q = window.TSC_QUINTETTO, V = Q.voto || {};
  const tutti = () => Q.ruoli.concat(Q.altri || []);                 // i ruoli del quintetto più gli altri TSCFUFU
  const ruolo = id => tutti().find(r => r.id === id) || null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const script = src => new Promise(ok => { const s = document.createElement('script'); s.src = BASE + src; s.onload = () => ok(true); s.onerror = () => ok(false); document.head.appendChild(s); });

  // dati, misure dei ritratti e risultato della live di ogni ruolo che ha già il suo TSCFUFU
  async function carica() {
    for (const r of tutti()) {
      if (!r.dati) continue;
      await script(r.dati);
      await Promise.all([script((r.cartella || r.id) + '/misure.js'), script('risultati/tscfufu-' + r.id + '.js')]);
    }
    await caricaVoti();
  }
  const grezzi = id => (window.TSC_FUFU || {})[id] || null;
  const risultato = id => (window.TSC_RISULTATI || {})[id] || null;
  // un ruolo «in attesa» (sito pubblico, TSCFUFU non ancora andato in live) resta «prossimamente» finché non arriva il risultato
  const dati = id => { const r = ruolo(id); return r && r.attesa && !risultato(id) ? null : grezzi(id); };
  // righe del foglio: valori separati da virgola, con le virgolette raddoppiate dentro le celle
  function righeCsv(t) {
    const out = []; let riga = [], c = '', q = false;
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',') { riga.push(c); c = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; riga.push(c); c = ''; out.push(riga); riga = []; }
      else c += ch;
    }
    if (c || riga.length) { riga.push(c); out.push(riga); }
    return out;
  }
  // risultato di una live arrivato da solo dal gioco (riga «risultato:<ruolo>»): vale l'ultimo, e solo se non c'è già il file in risultati/
  function risultatoDalFoglio(id, testo) {
    const d = grezzi(id); if (!d || risultato(id)) return;
    try {
      const x = JSON.parse(testo), ok = pid => d.giocatori.some(g => g.id === pid);
      if (x.ruolo !== id || !ok(x.campione) || !Array.isArray(x.sfide) || !Array.isArray(x.ordine) || x.ordine.length !== d.giocatori.length || !x.ordine.every(ok)) return;
      (window.TSC_RISULTATI = window.TSC_RISULTATI || {})[id] = x;
    } catch (e) {}
  }
  const giocatore = (id, pid) => { const d = dati(id); return d ? d.giocatori.find(p => p.id === pid) || null : null; };

  // ritratto scontornato: mai deformato, figura intera in basso, volto al centro
  function ritratto(ruolo, p, W, H) {
    const box = document.createElement('div'); box.className = 'rit'; box.style.width = W + 'px'; box.style.height = H + 'px';
    const img = new Image(); img.draggable = false; img.alt = p ? p.nome : '';
    const vuoto = () => { img.onerror = null; box.classList.add('manca'); img.removeAttribute('style'); img.src = BASE + 'assets/mascotte.png'; };
    if (!p) { vuoto(); box.appendChild(img); return box; }
    const cart = ((tutti().find(r => r.id === ruolo)) || {}).cartella || ruolo, m = ((window.TSC_FUFU_MISURE || {})[cart] || {})[p.id];
    const metti = m => {
      const s = Math.min(H / m.bh, W / m.bw);
      img.style.width = (m.w * s).toFixed(1) + 'px';
      img.style.left = lim(W / 2 - m.cx * s, W - (m.x + m.bw) * s, -m.x * s).toFixed(1) + 'px';
      img.style.top = (H - (m.y + m.bh) * s).toFixed(1) + 'px';
    };
    if (m) metti(m);
    img.onload = () => { if (!m && !box.classList.contains('manca')) { const w = img.naturalWidth, h = img.naturalHeight; metti({ w, h, x: 0, y: 0, bw: w, bh: h, cx: w / 2 }); } };
    img.onerror = vuoto;
    img.src = BASE + cart + '/' + p.id + '.png';
    box.appendChild(img);
    return box;
  }

  // proiezione della chat: chi avrebbe vinto il torneo se avessero contato solo i voti della chat.
  // Dai voti di ogni sfida stimo la forza di ogni giocatore (modello Bradley-Terry, con 2 voti «di prudenza»
  // contro un avversario medio, così chi ha giocato poco non esce esagerato), poi calcolo esattamente sul
  // tabellone della live la probabilità di ognuno di vincere tutto. Dà percentuali, non un vincitore.
  const cacheP = {};
  function proiezione(id) {
    if (id in cacheP) return cacheP[id];
    const R = risultato(id), d = dati(id); if (!R || !d) return cacheP[id] = null;
    const ids = R.ordine && R.ordine.length ? R.ordine : d.giocatori.map(p => p.id), n = ids.length, ix = {};
    if (n & (n - 1)) return cacheP[id] = null;
    ids.forEach((p, i) => ix[p] = i);
    const A = 2, W = new Array(n).fill(0), M = [];
    R.sfide.forEach(x => { const t = (x.chat || [0, 0])[0] + (x.chat || [0, 0])[1]; if (!t || !(x.a in ix) || !(x.b in ix)) return; W[ix[x.a]] += x.chat[0]; W[ix[x.b]] += x.chat[1]; M.push([ix[x.a], ix[x.b], t]); });
    if (!M.length) return cacheP[id] = null;
    let f = new Array(n).fill(1);
    for (let it = 0; it < 400; it++) {
      const den = f.map(fi => 2 * A / (fi + 1));
      M.forEach(([i, j, t]) => { const q = t / (f[i] + f[j]); den[i] += q; den[j] += q; });
      f = f.map((fi, i) => (W[i] + A) / den[i]);
    }
    let pr = new Array(n).fill(1);
    for (let size = 2; size <= n; size *= 2) {
      const np = new Array(n).fill(0), h = size / 2;
      for (let g = 0; g < n; g += size) for (let i = g; i < g + size; i++) {
        const lo = i < g + h ? g + h : g; let q = 0;
        for (let j = lo; j < lo + h; j++) q += pr[j] * f[i] / (f[i] + f[j]);
        np[i] = pr[i] * q;
      }
      pr = np;
    }
    const out = {}; ids.forEach((p, i) => out[p] = pr[i]);
    return cacheP[id] = out;
  }

  // voti del sito: dal foglio pubblicato (colonne: data, ruolo, giocatore) più il voto fatto su questo dispositivo
  let votiSito = {}, sitoAttivo = false;
  /* Tabelloni della community: chi gioca il TSCFUFU sul sito manda anche il suo tabellone intero, come una cifra per giocatore
     (quanti turni ha vinto, nell'ordine del file dei dati). Da qui le percentuali di chi arriva a ogni fase. */
  let tabComm = {};
  function contaTabellone(id, v) {
    const d = dati(id); if (!d) return;
    const N = d.giocatori.length, NR = Math.round(Math.log2(N));
    if (v.length !== N || !/^\d+$/.test(v)) return;
    const liv = [...v].map(Number);
    for (let k = 1; k <= NR; k++) if (liv.filter(x => x >= k).length !== N >> k) return;      // un tabellone vero: 32 passano il primo turno, 16 il secondo...
    if (liv.some(x => x > NR)) return;
    const t = tabComm[id] = tabComm[id] || { n: 0, c: d.giocatori.map(() => new Array(NR).fill(0)) };
    t.n++; liv.forEach((x, i) => { for (let k = 0; k < x; k++) t.c[i][k]++; });
  }
  // per ogni giocatore, la quota di tabelloni in cui ha vinto il turno k (0 = primo turno … ultimo = campione)
  function tabelloneCommunity(id) {
    const d = dati(id), t = tabComm[id]; if (!d) return null;
    const NR = Math.round(Math.log2(d.giocatori.length));
    return { n: t ? t.n : 0, turni: NR, righe: d.giocatori.map((p, i) => ({ p, perc: t ? t.c[i].map(x => x / t.n) : new Array(NR).fill(0) })) };
  }
  const KT = 'tsc_tscfufu_tab_';
  async function inviaTabellone(id, livelli) {          // un tabellone per dispositivo e per ruolo, solo a voto aperto
    if (!statoVoto(id).aperto || !V.modulo || !V.campoRuolo || !V.campoGiocatore) return;
    try { if (localStorage.getItem(KT + id)) return; localStorage.setItem(KT + id, '1'); } catch (e) { return; }
    try { await fetch(V.modulo, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [V.campoRuolo]: 'tabellone:' + id, [V.campoGiocatore]: livelli }) }); }
    catch (e) { try { localStorage.removeItem(KT + id); } catch (e2) {} }
  }
  async function caricaVoti() {
    votiSito = {}; tabComm = {}; sitoAttivo = false;
    if (!V.foglio) return;
    try {
      const r = await fetch(V.foglio, { cache: 'no-store' }); if (!r.ok) return;   // foglio non ancora pubblicato
      const t = await r.text();
      const righe = righeCsv(t).slice(1).filter(c => c.length >= 3).map(c => c.map(x => x.trim())), arrivati = {};
      righe.forEach(([ , ruolo, v]) => { if (ruolo.startsWith('risultato:')) arrivati[ruolo.slice(10)] = v; });
      Object.keys(arrivati).forEach(id => risultatoDalFoglio(id, arrivati[id]));
      righe.forEach(([ , ruolo, v]) => { if (ruolo.startsWith('tabellone:')) contaTabellone(ruolo.slice(10), v); });
      righe.forEach(c => {
        const [ , ruolo, pid] = c; if (!giocatore(ruolo, pid)) return;
        (votiSito[ruolo] = votiSito[ruolo] || {})[pid] = ((votiSito[ruolo] || {})[pid] || 0) + 1;
      });
      sitoAttivo = true;
    } catch (e) {}
  }
  const KV = 'tsc_tscfufu_voto_';
  const mioVoto = id => { try { return localStorage.getItem(KV + id) || ''; } catch (e) { return ''; } };
  async function inviaVoto(id, pid) {                 // un voto per dispositivo e per ruolo, solo a voto aperto
    if (!statoVoto(id).aperto) return 'chiuso';
    if (mioVoto(id)) return 'gia';
    try { localStorage.setItem(KV + id, pid); } catch (e) {}
    if (!V.modulo || !V.campoRuolo || !V.campoGiocatore) return 'locale';
    try { await fetch(V.modulo, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [V.campoRuolo]: id, [V.campoGiocatore]: pid }) }); return 'inviato'; }
    catch (e) { return 'errore'; }
  }

  // voto aperto o chiuso: ogni ruolo ha la sua data di chiusura («chiusura» in dati-quintetto.js)
  function statoVoto(id) {
    const r = ruolo(id) || {}, fine = r.chiusura ? new Date(r.chiusura) : null, extra = !Q.ruoli.includes(r);
    const ok = fine && !isNaN(fine);
    return { extra, aperto: !extra && !!dati(id) && (!ok || Date.now() < fine), fine: ok ? fine : null, quando: ok ? String(fine.getDate()).padStart(2, '0') + '/' + String(fine.getMonth() + 1).padStart(2, '0') : '' };
  }
  const pc = x => x > 0 && x < .005 ? '<1%' : Math.round(x * 100) + '%';

  // classifica della community: voti del sito, più la proiezione della chat che vale come «pesoChat» voti di partenza
  function classifica(id) {
    const d = dati(id); if (!d) return [];
    const pj = proiezione(id) || {}, vs = votiSito[id] || {}, peso = +V.pesoChat || 0;
    const righe = d.giocatori.map(p => { const sito = vs[p.id] || 0, chat = pj[p.id] || 0; return { p, sito, chat, punti: sito + peso * chat }; });
    const tot = righe.reduce((a, x) => a + x.punti, 0);
    righe.forEach(x => x.perc = tot ? x.punti / tot : 0);
    righe.sort((a, b) => b.punti - a.punti || b.chat - a.chat);
    return righe;
  }
  function sceltaCommunity(id) {
    const cl = classifica(id); if (!cl.length || !cl[0].punti) return null;
    const x = cl[0], sito = cl.reduce((a, y) => a + y.sito, 0), st = statoVoto(id);
    return {
      p: x.p, perc: x.perc, top: cl.slice(0, 4), aperto: st.aperto,
      riga: pc(x.perc) + (sito ? ` · ${sito} ${sito === 1 ? 'VOTO' : 'VOTI'} SUL SITO` : ' · SCELTA DELLA COMMUNITY'),
      provvisorio: st.aperto ? (st.quando ? 'VOTO APERTO FINO AL ' + st.quando : 'VOTO APERTO') : ''
    };
  }
  function sceltaTsc(id) {
    const R = risultato(id); if (!R || !R.campione) return null;
    const p = giocatore(id, R.campione), f = giocatore(id, R.finalista); if (!p) return null;
    return { p, riga: f ? 'IN FINALE SU ' + (f.corto || f.nome) : '' };
  }

  // riquadro video ancorato: fa girare le puntate TSCFUFU (o gli ultimi video del canale) + social
  /* Riquadro video. Parte da solo appena si apre la pagina: senza audio se il browser non lo permette
     (i browser bloccano l'avvio con l'audio finché non si tocca la pagina).
     Se si cambia pagina mentre un video è in riproduzione, la pagina nuova riprende lo stesso video dallo stesso punto.
     Se lo si mette in pausa o si chiude il riquadro, la pagina nuova mostra il suo video. */
  const KVID = 'tsc_video_in_corso';
  function video(chiave, opz = {}) {                   // chiave = la pagina (vedi youtube.pagine); opz.auto false = non parte da solo; opz.suo = sempre il video della pagina
    if (location.protocol === 'file:') return;         // YouTube non parte nelle pagine aperte come file
    const y = Q.youtube || {}; chiave = chiave || document.body.dataset.pagina;
    const idDi = u => (String(u || '').match(/(?:v=|youtu\.be\/|embed\/|live\/|shorts\/)([\w-]{11})/) || [])[1];
    const ids = [...new Set([(y.pagine || {})[chiave], ...(y.video || []), ...tutti().map(r => r.video)].map(idDi).filter(Boolean))];
    let prima = null; try { prima = JSON.parse(sessionStorage.getItem(KVID)); } catch (e) {}
    if (opz.suo && (y.pagine || {})[chiave]) prima = null;   // la pagina vuole il suo video: non continua quello della pagina prima
    const segue = prima && prima.playing && prima.id;   // un video stava andando nella pagina prima
    if (!ids.length && !segue && !y.idCanale) return;
    const pag = !!(y.pagine || {})[chiave];
    const b = document.createElement('div'); b.id = 'tscvideo';
    b.innerHTML = `<div class="vt"><span>▶ ${opz.etichetta ? esc(opz.etichetta) : segue ? 'IN RIPRODUZIONE' : ids.length ? (pag ? 'DAL CANALE' : 'LE PUNTATE TSCFUFU') : 'I VIDEO DI TSC'}</span><a href="${esc(y.canale || '#')}" target="_blank" rel="noopener">ISCRIVITI</a><button title="Chiudi" aria-label="Chiudi il video">×</button></div><div id="tscvideoplayer"></div>`;
    if ((innerWidth <= 600 || opz.chiuso) && !opz.suo) b.classList.add('chiuso');   // sul telefono e nei giochi parte ridotto a una striscia; con opz.suo parte aperto
    b.querySelector('.vt span').onclick = () => b.classList.toggle('chiuso');
    document.body.appendChild(b);
    const primo = segue ? prima.id : ids[0], resto = ids.filter(i => i !== primo);
    const auto = opz.auto !== false && (segue || !b.classList.contains('chiuso'));   // ridotto: parte solo se continua un video
    let partito = false;                               // finché qui non è mai partito, non tocca il video salvato dalla pagina prima
    let pl = null, conMuto = !(segue && prima.audio);
    const salva = () => { try {
      if (!pl || !pl.getVideoData) return;
      const st = pl.getPlayerState(); if (st === 1) partito = true; if (!partito) return;
      const id = (pl.getVideoData() || {}).video_id || primo;
      sessionStorage.setItem(KVID, JSON.stringify({ id, t: Math.floor(pl.getCurrentTime() || 0), playing: st === 1 || st === 3, audio: !pl.isMuted() }));
    } catch (e) {} };
    b.querySelector('button').onclick = () => { try { pl && pl.pauseVideo(); } catch (e) {} partito = false; pl = null; sessionStorage.removeItem(KVID); b.remove(); };   // chiuso: la pagina dopo non lo riprende
    addEventListener('pagehide', salva);
    const crea = () => {
      const pv = { rel: 0, playsinline: 1, autoplay: auto ? 1 : 0, mute: auto && conMuto ? 1 : 0, start: segue ? prima.t : 0 };
      if (!primo && y.idCanale) Object.assign(pv, { listType: 'playlist', list: 'UU' + y.idCanale.slice(2) });
      else if (resto.length) pv.playlist = [primo, ...resto].join(',');   // il primo va ripetuto, se no YouTube salta al secondo
      pl = new YT.Player('tscvideoplayer', { videoId: primo || undefined, playerVars: pv, events: {
        onReady: e => {
          if (!auto) return;
          e.target.playVideo();
          // se il browser blocca l'avvio con l'audio, riparte senza audio
          setTimeout(() => { try { if (e.target.getPlayerState() !== 1 && !e.target.isMuted()) { e.target.mute(); e.target.playVideo(); } } catch (x) {} }, 1500);
        },
        onStateChange: salva
      } });
      setInterval(() => { try { if (pl && pl.getPlayerState() === 1) salva(); } catch (e) {} }, 2000);
    };
    if (window.YT && YT.Player) crea();
    else {
      const prec = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { prec && prec(); crea(); };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) { const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(sc); }
    }
  }

  const social = () => (Q.social || []).filter(s => s.url).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nome)}</a>`).join('');

  window.TSCQ = { Q, tutti, ruolo, esc, carica, caricaVoti, dati, risultato, giocatore, ritratto, proiezione, statoVoto, pc, classifica, sceltaCommunity, sceltaTsc, inviaVoto, mioVoto, inviaTabellone, tabelloneCommunity, video, social, sitoAttivo: () => sitoAttivo };
})();
