/* TSC GAMES · parti in comune tra le pagine del quintetto e il sito di voto:
   carica i dati di ogni ruolo, disegna i ritratti scontornati, calcola le scelte di TSC e della community. */
(() => {
  'use strict';
  const BASE = ((document.currentScript || {}).src || '').replace(/[^/]*$/, '');
  const Q = window.TSC_QUINTETTO, V = Q.voto || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const script = src => new Promise(ok => { const s = document.createElement('script'); s.src = BASE + src; s.onload = () => ok(true); s.onerror = () => ok(false); document.head.appendChild(s); });

  // dati, misure dei ritratti e risultato della live di ogni ruolo che ha già il suo TSCFUFU
  async function carica() {
    for (const r of Q.ruoli) {
      if (!r.dati) continue;
      await script(r.dati);
      await Promise.all([script((r.cartella || r.id) + '/misure.js'), script('risultati/tscfufu-' + r.id + '.js')]);
    }
    await caricaVoti();
  }
  const dati = id => (window.TSC_FUFU || {})[id] || null;
  const risultato = id => (window.TSC_RISULTATI || {})[id] || null;
  const giocatore = (id, pid) => { const d = dati(id); return d ? d.giocatori.find(p => p.id === pid) || null : null; };

  // ritratto scontornato: mai deformato, figura intera in basso, volto al centro
  function ritratto(ruolo, p, W, H) {
    const box = document.createElement('div'); box.className = 'rit'; box.style.width = W + 'px'; box.style.height = H + 'px';
    const img = new Image(); img.draggable = false; img.alt = p ? p.nome : '';
    const vuoto = () => { img.onerror = null; box.classList.add('manca'); img.removeAttribute('style'); img.src = BASE + 'assets/mascotte.png'; };
    if (!p) { vuoto(); box.appendChild(img); return box; }
    const cart = (Q.ruoli.find(r => r.id === ruolo) || {}).cartella || ruolo, m = ((window.TSC_FUFU_MISURE || {})[cart] || {})[p.id];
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

  // la chat in live: per ogni giocatore sfide vinte nel voto della chat e percentuale media
  function chatLive(id) {
    const R = risultato(id), out = {};
    if (!R) return out;
    R.sfide.forEach(s => {
      const tot = s.chat[0] + s.chat[1]; if (!tot || !s.a || !s.b) return;
      [[s.a, 0], [s.b, 1]].forEach(([pid, k]) => { const o = out[pid] || (out[pid] = { vinte: 0, giocate: 0, somma: 0 }); o.giocate++; o.somma += s.chat[k] / tot; if (s.chat[k] > s.chat[1 - k]) o.vinte++; });
    });
    for (const k in out) out[k].media = Math.round(out[k].somma / out[k].giocate * 100);
    return out;
  }

  // voti del sito: dal foglio pubblicato (colonne: data, ruolo, giocatore) più il voto fatto su questo dispositivo
  let votiSito = {}, sitoAttivo = false;
  async function caricaVoti() {
    votiSito = {}; sitoAttivo = false;
    if (!V.foglio) return;
    try {
      const t = await (await fetch(V.foglio, { cache: 'no-store' })).text();
      t.split(/\r?\n/).slice(1).forEach(riga => {
        const c = riga.split(',').map(x => x.replace(/^"|"$/g, '').trim()); if (c.length < 3) return;
        const [ , ruolo, pid] = c; if (!giocatore(ruolo, pid)) return;
        (votiSito[ruolo] = votiSito[ruolo] || {})[pid] = ((votiSito[ruolo] || {})[pid] || 0) + 1;
      });
      sitoAttivo = true;
    } catch (e) {}
  }
  const KV = 'tsc_tscfufu_voto_';
  const mioVoto = id => { try { return localStorage.getItem(KV + id) || ''; } catch (e) { return ''; } };
  async function inviaVoto(id, pid) {                 // un voto per dispositivo e per ruolo
    if (mioVoto(id)) return 'gia';
    try { localStorage.setItem(KV + id, pid); } catch (e) {}
    if (!V.modulo || !V.campoRuolo || !V.campoGiocatore) return 'locale';
    try { await fetch(V.modulo, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [V.campoRuolo]: id, [V.campoGiocatore]: pid }) }); return 'inviato'; }
    catch (e) { return 'errore'; }
  }

  // classifica della community per un ruolo: voti del sito + spinta della chat in live
  function classifica(id) {
    const d = dati(id); if (!d) return [];
    const ch = chatLive(id), vs = votiSito[id] || {}, sp = +V.spintaChat || 0;
    const righe = d.giocatori.map(p => { const c = ch[p.id] || { vinte: 0, media: 0, giocate: 0 }, sito = vs[p.id] || 0; return { p, sito, chat: c, punti: sito + c.vinte * sp }; });
    righe.sort((a, b) => b.punti - a.punti || b.chat.vinte - a.chat.vinte || b.chat.media - a.chat.media);
    return righe;
  }
  function sceltaCommunity(id) {
    const cl = classifica(id); if (!cl.length || !risultato(id) && !cl[0].sito) return null;
    const tot = cl.reduce((s, x) => s + x.sito, 0), x = cl[0];
    if (!x.punti) return null;
    return { p: x.p, riga: tot ? `${x.sito} ${x.sito === 1 ? 'VOTO' : 'VOTI'} · ${Math.round(x.sito / tot * 100)}%` : `CHAT IN LIVE · ${x.chat.vinte} SFIDE VINTE`, provvisorio: !tot };
  }
  function sceltaTsc(id) {
    const R = risultato(id); if (!R || !R.campione) return null;
    const p = giocatore(id, R.campione), f = giocatore(id, R.finalista); if (!p) return null;
    return { p, riga: f ? 'IN FINALE SU ' + (f.corto || f.nome) : '' };
  }

  // riquadro video ancorato: fa girare le puntate TSCFUFU (o gli ultimi video del canale) + social
  function video() {
    if (location.protocol === 'file:') return;         // YouTube non parte nelle pagine aperte come file
    const y = Q.youtube || {}, ids = [...(y.video || []), ...Q.ruoli.map(r => r.video)].map(u => (String(u || '').match(/(?:v=|youtu\.be\/|embed\/|live\/|shorts\/)([\w-]{11})/) || [])[1]).filter(Boolean);
    const src = ids.length ? `https://www.youtube.com/embed/${ids[0]}?playlist=${ids.join(',')}&loop=1&rel=0` : y.idCanale ? `https://www.youtube.com/embed/videoseries?list=UU${y.idCanale.slice(2)}&rel=0` : '';
    if (!src) return;
    const b = document.createElement('div'); b.id = 'tscvideo';
    b.innerHTML = `<div class="vt"><span>▶ ${ids.length ? 'LE PUNTATE TSCFUFU' : 'I VIDEO DI TSC'}</span><a href="${esc(y.canale || '#')}" target="_blank" rel="noopener">ISCRIVITI</a><button title="Chiudi" aria-label="Chiudi il video">×</button></div><iframe src="${src}" title="Video di The Swish Club" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    b.querySelector('button').onclick = () => b.remove();
    if (innerWidth <= 600) b.classList.add('chiuso');     // sul telefono parte ridotto a una striscia: si apre con un tocco
    b.querySelector('.vt span').onclick = () => b.classList.toggle('chiuso');
    document.body.appendChild(b);
  }
  const social = () => (Q.social || []).filter(s => s.url).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nome)}</a>`).join('');

  window.TSCQ = { Q, esc, carica, dati, risultato, giocatore, ritratto, chatLive, classifica, sceltaCommunity, sceltaTsc, inviaVoto, mioVoto, video, social, sitoAttivo: () => sitoAttivo };
})();
