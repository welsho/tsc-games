/* =====================================================================================
   TSC GAMES · TSCFUFU: IL MIGLIOR PLAY DELLA STORIA NBA — dati della puntata
   -------------------------------------------------------------------------------------
   64 playmaker, sfide uno contro uno a eliminazione: ne resta uno solo.
   La chat vota con !1 (giocatore di sinistra) e !2 (giocatore di destra); i quattro del club
   mettono il loro voto dal menu della regia; chi passa lo decide SEMPRE la regia con un clic
   sul giocatore.

   COME SI COMPILA UN GIOCATORE
     id        nome del file del ritratto nella cartella play/ (es. "magic" → play/magic.png)
               Il ritratto è un PNG scontornato (fondo trasparente), busto con il volto in alto.
               Se il file manca, sulla scheda compare la mascotte. Dopo aver aggiunto o cambiato
               un ritratto fare doppio clic su «MISURA RITRATTI.bat».
     nome      nome e cognome come compaiono sulla targhetta
     corto     nome breve per il tabellone
     anni      anni in NBA
     squadre   le squadre principali
     palmares  da 2 a 4 voci brevi: titoli, premi, All-Star, record
     medie     medie in carriera in NBA (stagione regolare): [punti, assist, recuperi] a partita; recuperi null se non venivano registrati

   L'ordine dell'elenco è il ranking di partenza: i primi «teste» (16) sono le teste di serie
   e al sorteggio non si incontrano tra loro al primo turno.
   Palmarès controllati a dicembre 2026: ricontrollare i giocatori ancora in attività.
   ===================================================================================== */
