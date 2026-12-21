/* =====================================================================================
   TSC GAMES · IL QUINTETTO — la serie dei TSCFUFU
   -------------------------------------------------------------------------------------
   Ogni ruolo ha il suo TSCFUFU. Da qui leggono le pagine:
     quintetto.html            il quintetto di TSC: i campioni scelti in live dal club
     quintetto-community.html  il quintetto della community: voto sul sito + scelta della community (dalla chat) in live
     vota.html                 il sito dove ognuno gioca il suo TSCFUFU e manda il voto

   COME SI AGGIUNGE UN RUOLO GIÀ GIOCATO
     gioco     pagina del TSCFUFU di quel ruolo
     dati      file con l'elenco dei giocatori
     cartella  cartella dei ritratti (dentro c'è anche misure.js)
     video     indirizzo YouTube della puntata (anche vuoto)
     pubblico  false = TSCFUFU pronto per la live ma non ancora giocato: sul sito pubblico il ruolo resta «prossimamente» e si apre
               da solo quando il gioco manda il risultato (spunta «PARTITA REGISTRATA PER IL SITO») o c'è il file in risultati/
     chiusura  quando si chiude il voto sul sito per quel ruolo (anno-mese-giornoTora:minuti)
   Il risultato della live arriva dal pulsante «SALVA RISULTATO» del gioco: è il file
   risultati/tscfufu-<id>.js. Finché manca, il ruolo resta «PROSSIMAMENTE».
   ===================================================================================== */
window.TSC_QUINTETTO = {
  titoloTsc: "IL QUINTETTO ALL TIME DEL CLUB",
  sottoTsc: "I MIGLIORI DI SEMPRE, SCELTI IN LIVE DAL CLUB",
  titoloCommunity: "IL QUINTETTO ALL TIME DELLA COMMUNITY",
  sottoCommunity: "SCELTO DA VOI: VOTO SUL SITO + CHAT IN LIVE",

  ruoli: [
    { id: "play",       nome: "PLAYMAKER",   gioco: "uwufufu-play.html", dati: "dati-uwufufu.js", cartella: "play", video: "https://www.youtube.com/watch?v=Q_Cw0zy4dyY", chiusura: "2026-12-25T23:59" },
    { id: "guardia",    nome: "GUARDIA", gioco: "tscfufu-guardia.html", dati: "dati-tscfufu-guardia.js", cartella: "fufu/guardia", chiusura: "2026-12-31T23:59", video: "" },
    { id: "alapiccola", nome: "ALA PICCOLA" },
    { id: "alagrande",  nome: "ALA GRANDE" },
    { id: "centro",     nome: "CENTRO" },
    { id: "sesto",      nome: "SESTO UOMO", panchina: true },
    { id: "allenatore", nome: "ALLENATORE", panchina: true }
  ],

  // altri TSCFUFU che non fanno parte del quintetto (es. il miglior schiacciatore): stessi campi dei ruoli.
  // Compaiono nella pagina TSCFUFU, si giocano per divertimento e non hanno voto.
  altri: [],

  // YouTube: se «video» è vuoto il riquadro fa girare gli ultimi video del canale;
  // con gli indirizzi delle puntate TSCFUFU (qui o nei ruoli) fa girare quelli.
  youtube: { canale: "https://www.youtube.com/@TheSwishClub", idCanale: "UCaOZ4-3Dk1ygkF7hxtt6jYQ", video: [],
    // il video lungo del canale mostrato nel riquadro di ogni pagina (scelto per argomento). Vuoto = gli ultimi video del canale.
    pagine: {
      club:          "https://www.youtube.com/watch?v=Q_Cw0zy4dyY",   // UWUFUFU sul miglior play di sempre (la live del TSCFUFU playmaker)
      community:     "https://www.youtube.com/watch?v=Q_Cw0zy4dyY",   // UWUFUFU sul miglior play di sempre
      tscfufu:       "https://www.youtube.com/watch?v=Q_Cw0zy4dyY",   // UWUFUFU sul miglior play di sempre
      tabelloni:     "https://www.youtube.com/watch?v=Q_Cw0zy4dyY",   // UWUFUFU sul miglior play di sempre
      giochi:        "https://www.youtube.com/watch?v=ED_3n29Hiss",   // Le nostre hot takes
      prossimamente: "https://www.youtube.com/watch?v=0_kJGSdrLBo",   // TSC Ep. 0 con Tommy Marino
      ilpiugrande:   "https://www.youtube.com/watch?v=6uYz0uesAGs",   // NBA History: ha ragione la chat
      tier2627:      "https://www.youtube.com/watch?v=JGfb3fPW03A",   // La tier list ufficiale NBA 26/27 (live del 19 ottobre 2026)
      tierlist:      "https://www.youtube.com/watch?v=JGfb3fPW03A",   // la stessa live di ottobre: è quella che si giudica, non la live della resa dei conti
      npc:           "https://www.youtube.com/watch?v=5VTZ2pE52X0",   // I primi giorni della nuova stagione
      wanted:        "https://www.youtube.com/watch?v=HEXIsDENKZ4"    // Le vostre hot takes
    } },

  // i social compaiono in fondo alle pagine pubbliche; quelli senza indirizzo non si vedono
  social: [
    { nome: "YOUTUBE",   url: "https://www.youtube.com/@TheSwishClub" },
    { nome: "TWITCH",    url: "https://www.twitch.tv/theswishclub" },
    { nome: "INSTAGRAM", url: "https://www.instagram.com/the_swish_club/" },
    { nome: "TIKTOK",    url: "https://www.tiktok.com/@theswishclub" },
    { nome: "DISCORD",   url: "https://discord.gg/jtxr9Um4Xg" }
  ],

  // raccolta dei voti del sito con un Modulo Google (vedi LEGGIMI-QUINTETTO.txt). Finché è vuoto
  // il voto resta sul dispositivo di chi gioca e il quintetto della community usa solo la scelta della community (dalla chat).
  voto: {
    modulo: "https://docs.google.com/forms/d/e/1FAIpQLScDZVEh0qg0a_1kJAqhwwFpEeRUkQDuahdtdC1iqiEIhAUZig/formResponse",   // modulo «TSC · voti del sito» (account evox.gg)
    campoRuolo: "entry.1566185397",
    campoGiocatore: "entry.1301158404",
    foglio: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR2lf9qwXQsouSFztZAniZOg_k5G_WqHri17WSD6FUQxZnxB-b5sHh4xvN6myeKO-gRQ-B-11puh5lg/pub?output=csv",   // «TSC · voti del sito (risposte)», pubblicato sul web in CSV
    pesoChat: 30                      // la scelta della community (dalla chat) vale come questi voti di partenza, divisi in percentuale
  }
};
