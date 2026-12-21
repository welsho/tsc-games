/* TSC GAMES · VOTA IL TUO QUINTETTO — il TSCFUFU personale: ognuno gioca il suo torneo a tocchi,
   il suo campione vale un voto per il quintetto della community (un voto per dispositivo e per ruolo). */
(async () => {
  'use strict';
  const T = window.TSCQ, Q = T.Q, esc = T.esc, $ = s => document.querySelector(s);
  await T.carica();
  $('#social').innerHTML = T.social(); T.video();

  const TURNI = { 64: 'TRENTADUESIMI', 32: 'SEDICESIMI', 16: 'OTTAVI', 8: 'QUARTI', 4: 'SEMIFINALI', 2: 'FINALE' };
  const KS = id => 'tsc_tscfufu_mio_' + id;
  const leggi = id => { try { return JSON.parse(localStorage.getItem(KS(id))); } catch (e) { return null; } };
  const salva = () => { try { localStorage.setItem(KS(R.id), JSON.stringify(S)); } catch (e) {} };
  const mescola = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let R = null, D = null, G = [], N = 0, NR = 0, S = null;   // ruolo, dati, giocatori, quanti, turni, stato

  function sorteggio() {                              // come in live: le teste di serie non si incontrano al primo turno
    const t = Math.min(+D.teste || 0, N / 2), gr = t <= N / 4 ? 4 : 2, ord = new Array(N).fill(null), gruppi = mescola([...Array(N / gr).keys()]);
    mescola([...Array(t).keys()]).forEach((g, k) => { ord[gruppi[k] * gr + Math.floor(Math.random() * gr)] = g; });
    const altri = mescola([...Array(N - t).keys()].map(i => i + t));
    for (let i = 0; i < N; i++) if (ord[i] == null) ord[i] = altri.pop();
    return ord;
  }
  const coppia = (r, m) => r === 0 ? [S.ord[2 * m], S.ord[2 * m + 1]] : [S.vinc[r - 1][2 * m], S.vinc[r - 1][2 * m + 1]];
  const sfide = r => N >> (r + 1);
  const mostra = id => ['scelta', 'gioco', 'fine'].forEach(n => $('#' + n).classList.toggle('on', n === id));

  // ---------------------------------------------------------------- scelta del ruolo
  function ruoli() {
    mostra('scelta'); $('#ruoli').innerHTML = ''; $('#altri').innerHTML = '';
    $('#altrisez').hidden = !(Q.altri || []).length;
    T.tutti().forEach(r => { const box = Q.ruoli.includes(r) ? $('#ruoli') : $('#altri');
      const d = T.dati(r.id), mio = d && T.giocatore(r.id, T.mioVoto(r.id)), b = document.createElement('button');
      b.className = 'ruolo' + (d ? '' : ' chiuso'); b.disabled = !d;
      const st = T.statoVoto(r.id);
      b.innerHTML = `<b>${esc(r.nome)}</b><span>${d ? (st.extra ? d.giocatori.length + ' IN GARA · GIOCA PER DIVERTIMENTO' : !st.aperto ? 'VOTO CHIUSO · GIOCA PER DIVERTIMENTO' : (mio ? 'IL TUO VOTO: ' + esc(mio.nome) : d.giocatori.length + ' IN GARA · GIOCA E VOTA') + (st.quando ? ' · FINO AL ' + st.quando : '')) : 'PROSSIMAMENTE'}</span>`;
      if (d) b.onclick = () => entra(r);
      box.appendChild(b);
    });
  }
  function entra(r, daCapo) {
    R = r; D = T.dati(r.id); G = D.giocatori; N = G.length; NR = Math.round(Math.log2(N));
    S = !daCapo && leggi(r.id);
    if (!S || !S.ord || S.ord.length !== N) { S = { ord: sorteggio(), vinc: Array.from({ length: NR }, (_, i) => new Array(sfide(i)).fill(null)), r: 0, m: 0 }; salva(); }
    if (S.vinc[NR - 1][0] != null) fine(); else sfida();
  }

  // ---------------------------------------------------------------- una sfida
  const MN = () => Array.isArray(D.medieNomi) ? D.medieNomi : ['PUNTI', 'ASSIST', 'RECUPERI'];
  const num = x => x == null ? '–' : Number(x).toFixed(1).replace('.', ',');
  function carta(gi) {
    const p = G[gi], b = document.createElement('button'); b.className = 'carta';
    const foto = document.createElement('div'); foto.className = 'foto'; b.appendChild(foto);
    const md = Array.isArray(p.medie) ? p.medie : null, nomi = MN();
    b.insertAdjacentHTML('beforeend', `<div class="nome">${esc(p.nome)}</div><div class="sq">${esc(p.squadre || '')}${p.anni ? ' · ' + esc(p.anni) : ''}</div>` +
      (md ? `<div class="md">${md.map((x, i) => `<div><b>${num(x)}</b><small>${esc(nomi[i])}</small></div>`).join('')}</div>` : '') +
      `<div class="pl">${(p.palmares || []).slice(0, 3).map(x => `<span>${esc(x)}</span>`).join('')}</div>`);
    b.onclick = () => scegli(gi, b);
    requestAnimationFrame(() => { const w = foto.clientWidth; foto.appendChild(T.ritratto(R.id, p, w, Math.round(w * .82))); });
    return b;
  }
  function sfida() {
    mostra('gioco'); const n = N >> S.r, fatte = S.vinc.slice(0, S.r).reduce((s, a) => s + a.length, 0) + S.m;
    $('#gruolo').textContent = D.titolo ? D.titolo + ' ' + (D.titolo2 || '') : R.nome;
    $('#gturno').textContent = `${TURNI[n] || 'TURNO ' + (S.r + 1)} · SFIDA ${S.m + 1} DI ${sfide(S.r)}`;
    $('#gbarra').style.width = (fatte / (N - 1) * 100) + '%';
    $('#gindietro').disabled = !fatte;
    const box = $('#coppia'); box.innerHTML = ''; const [a, b] = coppia(S.r, S.m);
    box.appendChild(carta(a)); const vs = document.createElement('div'); vs.className = 'vs tsc'; vs.textContent = 'VS'; box.appendChild(vs); box.appendChild(carta(b));
  }
  let fermo = false;
  function scegli(gi, el) {
    if (fermo) return; fermo = true; el.classList.add('scelta'); $('#coppia').classList.add('deciso');
    setTimeout(() => {
      fermo = false; $('#coppia').classList.remove('deciso');
      S.vinc[S.r][S.m] = gi;
      if (S.m + 1 < sfide(S.r)) S.m++; else if (S.r + 1 < NR) { S.r++; S.m = 0; } else { salva(); return fine(); }
      salva(); sfida();
    }, 420);
  }
  $('#gindietro').onclick = () => {
    if (S.m > 0) S.m--; else if (S.r > 0) { S.r--; S.m = sfide(S.r) - 1; } else return;
    S.vinc[S.r][S.m] = null; salva(); sfida();
  };
  $('#gesci').onclick = ruoli;

  // ---------------------------------------------------------------- il tuo campione e il voto
  const TUO = () => (/^(GUARDIA|ALA)/.test(R.nome) ? 'LA TUA ' : 'IL TUO ') + R.nome;      // «la tua guardia», «il tuo playmaker»
  async function fine() {
    mostra('fine'); const gi = S.vinc[NR - 1][0], p = G[gi], fin = coppia(NR - 1, 0).find(g => g !== gi);
    $('#ftit').textContent = TUO();
    const box = $('#fcamp'); box.innerHTML = ''; box.appendChild(T.ritratto(R.id, p, 300, 290));
    $('#fnome').textContent = p.nome;
    $('#ffin').textContent = fin != null ? 'IN FINALE SU ' + G[fin].nome : '';
    const st = $('#fstato'), gia = T.mioVoto(R.id), vecchio = gia && T.giocatore(R.id, gia);
    const sv = T.statoVoto(R.id);
    if (sv.extra) st.textContent = 'QUESTO TSCFUFU È SOLO PER DIVERTIMENTO: CONDIVIDI IL TUO CAMPIONE!';
    else if (!sv.aperto) st.textContent = 'IL VOTO PER QUESTO RUOLO È CHIUSO: QUESTA PARTITA È SOLO PER DIVERTIMENTO.';
    else if (gia) st.textContent = gia === p.id ? 'IL TUO VOTO PER ' + p.nome + ' È GIÀ STATO CONTATO.' : 'HAI GIÀ VOTATO ' + (vecchio ? vecchio.nome : '') + ': VALE IL PRIMO VOTO. QUESTA PARTITA È SOLO PER GIOCO.';
    else {
      st.textContent = 'INVIO IL TUO VOTO…';
      const es = await T.inviaVoto(R.id, p.id);
      st.textContent = es === 'inviato' ? 'VOTO INVIATO: ' + p.nome + ' È ' + TUO() + ' NEL QUINTETTO DELLA COMMUNITY.' : es === 'locale' ? 'VOTO SEGNATO SU QUESTO DISPOSITIVO. LA RACCOLTA ONLINE DEI VOTI APRE PRESTO.' : 'NON SONO RIUSCITO A INVIARE IL VOTO: RIPROVA PIÙ TARDI.';
      if (es === 'errore') { try { localStorage.removeItem('tsc_tscfufu_voto_' + R.id); } catch (e) {} }
    }
    // il tabellone intero va al tabellone della community: solo quello del proprio voto (stesso campione), una volta sola
    if (!sv.extra && sv.aperto && T.mioVoto(R.id) === p.id) T.inviaTabellone(R.id, G.map((_, g) => S.vinc.filter(t => t.includes(g)).length).join(''));
  }
  $('#frigioca').onclick = () => entra(R, true);
  $('#fruoli').onclick = ruoli;

  const q = new URLSearchParams(location.search).get('ruolo'), r0 = q && T.tutti().find(r => r.id === q && T.dati(r.id));
  if (r0) entra(r0); else ruoli();
})();
