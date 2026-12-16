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
  document.title = (COMM ? 'Il quintetto all time della community' : 'Il quintetto all time del club') + ' · The Swish Club';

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
      if (s && s.provvisorio) { const g = document.createElement('div'); g.className = 'prov'; g.textContent = s.provvisorio; d.appendChild(g); }
      // ogni ruolo porta al suo TSCFUFU (a voto chiuso si gioca per divertimento) o, se non c'è ancora, alla pagina «prossimamente»
      const link = OBS ? '' : T.dati(r.id) ? 'vota.html?ruolo=' + encodeURIComponent(r.id) : 'prossimamente.html?ruolo=' + encodeURIComponent(r.id);
      if (link) { d.classList.add('link'); if (T.dati(r.id)) { const a = document.createElement('a'); a.className = 'gfufu'; a.href = link; a.title = 'Gioca il TSCFUFU'; a.setAttribute('aria-label', 'Gioca il TSCFUFU ' + r.nome); a.innerHTML = '▶<small>GIOCA</small>'; d.appendChild(a); } }
      if (COMM && !OBS && s && s.aperto && s.top) {         // a voto aperto: i primi 4 al passaggio del mouse (sul telefono con un tocco)
        const t4 = document.createElement('div'); t4.className = 'top4';
        t4.innerHTML = '<b>PRIMI 4</b>' + s.top.map((x, i) => `<div class="t4"><span>${i + 1}. ${T.esc(x.p.corto || x.p.nome)}</span><em>${T.pc(x.perc)}</em><i style="width:${Math.max(2, x.perc / s.top[0].perc * 100).toFixed(1)}%"></i></div>`).join('') + (link ? `<a class="t4go" href="${link}">▶ GIOCA IL TSCFUFU</a>` : '');
        d.appendChild(t4); d.classList.add('ha4');
        d.addEventListener('click', e => {                 // sul telefono il primo tocco apre i primi 4, da lì si va al TSCFUFU
          if (e.target.closest('a')) return;
          e.stopPropagation();
          if (link && matchMedia('(hover: hover)').matches) { location.href = link; return; }
          const ap = !d.classList.contains('apri'); stage.querySelectorAll('.posto.apri').forEach(x => x.classList.remove('apri')); d.classList.toggle('apri', ap);
        });
      } else if (link) d.addEventListener('click', e => { if (!e.target.closest('a')) location.href = link; });
      stage.appendChild(d); if (s) { fatti++; adatta(t, 40, 20); }
    });
    $('#piede').textContent = `${fatti} RUOLI SU ${Q.ruoli.length} DECISI`;
  }
  disegna();
  document.addEventListener('click', () => stage.querySelectorAll('.posto.apri').forEach(x => x.classList.remove('apri')));

  function fit() {
    const vert = !OBS && innerWidth < innerHeight * .8, W = vert ? 1080 : 1920, H = vert ? 1920 : 1080;
    stage.classList.toggle('vert', vert);
    const s = OBS ? Math.min(innerWidth / W, innerHeight / H) : Math.min(innerWidth / W, 1);
    const h1 = $('#titolo'), riga = h1.parentNode, testa = riga.parentNode; h1.style.fontSize = '';
    for (let f = parseFloat(getComputedStyle(h1).fontSize); riga.scrollWidth > testa.clientWidth && f > 40; ) h1.style.fontSize = (f -= 3) + 'px';
    stage.style.transform = `scale(${s})`; cornice.style.width = W * s + 'px'; cornice.style.height = H * s + 'px';
    if (OBS) { cornice.style.position = 'absolute'; cornice.style.left = (innerWidth - W * s) / 2 + 'px'; cornice.style.top = (innerHeight - H * s) / 2 + 'px'; }
  }
  addEventListener('resize', fit); fit();

  if (!OBS) {
    $('#social').innerHTML = T.social();
    $('#nota').textContent = COMM
      ? 'La chat della live non decide il vincitore: dai suoi voti nasce la scelta della community, cioè la probabilità che ogni giocatore avrebbe avuto di vincere il torneo se avessero contato solo i voti della chat. Quella scelta vale come ' + (Q.voto.pesoChat || 0) + ' voti di partenza; poi decidono i vostri voti sul sito, fino alla chiusura del ruolo. Passa il mouse (o tocca) su un giocatore per vedere i primi 4.'
      : 'Per ogni ruolo un TSCFUFU in live: la chat vota, il club discute e sceglie chi passa. Chi vince la finale entra nel quintetto.';
    T.video();
  }
})();
