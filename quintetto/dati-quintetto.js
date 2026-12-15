/* =====================================================================================
   TSC GAMES · IL QUINTETTO — la serie dei TSCFUFU
   -------------------------------------------------------------------------------------
   Ogni ruolo ha il suo TSCFUFU. Da qui leggono le pagine:
     quintetto.html            il quintetto di TSC: i campioni scelti in live dal club
     quintetto-community.html  il quintetto della community: voto sul sito + spinta della chat in live
     vota.html                 il sito dove ognuno gioca il suo TSCFUFU e manda il voto

   COME SI AGGIUNGE UN RUOLO GIÀ GIOCATO
     gioco     pagina del TSCFUFU di quel ruolo
     dati      file con l'elenco dei giocatori
     cartella  cartella dei ritratti (dentro c'è anche misure.js)
     video     indirizzo YouTube della puntata (anche vuoto)
   Il risultato della live arriva dal pulsante «SALVA RISULTATO» del gioco: è il file
   risultati/tscfufu-<id>.js. Finché manca, il ruolo resta «PROSSIMAMENTE».
   ===================================================================================== */
window.TSC_QUINTETTO = {
  titoloTsc: "IL QUINTETTO DI TSC",
  sottoTsc: "I MIGLIORI DI SEMPRE, SCELTI IN LIVE DAL CLUB",
  titoloCommunity: "IL QUINTETTO DELLA COMMUNITY",
  sottoCommunity: "SCELTO DA VOI: VOTO SUL SITO + CHAT IN LIVE",

  ruoli: [
    { id: "play",       nome: "PLAYMAKER",   gioco: "uwufufu-play.html", dati: "dati-uwufufu.js", cartella: "play", video: "" },
    { id: "guardia",    nome: "GUARDIA" },
    { id: "alapiccola", nome: "ALA PICCOLA" },
    { id: "alagrande",  nome: "ALA GRANDE" },
    { id: "centro",     nome: "CENTRO" },
    { id: "sesto",      nome: "SESTO UOMO", panchina: true },
    { id: "allenatore", nome: "ALLENATORE", panchina: true }
  ],

  // YouTube: se «video» è vuoto il riquadro fa girare gli ultimi video del canale;
  // con gli indirizzi delle puntate TSCFUFU (qui o nei ruoli) fa girare quelli.
  youtube: { canale: "https://www.youtube.com/@TheSwishClub", idCanale: "UCaOZ4-3Dk1ygkF7hxtt6jYQ", video: [] },

  // i social compaiono in fondo alle pagine pubbliche; quelli senza indirizzo non si vedono
  social: [
    { nome: "YOUTUBE",   url: "https://www.youtube.com/@TheSwishClub" },
    { nome: "TWITCH",    url: "https://www.twitch.tv/theswishclub" },
    { nome: "INSTAGRAM", url: "https://www.instagram.com/the_swish_club/" },
    { nome: "TIKTOK",    url: "https://www.tiktok.com/@theswishclub" },
    { nome: "DISCORD",   url: "https://discord.gg/jtxr9Um4Xg" }
  ],

  // raccolta dei voti del sito con un Modulo Google (vedi LEGGIMI-QUINTETTO.txt). Finché è vuoto
  // il voto resta sul dispositivo di chi gioca e il quintetto della community usa solo la chat in live.
  voto: {
    modulo: "",                       // indirizzo che finisce con /formResponse
    campoRuolo: "",                   // es. "entry.123456789"
    campoGiocatore: "",               // es. "entry.987654321"
    foglio: "",                       // foglio delle risposte pubblicato sul web in formato CSV
    spintaChat: 2                     // ogni sfida vinta in chat durante la live vale questi voti
  }
};
