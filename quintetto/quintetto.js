/* TSC GAMES · IL QUINTETTO — la stessa pagina per il quintetto di TSC (data-tipo="tsc") e della community (data-tipo="community").
   In OBS: aggiungere ?obs all'indirizzo (solo la grafica, 1920×1080). Sul sito: grafica + menu, social e video. */
(async () => {
  'use strict';
  const T = window.TSCQ, Q = T.Q, COMM = document.documentElement.dataset.tipo === 'community';
  const OBS = new URLSearchParams(location.search).has('obs') || /OBS\//.test(navigator.userAgent);
  document.body.classList.toggle('obs', OBS);
  const $ = s => document.querySelector(s), stage = $('#stage'), cornice = $('#cornice');
  await T.carica();

  $('#titolo').textContent = COMM ? Q.titoloCommunity : Q.titoloTsc;
  $('#sottot').textContent = COMM ? Q.sottoCommunity : Q.sottoTsc;
  document.title = 'TSC Games · ' + (COMM ? 'Il quintetto della community' : 'Il quintetto di TSC');

  function adatta(el, max, min) { let f = max; el.style.fontSize = f + 'px'; while (f > min && el.scrollWidth > el.clientWidth + 1) el.style.fontSize = (f -= 2) + 'px'; }
  function disegna() {
    stage.querySelectorAll('.posto').forEach(e => e.remove());
    let fatti = 0;
    Q.ruoli.forEach((r, k) => {
      const s = COMM ? T.sceltaCommunity(r.id) : T.sceltaTsc(r.id), d = document.createElement('div');
      d.className = 'posto ' + (s ? 'ok' : 'vuoto'); d.dataset.r = r.id; d.style.animationDelay = (.12 * k) + 's';
      d.innerHTML = `<div class="ruolo">${T.esc(r.nome)}</div>`;
      d.appendChild(T.ritratto(r.id, s ? s.p : null, 330, 300));
      const t = document.createElement('div'); t.className = 'targa'; t.textContent = s ? s.p.nome : 'PROSSIMAMENTE'; d.appendChild(t);
      if (s && s.riga) { const g = document.createElement('div'); g.className = 'riga'; g.textContent = s.riga; d.appendChild(g); }
      if (s && s.provvisorio) { const g = document.createElement('div'); g.className = 'prov'; g.textContent = 'PROVVISORIO: VOTA SUL SITO'; d.appendChild(g); }
      stage.appendChild(d); if (s) { fatti++; adatta(t, 40, 20); }
    });
    $('#piede').textContent = `${fatti} RUOLI SU ${Q.ruoli.length} DECISI`;
  }
  disegna();

  function fit() {
    const vert = !OBS && innerWidth < innerHeight * .8, W = vert ? 1080 : 1920, H = vert ? 1920 : 1080;
    stage.classList.toggle('vert', vert);
    const s = OBS ? Math.min(innerWidth / W, innerHeight / H) : Math.min(innerWidth / W, 1);
    stage.style.transform = `scale(${s})`; cornice.style.width = W * s + 'px'; cornice.style.height = H * s + 'px';
    if (OBS) { cornice.style.position = 'absolute'; cornice.style.left = (innerWidth - W * s) / 2 + 'px'; cornice.style.top = (innerHeight - H * s) / 2 + 'px'; }
  }
  addEventListener('resize', fit); fit();

  if (!OBS) {
    $('#social').innerHTML = T.social();
    $('#nota').textContent = COMM
      ? (T.sitoAttivo() ? 'Per ogni ruolo passa il giocatore con più voti: i voti del sito, più ' + (Q.voto.spintaChat || 0) + ' voti per ogni sfida vinta nella chat durante la live.' : 'Per ora conta solo la chat della live: per ogni ruolo è davanti chi ha vinto più sfide nel voto della chat. Quando apre il voto sul sito, decidono i vostri voti.')
      : 'Per ogni ruolo un TSCFUFU in live: la chat vota, il club discute e sceglie chi passa. Chi vince la finale entra nel quintetto.';
    T.video();
  }
})();