window.TSC_PLAY = {
  ruolo: "play",                     // il posto nel quintetto (vedi dati-quintetto.js)
  cartella: "play",                  // cartella dei ritratti
  marchio: "TSCFUFU",
  etichettaCampione: "IL MIGLIOR PLAY DI SEMPRE",
  medieNomi: ["PUNTI", "ASSIST", "RECUPERI"],
  titolo: "IL MIGLIOR PLAY",
  titolo2: "DELLA STORIA NBA",
  sottotitolo: "64 PLAYMAKER. NE RESTA UNO SOLO.",

  canaleLive: "theswishclub",        // canale Twitch del bottone TSC LIVE
  canale: "",                        // canale da collegare da solo all'apertura (di solito vuoto)

  durata: 30,                        // secondi di voto della chat per ogni sfida
  durataFinale: 45,                  // secondi di voto nella finale
  autoAvanti: 4,                     // dopo il clic su chi passa, la sfida successiva parte da sola dopo questi secondi (0 = solo a mano)
  teste: 16,                         // quante teste di serie (i primi dell'elenco) non si incontrano al primo turno
  suoni: true,                       // effetti sonori leggeri (tasto S per silenziarli in diretta)

  // i quattro del club: il loro voto si mette dal menu della regia e si vede a schermo
  club: ["LORENZO", "PROF", "EDITOR", "PASQUALE"],

  // i tre ritratti della schermata d'apertura
  copertina: ["magic", "iverson", "curry"],

  giocatori: [
    { id: "rose",       nome: "DERRICK ROSE",      corto: "ROSE",        anni: "2008-2024", squadre: "BULLS · KNICKS · TIMBERWOLVES", medie: [17.4, 5.2, 0.7], palmares: ["MVP 2011, IL PIÙ GIOVANE DI SEMPRE", "ROOKIE DELL'ANNO 2009", "3× ALL-STAR"] },
    { id: "westbrook",  nome: "RUSSELL WESTBROOK", corto: "WESTBROOK",   anni: "2008-2026", squadre: "THUNDER · ROCKETS · LAKERS · NUGGETS", medie: [20.9, 8.0, 1.6], palmares: ["MVP 2017", "9× ALL-STAR", "RECORD DI TRIPLE DOPPIE", "2× MIGLIOR MARCATORE"] },
    { id: "paul",       nome: "CHRIS PAUL",        corto: "PAUL",        anni: "2005-2026", squadre: "HORNETS · CLIPPERS · ROCKETS · SUNS", medie: [16.8, 9.2, 2.0], palmares: ["12× ALL-STAR", "5× LEADER NEGLI ASSIST", "6× LEADER NEI RECUPERI", "ROOKIE DELL'ANNO 2006"] },
    { id: "thomas",     nome: "ISIAH THOMAS",      corto: "I. THOMAS",   anni: "1981-1994", squadre: "PISTONS", medie: [19.2, 9.3, 1.9], palmares: ["2 TITOLI NBA (1989, 1990)", "MVP DELLE FINALS 1990", "12× ALL-STAR"] },
    { id: "robertson",  nome: "OSCAR ROBERTSON",   corto: "ROBERTSON",   anni: "1960-1974", squadre: "ROYALS · BUCKS", medie: [25.7, 9.5, null], palmares: ["TITOLO NBA 1971", "MVP 1964", "12× ALL-STAR", "TRIPLA DOPPIA DI MEDIA NEL 1962"] },
    { id: "stockton",   nome: "JOHN STOCKTON",     corto: "STOCKTON",    anni: "1984-2003", squadre: "JAZZ", medie: [13.1, 10.5, 2.2], palmares: ["RECORD ASSOLUTO DI ASSIST E RECUPERI", "10× ALL-STAR", "9× LEADER NEGLI ASSIST"] },
    { id: "magic",      nome: "MAGIC JOHNSON",     corto: "MAGIC",       anni: "1979-1996", squadre: "LAKERS", medie: [19.5, 11.2, 1.9], palmares: ["5 TITOLI NBA", "3× MVP", "3× MVP DELLE FINALS", "12× ALL-STAR"] },
    { id: "curry",      nome: "STEPHEN CURRY",     corto: "CURRY",       anni: "2009-OGGI", squadre: "WARRIORS", medie: [24.8, 6.3, 1.5], palmares: ["4 TITOLI NBA", "2× MVP (2016 ALL'UNANIMITÀ)", "MVP DELLE FINALS 2022", "RECORD DI TRIPLE SEGNATE"] },
    { id: "kidd",       nome: "JASON KIDD",        corto: "KIDD",        anni: "1994-2013", squadre: "MAVERICKS · SUNS · NETS · KNICKS", medie: [12.6, 8.7, 1.9], palmares: ["TITOLO NBA 2011", "10× ALL-STAR", "5× LEADER NEGLI ASSIST", "CO-ROOKIE DELL'ANNO 1995"] },
    { id: "cousy",      nome: "BOB COUSY",         corto: "COUSY",       anni: "1950-1963", squadre: "CELTICS", medie: [18.4, 7.5, null], palmares: ["6 TITOLI NBA", "MVP 1957", "13× ALL-STAR", "8× LEADER NEGLI ASSIST"] },
    { id: "nash",       nome: "STEVE NASH",        corto: "NASH",        anni: "1996-2014", squadre: "SUNS · MAVERICKS · LAKERS", medie: [14.3, 8.5, 0.7], palmares: ["2× MVP (2005, 2006)", "8× ALL-STAR", "5× LEADER NEGLI ASSIST"] },
    { id: "maravich",   nome: "PETE MARAVICH",     corto: "MARAVICH",    anni: "1970-1980", squadre: "HAWKS · JAZZ · CELTICS", medie: [24.2, 5.4, 1.4], palmares: ["5× ALL-STAR", "MIGLIOR MARCATORE 1977", "RECORD DI PUNTI NCAA"] },
    { id: "parker",     nome: "TONY PARKER",       corto: "PARKER",      anni: "2001-2019", squadre: "SPURS · HORNETS", medie: [15.5, 5.6, 0.8], palmares: ["4 TITOLI NBA", "MVP DELLE FINALS 2007", "6× ALL-STAR"] },
    { id: "rondo",      nome: "RAJON RONDO",       corto: "RONDO",       anni: "2006-2022", squadre: "CELTICS · LAKERS · PELICANS", medie: [9.8, 7.9, 1.6], palmares: ["2 TITOLI NBA (2008, 2020)", "4× ALL-STAR", "3× LEADER NEGLI ASSIST"] },
    { id: "irving",     nome: "KYRIE IRVING",      corto: "IRVING",      anni: "2011-OGGI", squadre: "CAVALIERS · CELTICS · NETS · MAVERICKS", medie: [23.7, 5.6, 1.3], palmares: ["TITOLO NBA 2016", "9× ALL-STAR", "ROOKIE DELL'ANNO 2012"] },
    { id: "iverson",    nome: "ALLEN IVERSON",     corto: "IVERSON",     anni: "1996-2010", squadre: "76ERS · NUGGETS", medie: [26.7, 6.2, 2.2], palmares: ["MVP 2001", "11× ALL-STAR", "4× MIGLIOR MARCATORE", "ROOKIE DELL'ANNO 1997"] },
    { id: "jackson",    nome: "MARK JACKSON",      corto: "M. JACKSON",  anni: "1987-2004", squadre: "KNICKS · PACERS · CLIPPERS", medie: [9.6, 8.0, 1.2], palmares: ["ROOKIE DELL'ANNO 1988", "ALL-STAR 1989", "LEADER NEGLI ASSIST 1997"] },
    { id: "payton",     nome: "GARY PAYTON",       corto: "PAYTON",      anni: "1990-2007", squadre: "SUPERSONICS · LAKERS · HEAT", medie: [16.3, 6.7, 1.8], palmares: ["TITOLO NBA 2006", "DIFENSORE DELL'ANNO 1996", "9× ALL-STAR", "9× PRIMO QUINTETTO DIFENSIVO"] },
    { id: "miller",     nome: "ANDRE MILLER",      corto: "A. MILLER",   anni: "1999-2016", squadre: "CAVALIERS · NUGGETS · 76ERS · BLAZERS", medie: [12.5, 6.5, 1.2], palmares: ["LEADER NEGLI ASSIST 2002", "PRIMO QUINTETTO ROOKIE 2000", "MAI ALL-STAR"] },
    { id: "bibby",      nome: "MIKE BIBBY",        corto: "BIBBY",       anni: "1998-2012", squadre: "GRIZZLIES · KINGS · HAWKS", medie: [14.7, 5.5, 1.2], palmares: ["PRIMO QUINTETTO ROOKIE 1999", "FINALI DI CONFERENCE 2002", "MAI ALL-STAR"] },
    { id: "jwilliams",  nome: "JASON WILLIAMS",    corto: "J. WILLIAMS", anni: "1998-2011", squadre: "KINGS · GRIZZLIES · HEAT · MAGIC", medie: [10.5, 5.9, 1.2], palmares: ["TITOLO NBA 2006", "«WHITE CHOCOLATE»", "PRIMO QUINTETTO ROOKIE 1999"] },
    { id: "hornacek",   nome: "JEFF HORNACEK",     corto: "HORNACEK",    anni: "1986-2000", squadre: "SUNS · 76ERS · JAZZ", medie: [14.5, 4.9, 1.4], palmares: ["ALL-STAR 1992", "2 FINALS (1997, 1998)", "2× VINCITORE DELLA GARA DA TRE"] },
    { id: "conley",     nome: "MIKE CONLEY",       corto: "CONLEY",      anni: "2007-OGGI", squadre: "GRIZZLIES · JAZZ · TIMBERWOLVES · CELTICS", medie: [13.6, 5.5, 1.3], palmares: ["ALL-STAR 2021", "SECONDO QUINTETTO DIFENSIVO 2013", "4× PREMIO SPORTIVITÀ"] },
    { id: "wall",       nome: "JOHN WALL",         corto: "WALL",        anni: "2010-2023", squadre: "WIZARDS · ROCKETS · CLIPPERS", medie: [18.7, 8.9, 1.6], palmares: ["5× ALL-STAR", "ALL-NBA 2017", "PRIMA SCELTA 2010", "GARA DELLE SCHIACCIATE 2014"] },
    { id: "dwilliams",  nome: "DERON WILLIAMS",    corto: "D. WILLIAMS", anni: "2005-2017", squadre: "JAZZ · NETS · MAVERICKS", medie: [16.3, 8.1, 1.0], palmares: ["3× ALL-STAR", "2× ALL-NBA", "2 ORI OLIMPICI"] },
    { id: "lillard",    nome: "DAMIAN LILLARD",    corto: "LILLARD",     anni: "2012-OGGI", squadre: "TRAIL BLAZERS · BUCKS", medie: [25.1, 6.7, 1.0], palmares: ["9× ALL-STAR", "ROOKIE DELL'ANNO 2013", "MVP DELL'ALL-STAR GAME 2024", "7× ALL-NBA"] },
    { id: "frazier",    nome: "WALT FRAZIER",      corto: "FRAZIER",     anni: "1967-1980", squadre: "KNICKS · CAVALIERS", medie: [18.9, 6.1, 1.9], palmares: ["2 TITOLI NBA (1970, 1973)", "7× ALL-STAR", "7× PRIMO QUINTETTO DIFENSIVO"] },
    { id: "west",       nome: "JERRY WEST",        corto: "WEST",        anni: "1960-1974", squadre: "LAKERS", medie: [27.0, 6.7, null], palmares: ["TITOLO NBA 1972", "MVP DELLE FINALS 1969", "14× ALL-STAR", "È IL LOGO DELLA NBA"] },
    { id: "billups",    nome: "CHAUNCEY BILLUPS",  corto: "BILLUPS",     anni: "1997-2014", squadre: "PISTONS · NUGGETS · KNICKS", medie: [15.2, 5.4, 1.0], palmares: ["TITOLO NBA 2004", "MVP DELLE FINALS 2004", "5× ALL-STAR"] },
    { id: "kjohnson",   nome: "KEVIN JOHNSON",     corto: "K. JOHNSON",  anni: "1987-2000", squadre: "CAVALIERS · SUNS", medie: [17.9, 9.1, 1.5], palmares: ["3× ALL-STAR", "5× ALL-NBA", "FINALS 1993", "GIOCATORE PIÙ MIGLIORATO 1989"] },
    { id: "hardaway",   nome: "TIM HARDAWAY",      corto: "HARDAWAY",    anni: "1989-2003", squadre: "WARRIORS · HEAT", medie: [17.7, 8.2, 1.6], palmares: ["5× ALL-STAR", "PRIMO QUINTETTO ALL-NBA 1997", "IL «KILLER CROSSOVER»"] },
    { id: "archibald",  nome: "NATE ARCHIBALD",    corto: "ARCHIBALD",   anni: "1970-1984", squadre: "ROYALS · KINGS · CELTICS", medie: [18.8, 7.4, 1.1], palmares: ["TITOLO NBA 1981", "6× ALL-STAR", "LEADER IN PUNTI E ASSIST NEL 1973"] },
    { id: "wilkens",    nome: "LENNY WILKENS",     corto: "WILKENS",     anni: "1960-1975", squadre: "HAWKS · SUPERSONICS · CAVALIERS", medie: [16.5, 6.7, null], palmares: ["9× ALL-STAR", "MVP DELL'ALL-STAR GAME 1971", "LEADER NEGLI ASSIST 1970"] },
    { id: "cheeks",     nome: "MAURICE CHEEKS",    corto: "CHEEKS",      anni: "1978-1993", squadre: "76ERS · SPURS · KNICKS", medie: [11.1, 6.7, 2.1], palmares: ["TITOLO NBA 1983", "4× ALL-STAR", "4× PRIMO QUINTETTO DIFENSIVO"] },
    { id: "lowry",      nome: "KYLE LOWRY",        corto: "LOWRY",       anni: "2006-2026", squadre: "RAPTORS · ROCKETS · HEAT · 76ERS", medie: [13.8, 6.0, 1.3], palmares: ["TITOLO NBA 2019", "6× ALL-STAR", "ORO OLIMPICO 2016"] },
    { id: "holiday",    nome: "JRUE HOLIDAY",      corto: "HOLIDAY",     anni: "2009-OGGI", squadre: "76ERS · PELICANS · BUCKS · CELTICS", medie: [15.9, 6.2, 1.4], palmares: ["2 TITOLI NBA (2021, 2024)", "2× ALL-STAR", "6× QUINTETTI DIFENSIVI", "2 ORI OLIMPICI"] },
    { id: "haliburton", nome: "TYRESE HALIBURTON", corto: "HALIBURTON",  anni: "2020-OGGI", squadre: "KINGS · PACERS", medie: [17.5, 8.8, 1.5], palmares: ["2× ALL-STAR", "LEADER NEGLI ASSIST 2024", "FINALS 2025", "ORO OLIMPICO 2024"] },
    { id: "rubio",      nome: "RICKY RUBIO",       corto: "RUBIO",       anni: "2011-2023", squadre: "TIMBERWOLVES · JAZZ · SUNS · CAVALIERS", medie: [10.8, 7.4, 1.8], palmares: ["PRIMO QUINTETTO ROOKIE 2012", "CAMPIONE DEL MONDO 2019", "MVP DEI MONDIALI 2019"] },
    { id: "tporter",    nome: "TERRY PORTER",      corto: "T. PORTER",   anni: "1985-2002", squadre: "TRAIL BLAZERS · TIMBERWOLVES · SPURS", medie: [12.2, 5.6, 1.2], palmares: ["2× ALL-STAR", "2 FINALS (1990, 1992)"] },
    { id: "ajohnson",   nome: "AVERY JOHNSON",     corto: "A. JOHNSON",  anni: "1988-2004", squadre: "SPURS · WARRIORS · MAVERICKS", medie: [8.4, 5.5, 1.0], palmares: ["TITOLO NBA 1999", "IL CANESTRO DEL TITOLO IN GARA 5", "«LITTLE GENERAL»"] },
    { id: "djohnson",   nome: "DENNIS JOHNSON",    corto: "D. JOHNSON",  anni: "1976-1990", squadre: "SUPERSONICS · SUNS · CELTICS", medie: [14.1, 5.0, 1.3], palmares: ["3 TITOLI NBA", "MVP DELLE FINALS 1979", "5× ALL-STAR", "6× PRIMO QUINTETTO DIFENSIVO"] },
    { id: "cassell",    nome: "SAM CASSELL",       corto: "CASSELL",     anni: "1993-2008", squadre: "ROCKETS · BUCKS · TIMBERWOLVES · CELTICS", medie: [15.7, 6.0, 1.1], palmares: ["3 TITOLI NBA (1994, 1995, 2008)", "ALL-STAR 2004", "ALL-NBA 2004"] },
    { id: "davis",      nome: "BARON DAVIS",       corto: "B. DAVIS",    anni: "1999-2012", squadre: "HORNETS · WARRIORS · CLIPPERS", medie: [16.1, 7.2, 1.8], palmares: ["2× ALL-STAR", "2× LEADER NEI RECUPERI", "I WARRIORS «WE BELIEVE» 2007"] },
    { id: "marbury",    nome: "STEPHON MARBURY",   corto: "MARBURY",     anni: "1996-2009", squadre: "TIMBERWOLVES · NETS · SUNS · KNICKS", medie: [19.3, 7.6, 1.2], palmares: ["2× ALL-STAR", "2× ALL-NBA", "3 TITOLI IN CINA"] },
    { id: "nixon",      nome: "NORM NIXON",        corto: "NIXON",       anni: "1977-1989", squadre: "LAKERS · CLIPPERS", medie: [15.7, 8.3, 1.5], palmares: ["2 TITOLI NBA (1980, 1982)", "2× ALL-STAR"] },
    { id: "strickland", nome: "ROD STRICKLAND",    corto: "STRICKLAND",  anni: "1988-2005", squadre: "KNICKS · SPURS · BLAZERS · WIZARDS", medie: [13.2, 7.3, 1.5], palmares: ["LEADER NEGLI ASSIST 1998", "ALL-NBA 1998", "MAI ALL-STAR"] },
    { id: "vanexel",    nome: "NICK VAN EXEL",     corto: "VAN EXEL",    anni: "1993-2006", squadre: "LAKERS · NUGGETS · MAVERICKS", medie: [14.4, 6.6, 0.8], palmares: ["ALL-STAR 1998", "«NICK THE QUICK»"] },
    { id: "blaylock",   nome: "MOOKIE BLAYLOCK",   corto: "BLAYLOCK",    anni: "1989-2002", squadre: "NETS · HAWKS · WARRIORS", medie: [13.5, 6.7, 2.3], palmares: ["ALL-STAR 1994", "2× LEADER NEI RECUPERI", "6× QUINTETTI DIFENSIVI"] },
    { id: "bogues",     nome: "MUGGSY BOGUES",     corto: "BOGUES",      anni: "1987-2001", squadre: "BULLETS · HORNETS · WARRIORS · RAPTORS", medie: [7.7, 7.6, 1.5], palmares: ["1,60 M: IL PIÙ BASSO DELLA STORIA NBA", "14 STAGIONI IN NBA"] },
    { id: "murphy",     nome: "CALVIN MURPHY",     corto: "MURPHY",      anni: "1970-1983", squadre: "ROCKETS", medie: [17.9, 4.4, 1.5], palmares: ["ALL-STAR 1979", "1,75 M, HALL OF FAME", "95,8% AI LIBERI NEL 1981"] },
    { id: "rodgers",    nome: "GUY RODGERS",       corto: "RODGERS",     anni: "1958-1970", squadre: "WARRIORS · BULLS · BUCKS", medie: [11.7, 7.8, null], palmares: ["4× ALL-STAR", "2× LEADER NEGLI ASSIST", "20 ASSIST NEI 100 PUNTI DI WILT"] },
    { id: "lever",      nome: "FAT LEVER",         corto: "LEVER",       anni: "1982-1994", squadre: "TRAIL BLAZERS · NUGGETS · MAVERICKS", medie: [13.9, 6.2, 2.2], palmares: ["2× ALL-STAR", "ALL-NBA 1987", "43 TRIPLE DOPPIE"] },
    { id: "harper",     nome: "DEREK HARPER",      corto: "HARPER",      anni: "1983-1999", squadre: "MAVERICKS · KNICKS", medie: [13.3, 5.5, 1.6], palmares: ["2× SECONDO QUINTETTO DIFENSIVO", "FINALS 1994", "MAI ALL-STAR"] },
    { id: "kporter",    nome: "KEVIN PORTER",      corto: "K. PORTER",   anni: "1972-1983", squadre: "BULLETS · PISTONS · NETS", medie: [11.6, 8.1, 1.4], palmares: ["4× LEADER NEGLI ASSIST", "PRIMO A 1.000 ASSIST IN UNA STAGIONE", "29 ASSIST IN UNA PARTITA"] },
    { id: "young",      nome: "TRAE YOUNG",        corto: "YOUNG",       anni: "2018-OGGI", squadre: "HAWKS · WIZARDS", medie: [25.1, 9.8, 1.0], palmares: ["4× ALL-STAR", "LEADER NEGLI ASSIST 2025", "ALL-NBA 2022"] },
    { id: "garland",    nome: "DARIUS GARLAND",    corto: "GARLAND",     anni: "2019-OGGI", squadre: "CAVALIERS · CLIPPERS", medie: [18.9, 6.7, 1.1], palmares: ["2× ALL-STAR (2022, 2025)"] },
    { id: "ball",       nome: "LAMELO BALL",       corto: "BALL",        anni: "2020-OGGI", squadre: "HORNETS · TIMBERWOLVES", medie: [20.8, 7.3, 1.4], palmares: ["ROOKIE DELL'ANNO 2021", "ALL-STAR 2022"] },
    { id: "cunningham", nome: "CADE CUNNINGHAM",   corto: "CUNNINGHAM",  anni: "2021-OGGI", squadre: "PISTONS", medie: [22.5, 8.0, 1.1], palmares: ["PRIMA SCELTA 2021", "2× ALL-STAR (2025, 2026)", "PRIMO QUINTETTO ALL-NBA 2026"] },
    { id: "vanvleet",   nome: "FRED VANVLEET",     corto: "VANVLEET",    anni: "2016-OGGI", squadre: "RAPTORS · ROCKETS", medie: [14.9, 5.7, 1.4], palmares: ["TITOLO NBA 2019", "ALL-STAR 2022", "NON SCELTO AL DRAFT"] },
    { id: "dragic",     nome: "GORAN DRAGIĆ",      corto: "DRAGIĆ",      anni: "2008-2023", squadre: "SUNS · HEAT", medie: [13.3, 4.7, 0.9], palmares: ["ALL-STAR 2018", "ALL-NBA 2014", "PIÙ MIGLIORATO 2014", "ORO E MVP A EUROBASKET 2017"] },
    { id: "calderon",   nome: "JOSÉ CALDERÓN",     corto: "CALDERÓN",    anni: "2005-2019", squadre: "RAPTORS · MAVERICKS · KNICKS", medie: [8.9, 5.8, 0.8], palmares: ["RECORD: 98,1% AI LIBERI NEL 2009", "CAMPIONE DEL MONDO 2006"] },
    { id: "stoudamire", nome: "DAMON STOUDAMIRE",  corto: "STOUDAMIRE",  anni: "1995-2008", squadre: "RAPTORS · TRAIL BLAZERS · GRIZZLIES", medie: [13.4, 6.1, 1.1], palmares: ["ROOKIE DELL'ANNO 1996", "«MIGHTY MOUSE»"] },
    { id: "anderson",   nome: "KENNY ANDERSON",    corto: "ANDERSON",    anni: "1991-2005", squadre: "NETS · CELTICS · TRAIL BLAZERS", medie: [12.6, 6.1, 1.5], palmares: ["ALL-STAR 1994", "SECONDA SCELTA 1991"] },
    { id: "knight",     nome: "BREVIN KNIGHT",     corto: "KNIGHT",      anni: "1997-2009", squadre: "CAVALIERS · GRIZZLIES · BOBCATS", medie: [7.3, 6.1, 1.7], palmares: ["PRIMO QUINTETTO ROOKIE 1998", "PIÙ RECUPERI TOTALI IN NBA NEL 1998"] }
  ]
};
window.TSC_FUFU = window.TSC_FUFU || {}; window.TSC_FUFU.play = window.TSC_PLAY;   // registro dei TSCFUFU della serie
