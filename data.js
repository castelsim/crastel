/* ============================================================
   CRASTEL — DATASET CENTRALE
   Fonte unica del sito. Aggiungere un lavoro = aggiungere un oggetto
   a WORKS: catalogo, filtri, schede, player e "prossima scheda" si
   rigenerano da soli.

   VERIFICA DELLE FONTI (aggiornata al 14/08/2026)
   [CERTO]         = fonte aperta e letta direttamente
   [DA VERIFICARE] = da confermare con Marco/Simone
   ============================================================ */

const STUDIO = {
  name: "CRASTEL",
  claim: "Musica originale per film, documentari e serie",
  base: "Bassano del Grappa, Italia",
  email: "crastelstudio@gmail.com",

  /* Bio dello studio — BOZZA da rivedere con Marco e Simone.
     Costruita solo su fatti verificati; nessuna frase su metodo di lavoro. */
  bio: [
    "CRASTEL è lo studio di composizione per immagini di Marco Crivellaro e Simone Castellan, a Bassano del Grappa.",
    "Scriviamo musica originale per film, serie e documentari: temi per pianoforte e archi, elettronica e sound design, dalla prima idea al mix finale.",
    "Le nostre musiche accompagnano produzioni distribuite da Netflix, documentari premiati nei festival internazionali di montagna e cortometraggi selezionati in rassegne italiane e straniere.",
  ],

  members: [
    {
      name: "Marco Crivellaro",
      alias: "Marcus Grimm",
      role: "Composizione, pianoforte, orchestrazione",
      /* Ritagli scelti da Simone nell'editor il 18/08: occhi al 36% del cerchio in
         entrambi i ritratti, così i due medaglioni risultano allineati fra loro. */
      ritratto: "assets/ritratto-marco.jpg",
      ritrattoGrande: "assets/ritratto-marco-g.jpg",
      fotografo: "Antonio Campanella",
      /* BOZZA — tutto verificato: OperaEstate, La Nazione, Rockit, La Valigetta */
      bio: [
        "Diplomato con lode in composizione al Conservatorio «Agostino Steffani» di Castelfranco Veneto.",
        "Firma musiche per serie, documentari e cortometraggi. Come Marcus Grimm pubblica dal 2018 il proprio repertorio strumentale: «2 Planets» (2019), registrato al Teatro delle Voci di Treviso e masterizzato ad Abbey Road, e «BOSCO SESSION» (2025), esibendosi in numerosi festival fra cui Operaestate, Time Zones Festival e Porte Aperte Festival.",
        "Nel 2025 ha vinto il Premio Mercurio d'Argento della Città di Massa con una partitura ispirata alla strage di Beslan; nel 2023 il primo premio «Your sound for silents» al Lago Film Fest.",
      ],
    },
    {
      name: "Simone Castellan",
      alias: null,
      role: "Programmazione musicale, sound design e post produzione",
      ritratto: "assets/ritratto-simone.jpg",
      ritrattoGrande: "assets/ritratto-simone-g.jpg",
      fotografo: null,
      /* BOZZA — da completare con formazione e lavori scelti da Simone */
      bio: [
        "Compositore e sound designer. In studio segue programmazione musicale, sound design e post produzione.",
        "Nel 2020 è fra i tre autori premiati a «Sounds of Silences», concorso internazionale di composizione per le immagini del Romaeuropa Festival con Edison Studio e la Cineteca di Bologna, scelto su 162 candidature da 36 Paesi: la sua partitura è stata eseguita dal vivo in sincrono con le immagini all'Ex Mattatoio di Roma.",
      ],
    },
  ],

  links: {
    youtube: "https://www.youtube.com/@crastel3827",
    spotify: "https://open.spotify.com/artist/5VxcMXYiq5CqGUnfnWoj9B",
    spotifyMarco: "https://open.spotify.com/artist/6zOh1DcaVttzIVNSjVspeU",
    facebook: "https://www.facebook.com/crastel",
    linktree: "https://linktr.ee/crastel",
  },
};

const WORKS = [
  {
    slug: "alex-schwazer",
    title: "Il caso Alex Schwazer",
    titleEn: "Running for the Truth: Alex Schwazer",
    year: "2023",
    gruppo: "Serie",
    type: "Serie documentaria",
    typeLine: "Netflix — 4 episodi",
    featured: true,
    order: 1,

    director: "Massimo Cappello", // [CERTO] Sky TG24, ANSA
    production: "Indigo Stories", // [CERTO]
    distributor: "Netflix",

    contributi: [["Musiche", "Marco Crivellaro e Simone Castellan"]],
    role: ["Brano originale «Evo»"], // [CERTO 14/08] confermato da Simone
    firma: "Marco Crivellaro e Simone Castellan", // [CERTO] accrediti Spotify
    awards: [],

    vicende: [
      { data: "2023-04-07", tipo: "stampa", cosa: "La recensione di Cinefilos", testata: "Cinefilos", url: "https://www.cinefilos.it/serie-tv/recensione/il-caso-alex-schwazer-568219" },
      { data: "2023-04-13", tipo: "uscita", cosa: "Esce su Netflix in quattro episodi" },
      { data: "2023-04-12", tipo: "stampa", cosa: "L'ANSA annuncia l'arrivo della docuserie", testata: "ANSA", url: "https://www.ansa.it/sito/notizie/cultura/tv/2023/04/12/il-caso-alex-schwazer-arriva-su-netflix-la-docuserie_102c22e9-9e9f-401d-9d32-dfc981ca138b.html" },
      { data: "2023-04-24", tipo: "stampa", cosa: "Rivista Undici: «Il caso Alex Schwazer e la violenza della gogna»", testata: "Rivista Undici", url: "https://www.rivistaundici.com/2023/04/24/alex-schwazer-serie-netflix/" },
      { data: "2023-04-13", tipo: "stampa", cosa: "Sky TG24 dà notizia dell'uscita in quattro episodi", testata: "Sky TG24", url: "https://tg24.sky.it/spettacolo/serie-tv/2023/04/13/il-caso-alex-schwazer-serie-tv" },
      { data: "2023-04-13", tipo: "stampa", cosa: "La recensione di Movieplayer, «la lunga marcia della verità»", testata: "Movieplayer", url: "https://movieplayer.it/articoli/il-caso-alex-schwazer-recensione-serie-tv-netflix_29387/" },
      { data: "2023-05", tipo: "stampa", cosa: "La recensione di Kalporz", testata: "Kalporz", url: "https://www.kalporz.com/2023/05/il-caso-alex-schwazer/" },
      { data: "2023", tipo: "stampa", cosa: "Runlovers racconta la docuserie", testata: "Runlovers", url: "https://runlovers.it/2023/il-caso-schwazer-la-docu-serie-netflix/" },
    ],

    cover: "assets/clean-f-Egf2hQq3Km8-2.jpg",
    focus: "center 24%",
    stills: ["assets/yt-Egf2hQq3Km8.jpg"],

    trailer: {
      platform: "youtube",
      id: "aXWi3--bsq8",
      channel: "Netflix Italia",
      url: "https://www.youtube.com/watch?v=aXWi3--bsq8",
      embedUrl: "https://www.youtube-nocookie.com/embed/aXWi3--bsq8",
      label: "Trailer ufficiale",
    },
    soundtrack: {
      // [CERTO] su Spotify «Evo» è accreditato a Marco Crivellaro e Simone Castellan
      spotify: "https://open.spotify.com/track/4egTVlSWUyAmmIIEL29bZJ",
      appleMusic: "https://music.apple.com/it/album/evo-single/1789223808",
      tracks: 1,
      label: "Ascolta «Evo», il brano nella serie",
    },

    description:
      "La ricostruzione del caso di doping più discusso dell'atletica italiana: quattro episodi fra inchiesta giudiziaria e ritratto umano. Nella serie è entrato «Evo».",
    credits: [
      ["Regia", "Massimo Cappello"],
      ["Produzione", "Indigo Stories"],
      ["Distribuzione", "Netflix — 13 aprile 2023"],
      ["Brano nella serie", "Evo"],
    ],
  },

  {
    slug: "il-caso-yara",
    title: "Il caso Yara: oltre ogni ragionevole dubbio",
    titleEn: "The Yara Gambirasio Case: Beyond Reasonable Doubt",
    year: "2024",
    gruppo: "Serie",
    type: "Serie documentaria",
    typeLine: "Netflix — 5 episodi",
    featured: true,
    order: 2,

    director: "Gianluca Neri", // [CERTO] Wikipedia
    production: "Quarantadue", // [CERTO]
    distributor: "Netflix",

    role: ["Musiche"], // [DA VERIFICARE] quale brano, come per Schwazer
    awards: [],

    vicende: [
      { data: "2024-07-15", tipo: "stampa", cosa: "La recensione di Cinefilos", testata: "Cinefilos", url: "https://www.cinefilos.it/serie-tv/recensione/il-caso-yara-631962" },
      { data: "2024-07-16", tipo: "uscita", cosa: "Esce su Netflix in cinque episodi" },
      { data: "2024-07-27", tipo: "stampa", cosa: "Prima Bergamo: «fa discutere mezza Italia, ma è bello oltre ogni dubbio»", testata: "Prima Bergamo", url: "https://primabergamo.it/attualita/il-caso-yara-su-netflix-fa-discutere-mezza-italia-ma-e-bello-oltre-ogni-dubbio/" },
      { data: "2024-07", tipo: "stampa", cosa: "Il Messaggero segue l'uscita e le polemiche", testata: "il Messaggero", url: "https://www.ilmessaggero.it/spettacoli/serietv/yara_gambirasio_serie_netflix_dove_vederla_polemiche_perche-8244907.html" },
      { data: "2024", tipo: "stampa", cosa: "L'analisi di Rivista Studio", testata: "Rivista Studio", url: "https://www.rivistastudio.com/il-caso-yara-documentario-netflix/" },
    ],

    cover: "assets/clean-f-CXoJFIlEAtc-3.jpg",
    focus: "center 30%",
    stills: [],

    trailer: {
      platform: "youtube",
      id: "CXoJFIlEAtc",
      channel: "Netflix Italia",
      url: "https://www.youtube.com/watch?v=CXoJFIlEAtc",
      embedUrl: "https://www.youtube-nocookie.com/embed/CXoJFIlEAtc",
      label: "Trailer ufficiale",
    },
    soundtrack: {},

    description:
      "Cinque episodi sul caso giudiziario italiano più seguito dell'ultimo decennio, costruiti su sessanta faldoni di atti e sulle testimonianze di chi l'ha vissuto da dentro.",
    credits: [
      ["Regia", "Gianluca Neri"],
      ["Produzione", "Quarantadue"],
      ["Distribuzione", "Netflix — 16 luglio 2024"],
    ],
  },

  {
    slug: "immenso-blu",
    title: "Immenso Blu",
    titleEn: null,
    year: "2021",
    gruppo: "Docufilm",
    type: "Documentario",
    typeLine: "Documentario di spedizione",
    featured: true,
    order: 3,

    director: "Manrico Dell'Agnola", // [CERTO]
    production: "",
    distributor: "",

    contributi: [["Musiche", "Marco Crivellaro"], ["Voce", "Enrica Bacchia"]],
    role: ["Musica originale"],
    firma: "Marco Crivellaro", // [CERTO] crediti del film
    awards: [
      "Vincitore — Mountain Film Festival, Verona", // [CERTO] Lo Scarpone (CAI)
      "Menzione speciale della giuria — Swiss Mountain Film Festival",
    ],
    press: [
      { testata: "Lo Scarpone — CAI", titolo: "Il documentario vincitore del Mountain Film Festival di Verona",
        url: "https://www.loscarpone.cai.it/dettaglio/mountain-film-festival-verona/" },
      { testata: "Radio Più", titolo: "Immenso Blu premiato al Swiss Mountain Film Festival",
        url: "https://www.radiopiu.net/wordpress/immenso-blu-premiato-al-swiss-mountain-film-festival-lultima-fatica-docu-filmica-di-manrico-dellagnola-riceve-la-menzione-speciale-della-giuria/" },
      { testata: "il Dolomiti", titolo: "«Immenso blu», la mostra con le foto della spedizione Antartide 2020 arriva in provincia",
        url: "https://www.ildolomiti.it/cultura/2025/immenso-blu-arriva-in-provincia-la-mostra-con-le-foto-scattate-dal-fotografo-e-alpinista-manrico-dellagnola-durante-la-spedizione-antartide-2020-esperienza-grandiosa" },
      { testata: "Bellunopress", titolo: "L'Antartide approda a Mel con una mostra e un docu-film a Camminando Festival",
        url: "https://www.bellunopress.it/2025/06/10/immenso-blu-lantartide-approda-a-mel-con-una-mostra-e-un-docu-film-a-camminando-festival/" },
      { testata: "Bellunopress", titolo: "Serata dedicata all'avventura con Manrico Dell'Agnola, in Nevegal",
        url: "https://www.bellunopress.it/2024/01/02/serata-dedicata-allavventura-con-manrico-dellagnola-venerdi-in-nevegal/" },
    ],

    vicende: [
      { data: "2025", tipo: "stampa", cosa: "Il Dolomiti racconta la mostra con gli scatti della spedizione", testata: "il Dolomiti", url: "https://www.ildolomiti.it/cultura/2025/immenso-blu-arriva-in-provincia-la-mostra-con-le-foto-scattate-dal-fotografo-e-alpinista-manrico-dellagnola-durante-la-spedizione-antartide-2020-esperienza-grandiosa" },
      { data: "2025-06-10", tipo: "proiezione", cosa: "Mostra e proiezione a Mel per il Camminando Festival", testata: "Bellunopress", url: "https://www.bellunopress.it/2025/06/10/immenso-blu-lantartide-approda-a-mel-con-una-mostra-e-un-docu-film-a-camminando-festival/" },
      { data: "2024-01-02", tipo: "proiezione", cosa: "Serata in Nevegal", testata: "Bellunopress", url: "https://www.bellunopress.it/2024/01/02/serata-dedicata-allavventura-con-manrico-dellagnola-venerdi-in-nevegal/" },
      { data: "2022-03-22", tipo: "proiezione", cosa: "Cinema Sivori di Genova, con la mostra «Antarctica 2020» al Galata: i musicisti della colonna sonora suonano dal vivo", testata: "Università di Genova", url: "https://unige.it/en/news/15472-antarctica-2020-and-immense-blue" },
      { data: "2022-03-07", tipo: "stampa", cosa: "GenovaToday presenta la mostra al Galata e la proiezione", testata: "GenovaToday", url: "https://www.genovatoday.it/eventi/antarctica-reportage-spedizione-galata-museo-mare.html" },
      { data: "2021-11-26", tipo: "proiezione", cosa: "Teatro Sociale Villani di Biella, con il CAI: la colonna sonora dal vivo con Marco Crivellaro, Enrica Bacchia e Federico Motta", testata: "Newsbiella", url: "https://www.newsbiella.it/2021/11/24/leggi-notizia/argomenti/cultura-e-spettacoli/articolo/al-sociale-con-il-cai-il-film-dellantartide-del-biellese-gian-luca-cavalli.html" },
      { data: "2021-10-17", tipo: "proiezione", cosa: "Teatro Dino Buzzati di Belluno, con Marco Crivellaro al pianoforte ed Enrica Bacchia alla voce", testata: "Fondazione Teatri delle Dolomiti", url: "https://www.fondazioneteatridolomiti.it/event/proiezione-del-film-di-manrico-dellagnola-immenso-blu/" },
      { data: "2021-08-24", tipo: "stampa", cosa: "Il Gazzettino racconta la menzione in Svizzera e annuncia la serata di Belluno con gli autori della colonna sonora", testata: "Il Gazzettino", url: "https://www.ilgazzettino.it/pay/lettere_pay/cinema_bello_e_ricco_di_sorprese_il_viaggio_del_cortometraggio_l_immenso_blu-6153965.html" },
      { data: "2021", tipo: "proiezione", cosa: "Serata al Teatro Dina Orsi per il CAI di Conegliano, con Marco Crivellaro ed Enrica Bacchia in sala" },
      { data: "2021", tipo: "premio", cosa: "Vincitore del Mountain Film Festival di Verona", testata: "Lo Scarpone — CAI", url: "https://www.loscarpone.cai.it/dettaglio/mountain-film-festival-verona/" },
      { data: "2021", tipo: "premio", cosa: "Menzione speciale della giuria allo Swiss Mountain International Film Festival", testata: "Radio Più", url: "https://www.radiopiu.net/wordpress/immenso-blu-premiato-al-swiss-mountain-film-festival-lultima-fatica-docu-filmica-di-manrico-dellagnola-riceve-la-menzione-speciale-della-giuria/" },
    ],

    cover: "assets/yt-orK0VpHFPDc.jpg",
    stills: ["assets/cover-immensoblu.jpg"],

    trailer: {
      platform: "youtube",
      id: "orK0VpHFPDc",
      channel: "CRASTEL",
      url: "https://www.youtube.com/watch?v=orK0VpHFPDc",
      embedUrl: "https://www.youtube-nocookie.com/embed/orK0VpHFPDc",
      label: "Trailer ufficiale",
    },
    soundtrack: {
      appleMusic:
        "https://music.apple.com/it/album/immenso-blu-original-motion-picture-soundtrack/1789431593",
      spotify: "https://open.spotify.com/album/70MVmKAEoQTLwahVIVsvhl",
      tracks: 15,
      released: "2024",
      cover: "assets/cover-immensoblu.jpg",
    },

    altri: [
      { label: "Guarda il film completo", url: "https://www.youtube.com/watch?v=SUyoJdggbOs" },
    ],
    description:
      "Tre alpinisti attraversano il Passaggio di Drake per raggiungere la Penisola Antartica: nuove linee di salita e campionamenti scientifici sui ghiacci.",
    credits: [
      ["Regia", "Manrico Dell'Agnola"],
      ["Montaggio", "Marco Recalchi"],
      ["Durata", "38 minuti — selezionato in quattro festival internazionali"],
    ],
  },

  {
    slug: "antarctica-karpos",
    gruppo: "Aziende",
    type: "Serie documentaria",
    title: "Antarctica: Beyond the End of the World",
    titleEn: null,
    year: "2021",
    typeLine: "Karpos — serie in 3 episodi",
    featured: true,
    order: 5,

    director: "",
    production: "Karpos", // [CERTO] canale ufficiale Karpos
    distributor: "",
    firma: "Marco Crivellaro e Simone Castellan",
    contributi: [["Musiche", "Marco Crivellaro e Simone Castellan"]],
    role: ["Musica originale"],
    awards: [],

    vicende: [
      { data: "2021", tipo: "stampa", cosa: "PlanetMountain presenta la serie nell'edizione internazionale", testata: "PlanetMountain", url: "https://www.planetmountain.com/en/companies-news/antarctica-exploration-beyond-the-end-of-the-world-with-karpos.html" },
    ],

    cover: "assets/yt-M0_zYG-DnMY.jpg",
    stills: [],

    trailer: {
      platform: "youtube",
      id: "M0_zYG-DnMY",
      channel: "Karpos", // [CERTO] verificato via oEmbed
      url: "https://www.youtube.com/watch?v=M0_zYG-DnMY",
      embedUrl: "https://www.youtube-nocookie.com/embed/M0_zYG-DnMY",
      label: "Guarda il primo episodio",
    },
    soundtrack: {},

    description:
      "La spedizione del Team Karpos alla Penisola Antartica: sei giorni di traversata del Passaggio di Drake sulla barca Ice Bird, campionamenti scientifici sulle microplastiche e salite su cime inesplorate. Tre episodi: la navigazione, la ricerca, l'alpinismo.",
    credits: [
      ["Produzione", "Karpos"],
      ["Con", "Gianluca Cavalli, Manrico Dell'Agnola, Marcello Sanguineti"],
      ["Formato", "3 episodi"],
    ],
    altri: [
      { label: "Episodio 2 — Exploration and Research", url: "https://www.youtube.com/watch?v=CH3CnspUJMU" },
      { label: "Episodio 3 — Mountaineering in Antarctica", url: "https://www.youtube.com/watch?v=8KBwp7z5aE0" },
      { label: "La storia sul sito Karpos", url: "https://www.karpos-outdoor.com/HR/en/stories/antarctica" },
    ],
  },

  {
    slug: "donnafugata",
    title: "Donnafugata",
    titleEn: null,
    year: "2021",
    gruppo: "Docufilm",
    type: "Documentario",
    typeLine: "Film di montagna — Karpos",
    featured: true,
    order: 6,

    director: "", // [DA VERIFICARE]
    production: "Karpos",
    distributor: "",

    contributi: [["Musiche", "Marco Crivellaro"], ["Post produzione, elettronica", "Simone Castellan"], ["Violoncello", "Federico Motta"]],
    role: ["Musica originale"],
    // [CERTO] il cartello di apertura compare nel film
    awards: ["Selezione ufficiale — 67° Trento Film Festival"],

    press: [
      { testata: "PlanetMountain", titolo: "Donnafugata alla Torre Trieste in Civetta: il film di Manrico Dell'Agnola al Trento Film Festival",
        url: "https://www.planetmountain.com/it/notizie/alpinismo/donnafugata-torre-trieste-civetta-film-manrico-dell-agnola-trento-film-festival.html" },
      { testata: "PlanetMountain", titolo: "Donnafugata e l'arrampicata sulla Torre Trieste, il film online per tutti",
        url: "https://www.planetmountain.com/it/notizie/alpinismo/donnafugata-arrampicata-sulla-torre-trieste-film-manrico-dell-agnola-online-per-tutti.html" },
      { testata: "MountainBlog", titolo: "Karpos presenta «Donnafugata» al Trento Film Festival",
        url: "https://www.mountainblog.it/redazionale/karpos-presenta-donnafugata-al-trento-film-festival/" },
      { testata: "Outdoor Magazine", titolo: "«Donnafugata», il corto di Karpos al Trento Film Festival",
        url: "https://outdoormagazine.it/2019/04/29/donnafugata-il-corto-di-karpos-al-trento-film-festival/" },
    ],

    vicende: [
      { data: "2021-11-14", tipo: "stampa", cosa: "Sleepy Songs presenta «Drone», il brano per pianoforte di Marco Crivellaro nel disco della colonna sonora", testata: "Sleepy Songs", url: "https://sleepysongs.se/spotted/spotted-marco-crivellaro-drone/" },
      { data: "2024-09-20", tipo: "proiezione", cosa: "Serata «Settembre in Villa» del CAI di Treviso", testata: "CAI Treviso", url: "https://www.caitreviso.it/2024/08/settembre-in-villa-venerdi-20-settembre-2024/" },
      { data: "2020-04-01", tipo: "stampa", cosa: "Outdoor Magazine: il corto esce online per tutti", testata: "Outdoor Magazine", url: "https://outdoormagazine.it/2020/04/01/donnafugata-ora-disponibile-anche-on-line/" },
      { data: "2020-04-01", tipo: "stampa", cosa: "Sportdimontagna presenta il film disponibile online", testata: "Sportdimontagna", url: "https://www.sportdimontagna.com/alpinismo/donna-fugata" },
      { data: "2019-11-27", tipo: "proiezione", cosa: "In programma al Milano Mountain Film Festival, Sala Gregorianum", testata: "Milanoweekend", url: "https://www.milanoweekend.it/eventi/milano-mountain-film-festival-2019-programma/" },
      { data: "2019-04-29", tipo: "stampa", cosa: "Outdoor Magazine sul corto di Karpos al festival", testata: "Outdoor Magazine", url: "https://outdoormagazine.it/2019/04/29/donnafugata-il-corto-di-karpos-al-trento-film-festival/" },
      { data: "2019-04", tipo: "premio", cosa: "Premiere mondiale al 67° Trento Film Festival, sezione Alp&ism", testata: "Trento Film Festival", url: "https://trentofestival.it/en/archives/2019/donna-fugata/" },
      { data: "2019-04", tipo: "stampa", cosa: "PlanetMountain presenta il film al Trento Film Festival", testata: "PlanetMountain", url: "https://www.planetmountain.com/it/notizie/alpinismo/donnafugata-torre-trieste-civetta-film-manrico-dell-agnola-trento-film-festival.html" },
      { data: "2019", tipo: "stampa", cosa: "MountainBlog: Karpos presenta «Donnafugata»", testata: "MountainBlog", url: "https://www.mountainblog.it/redazionale/karpos-presenta-donnafugata-al-trento-film-festival/" },
      { data: "2019", tipo: "stampa", cosa: "Outdoortest sulla presentazione al festival", testata: "Outdoortest", url: "https://outdoortest.it/karpos-presenta-donna-fugata-al-trento-film-festival/" },
      { data: "", tipo: "stampa", cosa: "PlanetMountain annuncia l'uscita online del film", testata: "PlanetMountain", url: "https://www.planetmountain.com/it/notizie/alpinismo/donnafugata-arrampicata-sulla-torre-trieste-film-manrico-dell-agnola-online-per-tutti.html" },
    ],

    cover: "assets/yt-cq9qnX32Zos.jpg",
    stills: ["assets/cover-donnafugata.jpg"],

    trailer: {
      platform: "youtube",
      id: "cq9qnX32Zos",
      channel: "Karpos",
      url: "https://www.youtube.com/watch?v=cq9qnX32Zos",
      embedUrl: "https://www.youtube-nocookie.com/embed/cq9qnX32Zos",
      label: "Guarda il film",
    },
    soundtrack: {
      appleMusic:
        "https://music.apple.com/it/album/donnafugata-original-motion-picture-soundtrack-feat/1808211715",
      spotify: "https://open.spotify.com/artist/6zOh1DcaVttzIVNSjVspeU",
      tracks: 6,
      released: "2021",
      cover: "assets/cover-donnafugata.jpg",
    },

    description:
      "Una via nuova su una torre dolomitica, raccontata dal basso verso l'alto. Colonna sonora elettronica e ambientale scritta con Federico Motta.",
    credits: [
      ["Produzione", "Karpos"],
      ["Colonna sonora", "6 brani, 2021"],
    ],
  },

  {
    slug: "phandambiri",
    gruppo: "Docufilm",
    type: "Docufilm",
    title: "Il mistero del Phandambiri",
    titleEn: null,
    year: "2025", // [CERTO] spedizione estate 2025, prima visione giugno 2026
    typeLine: "Documentario di spedizione — 50 minuti",
    featured: true,
    order: 7,

    director: "Manrico Dell'Agnola", // [CERTO] trailer sul suo canale ufficiale
    production: "",
    distributor: "",
    firma: "Marco Crivellaro",
    // [CERTO] Bellunopress, 15 giugno 2026: la colonna sonora è eseguita dal vivo alle proiezioni
    contributi: [["Musiche", "Marco Crivellaro"], ["Voce", "Enrica Bacchia"], ["Esecuzione", "Dal vivo, in sala"]],
    role: ["Musica originale"],
    awards: [],
    press: [
      { testata: "Bellunopress", titolo: "Un mistero di roccia e musica: a Conegliano arriva «Il mistero del Phandambiri»",
        url: "https://www.bellunopress.it/2026/06/15/un-mistero-di-roccia-e-musica-a-conegliano-arriva-il-mistero-del-phandambiri/" },
      { testata: "Radio Più", titolo: "La prima scalata del monte Phandambiri nel film di Manrico Dell'Agnola",
        url: "https://www.radiopiu.net/wordpress/la-prima-scalata-del-monte-phandambiri-nel-film-di-manrico-dellagnola-proiettato-ad-alleghe/" },
      { testata: "L'Azione", titolo: "Conegliano: Manrico Dell'Agnola presenta la spedizione sul monte Phanda",
        url: "https://www.lazione.it/news/dai-nostri-paesi/coneglianese/conegliano-manrico-dellagnola-presenta-la-spedizione-sul-monte-phanda/27699" },
      { testata: "Bellunesi nel mondo", titolo: "Alleghe, la savana del Mozambico protagonista al Centro Congressi",
        url: "https://www.bellunesinelmondo.info/2026/07/31/alleghe-la-savana-del-mozambico-protagonista-al-centro-congressi-in-rassegna-il-docu-film-phandambiri/" },
    ],

    vicende: [
      { data: "2026-10-05", tipo: "stampa", cosa: "Il Giornale Trentino annuncia la proiezione alla sede SAT di Rovereto", testata: "Giornale Trentino", url: "https://www.giornaletrentino.it/montagna/il-mistero-del-phandambiri-a-rovereto-il-film-sulla-spedizione-alpinistica-in-africa-1.4454729" },
      { data: "2026-10-07", tipo: "proiezione", cosa: "Proiezione alla sede SAT di Rovereto, presentata dall'alpinista Maurizio Giordani", testata: "SAT Rovereto", url: "https://www.satrovereto.it/?p=3926" },
      { data: "2026-08-25", tipo: "disco", cosa: "Esce la colonna sonora, dodici brani" },
      { data: "2026-08-06", tipo: "stampa", cosa: "Radio Più ospita Manrico Dell'Agnola il giorno della proiezione di Alleghe", testata: "Radio Più", url: "https://www.radiopiu.net/wordpress/stasera-manrico-dellagnola/" },
      { data: "2026-08-06", tipo: "proiezione", cosa: "Proiezione al Centro Congressi di Alleghe per la rassegna «La Montagna nel Cuore»", testata: "Bellunesi nel mondo", url: "https://www.bellunesinelmondo.info/2026/07/31/alleghe-la-savana-del-mozambico-protagonista-al-centro-congressi-in-rassegna-il-docu-film-phandambiri/" },
      { data: "2026-08-04", tipo: "stampa", cosa: "Bellunopress annuncia Alleghe e ricorda la selezione al Sestriere Film Festival", testata: "Bellunopress", url: "https://www.bellunopress.it/2026/08/04/il-docufilm-di-manrico-dellagnola-giovedi-ad-alleghe/" },
      { data: "2026-08-03", tipo: "proiezione", cosa: "In concorso al Sestriere Film Festival, Cinema Fraiteve", testata: "La Valsusa", url: "https://www.lavalsusa.it/sestriere-film-festival-il-programma/" },
      { data: "2026-07-31", tipo: "stampa", cosa: "Bellunesi nel mondo annuncia la proiezione di Alleghe", testata: "Bellunesi nel mondo", url: "https://www.bellunesinelmondo.info/2026/07/31/alleghe-la-savana-del-mozambico-protagonista-al-centro-congressi-in-rassegna-il-docu-film-phandambiri/" },
      { data: "2026-06-18", tipo: "proiezione", cosa: "Auditorium Dina Orsi di Conegliano: colonna sonora eseguita dal vivo da Marco Crivellaro ed Enrica Bacchia", testata: "CAI Conegliano", url: "https://www.caiconegliano.it/evento/il-mistero-del-phandambiri/" },
      { data: "2026-06-17", tipo: "stampa", cosa: "L'Azione annuncia la serata di Conegliano e i due musicisti", testata: "L'Azione", url: "https://www.lazione.it/news/dai-nostri-paesi/coneglianese/conegliano-manrico-dellagnola-presenta-la-spedizione-sul-monte-phanda/27699" },
      { data: "2026-06-15", tipo: "proiezione", cosa: "Proiezione a Conegliano", testata: "Bellunopress", url: "https://www.bellunopress.it/2026/06/15/un-mistero-di-roccia-e-musica-a-conegliano-arriva-il-mistero-del-phandambiri/" },
      { data: "", tipo: "stampa", cosa: "Radio Più sulla prima scalata del monte Phandambiri", testata: "Radio Più", url: "https://www.radiopiu.net/wordpress/la-prima-scalata-del-monte-phandambiri-nel-film-di-manrico-dellagnola-proiettato-ad-alleghe/" },
    ],

    cover: "assets/yt-RE4-BsOGOzI.jpg",
    stills: [],

    trailer: {
      platform: "youtube",
      id: "RE4-BsOGOzI",
      channel: "Manrico Dell'Agnola",
      url: "https://www.youtube.com/watch?v=RE4-BsOGOzI",
      embedUrl: "https://www.youtube-nocookie.com/embed/RE4-BsOGOzI",
      label: "Trailer ufficiale",
    },
    soundtrack: {
      spotify: "https://open.spotify.com/album/5KWGXaY4tI29EEeWmSCSmp",
      appleMusic: "https://music.apple.com/it/album/il-mistero-del-phandambiri/6808001339",
      tracks: 12,
      released: "2026",
      cover: "assets/cover-phandambiri.jpg",
    },

    description:
      "Sei alpinisti italiani nel cuore della savana del Mozambico, davanti a novecento metri di granito ritenuti inviolati. Sulla parete trovano tracce di passaggi precedenti, mai documentati né confermati: l'enigma resta aperto. Alle proiezioni la colonna sonora viene eseguita dal vivo.",
    credits: [
      ["Regia", "Manrico Dell'Agnola"],
      ["Spedizione", "Antonella Giacomini, Nancy Paoletto, Maurizio Giordani, Mirco Grasso, Samuele Mazzolini, Manrico Dell'Agnola"],
      ["Dove", "Monte Phandambiri, Mozambico — estate 2025"],
      ["Durata", "50 minuti"],
    ],
  },

  {
    slug: "in-cammino-con-maria",
    gruppo: "Docufilm",
    type: "Docufilm",
    title: "In Cammino con Maria",
    titleEn: null,
    year: "2020",
    typeLine: "Docufilm — 27 minuti",
    featured: true,
    order: 8,

    director: "Walter Molfese", // [CERTO] Vimeo ufficiale
    production: "Comuni di Terranova di Pollino, San Severino Lucano ed Episcopia",
    distributor: "",
    firma: "",
    contributi: [], // [DA COMPLETARE]
    role: ["Musica originale"],
    awards: [],

    cover: "assets/vimeo-397640326.jpg",
    stills: [],

    trailer: {
      platform: "vimeo",
      id: "397640326",
      channel: "Walter Molfese",
      url: "https://vimeo.com/397640326",
      embedUrl: "https://player.vimeo.com/video/397640326",
      label: "Guarda il docufilm",
    },
    soundtrack: {},

    description:
      "Il cammino mariano fra Terranova di Pollino, San Severino Lucano ed Episcopia: un docufilm commissionato dai tre comuni per il bando «Capitale per un giorno» di Matera Capitale Europea della Cultura 2019.",
    credits: [
      ["Regia", "Walter Molfese"],
      ["Committenti", "Terranova di Pollino, San Severino Lucano, Episcopia"],
      ["Contesto", "Matera Capitale Europea della Cultura 2019"],
      ["Durata", "27 minuti"],
    ],
  },

  {
    slug: "un-altra-vita",
    gruppo: "Docufilm",
    type: "Docufilm",
    title: "Un'altra vita",
    titleEn: null,
    year: "2026",
    typeLine: "Docufilm — regia di Walter Molfese",
    featured: true,
    order: 8.5,

    director: "Walter Molfese", // [CERTO] Vimeo ufficiale + mail di Marco
    production: "",
    distributor: "",
    firma: "",
    contributi: [["Musiche originali", "Marco Crivellaro"], ["Produzione musicale e post-produzione audio", "Simone Castellan"]],
    role: ["Musica originale"],
    awards: [],

    cover: "assets/vimeo-1238115147.jpg",
    stills: [],

    trailer: {
      platform: "vimeo",
      id: "1238115147",
      channel: "Walter Molfese",
      url: "https://vimeo.com/1238115147",
      embedUrl: "https://player.vimeo.com/video/1238115147",
      label: "Guarda il trailer",
    },
    soundtrack: {
      spotify: "https://open.spotify.com/album/3pMdZaC13RZW23mrMRMZfd",
      tracks: 10,
      released: "2026",
    },

    // [CERTO] Rai News · TGR Basilicata, 11/11/2026: servizio di 1'44" sull'anteprima al Matera Film Festival (la pagina non nomina la musica)
    vicende: [
      { data: "2026-12-01", tipo: "proiezione", cosa: "In programma alla 46ª edizione dello Sport Film Festival – Paladino d'Oro (Palermo, 1-7 dicembre), sezione Sport & Disability, tra i lungometraggi", testata: "Sport Film Festival", url: "https://www.sportfilmfestival.it/unaltra-vita/" },
      { data: "2026-11-11", tipo: "stampa", cosa: "Il servizio del TGR Basilicata sull'anteprima del documentario al Matera Film Festival: «a Matera l'anteprima del documentario sul pesista Donato Telesca»", testata: "Rai News · TGR Basilicata", url: "https://www.rainews.it/tgr/basilicata/video/2026/11/un-altra-vita-matera-film-festival-matera-donato-telesca-documentario--bd0b3da2-7018-45aa-8c65-372c0f2e89a8.html" },
    ],

    description:
      "«Un'altra vita» è la storia di Donato Telesca nei nove mesi che precedono le Paralimpiadi di Parigi: la sua occasione di riscrivere la storia. Allenamenti duri, gare tesissime, ma anche la vita di un ragazzo che, fuori dalla palestra, affronta le stesse sfide di tutti, con un peso in più da portare e la forza di chi è «dominato dal demone dell'insoddisfazione». Pietragalla, Ariano Irpino, Dubai, Roma, Tbilisi, Parigi. Il viaggio di Donato, della famiglia, del coach e dei suoi amici verso il raggiungimento di un sogno.",
    credits: [
      ["Regia", "Walter Molfese"],
    ],
  },

  {
    slug: "piccola-storia-damore",
    title: "Piccola Storia d'Amore",
    titleEn: null,
    year: "2022",
    gruppo: "Corti",
    type: "Cortometraggio",
    typeLine: "Corto — Black Aurora Films",
    featured: true,
    order: 9,

    director: "Davide Serra", // [CERTO] IMDb
    production: "Black Aurora Films",
    distributor: "",

    contributi: [["Musiche", "Marco Crivellaro"]],
    role: ["Compositore"],
    awards: [],

    vicende: [
      { data: "2023-01", tipo: "premio", cosa: "Menzione d'onore ai Robinson Film Awards, con il titolo internazionale «Little Love Story»", testata: "Robinson Film Awards", url: "https://robinsonfilmawards.altervista.org/little-love-story/" },
      { data: "2022-04-09", tipo: "uscita", cosa: "Uscita del cortometraggio" },
    ],

    cover: "assets/f-DZev67wsBo0-1.jpg",
    focus: "center 55%",
    stills: ["assets/cover-piccolastoria.jpg"],

    trailer: {
      platform: "youtube",
      id: "DZev67wsBo0",
      channel: "Black Aurora Films",
      url: "https://www.youtube.com/watch?v=DZev67wsBo0",
      embedUrl: "https://www.youtube-nocookie.com/embed/DZev67wsBo0",
      label: "Trailer ufficiale",
    },
    soundtrack: {
      appleMusic: "https://music.apple.com/it/album/piccola-storia-damore-ep/1789435287",
      spotify: "https://open.spotify.com/album/5cW8cgiCbm6qTtwngUIGt2",
      tracks: 5,
      released: "2022",
      cover: "assets/cover-piccolastoria.jpg",
    },

    description:
      "Un uomo si innamora di una ragazza morta. Cinque miniature per pianoforte e archi: scrittura intima, tempi lunghi, nessun effetto.",
    credits: [
      ["Regia", "Davide Serra"],
      ["Produzione", "Black Aurora Films"],
      ["Colonna sonora", "5 brani, 2022"],
    ],
  },

  {
    slug: "la-ricorrenza",
    title: "La Ricorrenza",
    titleEn: "The Anniversary",
    year: "2020",
    gruppo: "Corti",
    type: "Cortometraggio",
    typeLine: "Corto — regia di Davide Serra",
    featured: true,
    order: 10,

    director: "Davide Serra",
    production: "Alpha Film", // [DA VERIFICARE]
    distributor: "",

    contributi: [["Musiche", "Marco Crivellaro"]],
    role: ["Musica originale"],
    // [CERTO] allori impressi sulla locandina del corto
    awards: ["Selezioni in festival: Red Wood Film Festival, We Make Films, Aracnea Festival"],

    vicende: [
      { data: "2020-04-25", tipo: "uscita", cosa: "Uscita del cortometraggio" },
      { data: "", tipo: "premio", cosa: "Selezioni: Red Wood Film Festival, We Make Films, Aracnea Festival" },
    ],

    cover: "assets/yt-am2A8bLgw1g.jpg",
    stills: [],
    trailer: {
      platform: "youtube",
      id: "am2A8bLgw1g",
      channel: "Davide Serra",
      url: "https://www.youtube.com/watch?v=am2A8bLgw1g",
      embedUrl: "https://www.youtube-nocookie.com/embed/am2A8bLgw1g",
      label: "Guarda il corto",
    },
    soundtrack: {},

    description:
      "Una vedova rende omaggio al marito nel giorno del loro anniversario.",
    credits: [
      ["Regia", "Davide Serra"],
      ["Anno", "2020"],
    ],
  },

  {
    slug: "live-ensemble",
    title: "Wanderlust — live",
    titleEn: null,
    year: "2022",
    gruppo: "Musica",
    type: "Concerto",
    typeLine: "Marcus Grimm & Ensemble, Valbrenta",
    featured: false, // fuori dal catalogo: il sito resta sulla musica per immagini
    order: 17,

    director: "",
    production: "",
    distributor: "",

    role: ["Composizione", "Pianoforte"],
    awards: [],

    cover: "assets/yt-7x2psSyEOTU.jpg",
    stills: ["assets/yt-PVcxAgewgAU.jpg"],

    trailer: {
      platform: "youtube",
      id: "7x2psSyEOTU",
      channel: "CRASTEL",
      url: "https://www.youtube.com/watch?v=7x2psSyEOTU",
      embedUrl: "https://www.youtube-nocookie.com/embed/7x2psSyEOTU",
      label: "Guarda il live",
    },
    soundtrack: {},

    description:
      "Il repertorio CRASTEL portato dal vivo in quartetto: pianoforte, violoncello, basso e batteria.",
    credits: [
      ["Pianoforte", "Marco Crivellaro"],
      ["Violoncello", "Federico Motta"],
      ["Batteria", "Riccardo Paolini"],
      ["Basso", "Francesco Trento"],
    ],
  },

  {
    slug: "latronico",
    title: "Latronico, una terra di emozioni",
    titleEn: null,
    year: "2021",
    gruppo: "Aziende",
    type: "Documentario",
    typeLine: "Ritratto di un territorio",
    featured: true,
    order: 11,

    director: "",
    production: "Pro Loco Latronico",
    distributor: "",
    role: ["Musica originale"],
    awards: [],

    cover: "assets/yt-30FGUJkpow8.jpg",
    stills: [],
    trailer: {
      platform: "youtube",
      id: "30FGUJkpow8",
      channel: "Pro Loco Latronico",
      url: "https://www.youtube.com/watch?v=30FGUJkpow8",
      embedUrl: "https://www.youtube-nocookie.com/embed/30FGUJkpow8",
      label: "Guarda il film",
    },
    soundtrack: {},
    description: "Un territorio lucano fra terme, pietra e montagna.",
    credits: [["Produzione", "Pro Loco Latronico"], ["Anno", "2021"], ["Ruolo", "Musica originale"]],
  },

  {
    slug: "trodoi-trails",
    gruppo: "Aziende",
    type: "Film territoriale",
    title: "Trodoi/Trails — Gambe in spalla",
    titleEn: null,
    year: "2026",
    typeLine: "I sentieri della Valle del Brenta",
    featured: true,
    order: 12,

    director: "",
    production: "Trodoi/Trails", // [CERTO] canale ufficiale del progetto
    distributor: "",
    firma: "",
    role: ["Musica originale"],
    awards: [],

    press: [
      { testata: "VicenzaReport", titolo: "Valbrenta, arriva il terzo volume della guida Trodoi Trails",
        url: "https://www.vicenzareport.it/provincia/guida-trodoi-trails-valbrenta/" },
      { testata: "L'Eco Vicentino", titolo: "Valbrenta punta sul turismo lento: presentati altri dieci itinerari da scoprire",
        url: "https://www.ecovicentino.it/bassano-del-grappa/valbrenta/valbrenta-punta-sul-turismo-lento-e-sostenibile-presentati-altri-dieci-itinerari-da-scoprire/" },
    ],

    vicende: [
      { data: "2026-07-22", tipo: "stampa", cosa: "Presentati il terzo volume della guida e il nuovo video: la colonna sonora originale è di Marco Crivellaro", testata: "L'Eco Vicentino", url: "https://www.ecovicentino.it/bassano-del-grappa/valbrenta/valbrenta-punta-sul-turismo-lento-e-sostenibile-presentati-altri-dieci-itinerari-da-scoprire/" },
      { data: "2026-07-21", tipo: "stampa", cosa: "Dieci nuovi itinerari e un video girato con soli professionisti della valle: regia di Matteo Mocellin, colonna sonora originale di Marco Crivellaro", testata: "VicenzaReport", url: "https://www.vicenzareport.it/provincia/guida-trodoi-trails-valbrenta/" },
      { data: "", tipo: "stampa", cosa: "Il progetto della Valbrenta per il turismo outdoor", testata: "ilcinque.info", url: "https://www.ilcinque.info/post/valbrenta-trodoi-trails-una-guida-e-un-progetto-per-amplificare-attivit%C3%A0-e-turismo-outdoor" },
    ],

    cover: "assets/yt-nXApEh3Xv30.jpg",
    stills: [],

    trailer: {
      platform: "youtube",
      id: "nXApEh3Xv30",
      channel: "trodoitrails", // [CERTO] verificato via oEmbed
      url: "https://www.youtube.com/watch?v=nXApEh3Xv30",
      embedUrl: "https://www.youtube-nocookie.com/embed/nXApEh3Xv30",
      label: "Guarda il film",
    },
    soundtrack: {},
    altri: [
      { label: "Il progetto Trodoi/Trails", url: "https://www.trodoitrails.com" },
    ],

    description:
      "Non semplici sentieri di montagna e di valle, ma storie viventi: la Valle del Brenta raccontata camminando, fra paesaggi, tradizioni e testimonianze di esistenze dure e faticose.",
    credits: [
      ["Progetto", "Trodoi/Trails, Valbrenta"],
      ["Anno", "2026"],
    ],
  },

  {
    slug: "todis",
    gruppo: "Aziende",
    type: "Spot",
    title: "Todis — Buongiorno Convenienza",
    titleEn: null,
    year: "2024", // [DA VERIFICARE] anno di messa in onda
    typeLine: "Jingle pubblicitario",
    featured: true,
    order: 14,

    director: "",
    production: "Todis",
    distributor: "",
    firma: "Marco Crivellaro",
    contributi: [["Musiche", "Marco Crivellaro"], ["Cliente", "Todis"]],
    role: ["Jingle"],
    awards: [],

    cover: "assets/yt-Eb3sBAR7lSE.jpg",
    stills: [],

    trailer: {
      platform: "youtube",
      id: "Eb3sBAR7lSE",
      channel: "Todis Buongiorno Convenienza", // [CERTO] canale ufficiale del cliente
      url: "https://www.youtube.com/watch?v=Eb3sBAR7lSE",
      embedUrl: "https://www.youtube-nocookie.com/embed/Eb3sBAR7lSE",
      label: "Guarda lo spot",
    },
    soundtrack: {},

    description:
      "Il jingle per la campagna dell'insegna: pochi secondi per far riconoscere un marchio.",
    credits: [
      ["Cliente", "Todis"],
      ["Formato", "Spot pubblicitario"],
    ],
  },

  {
    slug: "maglificio-pini",
    title: "Maglificio Pini",
    titleEn: null,
    year: "2020",
    gruppo: "Aziende",
    type: "Film d'impresa",
    typeLine: "Ritratto d'azienda",
    featured: true,
    order: 15,

    director: "",
    production: "Maglificio Pini",
    distributor: "",
    role: ["Musica originale"],
    awards: [],

    cover: "assets/yt-M1lvrm07Pc8.jpg",
    stills: [],
    trailer: {
      platform: "youtube",
      id: "M1lvrm07Pc8",
      channel: "Maglificio Pini",
      url: "https://www.youtube.com/watch?v=M1lvrm07Pc8",
      embedUrl: "https://www.youtube-nocookie.com/embed/M1lvrm07Pc8",
      label: "Guarda il film",
    },
    soundtrack: {},
    description: "Il gesto artigianale raccontato come processo: mani, macchine, tempo.",
    credits: [["Anno", "2020"], ["Ruolo", "Musica originale"]],
  },

/* ---------- sonorizzazioni e concorsi di composizione ---------- */
  {
    slug: "mercurio-dargento",
    title: "Beslan — partitura per il Mercurio d'Argento",
    titleEn: null,
    year: "2025",
    gruppo: "Sonorizzazioni",
    type: "Sonorizzazione",
    typeLine: "Premio Mercurio d'Argento — VII edizione",
    featured: false, // niente video pubblico: fuori dal catalogo, resta qui come scheda
    order: 5,

    director: "",
    production: "Città di Massa",
    distributor: "",
    firma: "Marco Crivellaro",
    role: ["Composizione", "Orchestrazione"],
    // [CERTO] La Nazione, agosto 2025
    awards: ["Primo premio — Premio Mercurio d'Argento 2025, Città di Massa"],

    vicende: [
      { data: "2025-08-26", tipo: "premio", cosa: "La Nazione dà conto della vittoria e della motivazione della giuria", testata: "La Nazione", url: "https://www.lanazione.it/massa-carrara/cronaca/mercurio-emozioni-tra-musica-e-a3d71db6" },
      { data: "2025-08-20", tipo: "stampa", cosa: "SoundtrackFest annuncia i tre finalisti del concorso di composizione", testata: "SoundtrackFest", url: "https://soundtrackfest.com/en/news/premio-mercurio-dargento-2025-music-for-the-image/" },
    ],

    cover: "",
    stills: [],
    trailer: null,
    soundtrack: {},

    description:
      "Partitura scritta per immagini sulla strage di Beslan del 2004. La giuria ha premiato «un'orchestrazione con una buonissima varietà timbrica, evocativa senza mai essere ridondante, equilibrata ma con un gusto tematico molto incisivo, in empatia rispettosa con il dramma».",
    credits: [
      ["Premio", "Mercurio d'Argento 2025 — VII edizione"],
      ["Dove", "Città di Massa, 21-23 agosto 2025"],
      ["Firma", "Marco Crivellaro"],
    ],
  },

  {
    slug: "sounds-of-silences",
    title: "Sounds of Silences — Romaeuropa",
    titleEn: null,
    year: "2020",
    gruppo: "Sonorizzazioni",
    type: "Sonorizzazione",
    typeLine: "Concorso internazionale di composizione per le immagini",
    featured: false, // niente video pubblico: fuori dal catalogo, resta qui come scheda
    order: 6,

    director: "",
    production: "Edison Studio, Cineteca di Bologna",
    distributor: "Romaeuropa Festival",
    firma: "Simone Castellan",
    role: ["Composizione", "Elettronica"],
    // [CERTO] archivio Romaeuropa + Edison Studio
    awards: ["Fra i tre premiati su 162 candidature da 36 Paesi"],

    cover: "",
    stills: [],
    trailer: null,
    soundtrack: {},

    description:
      "Colonna sonora originale per un film muto scelto da Edison Studio con la Cineteca di Bologna, eseguita dal vivo in sincrono con le immagini al Foyer 1 dell'Ex Mattatoio di Roma, dentro il Romaeuropa Festival.",
    credits: [
      ["Concorso", "Sounds of Silences — V edizione"],
      ["Dove", "Ex Mattatoio, Roma — 21 ottobre 2020"],
      ["Con", "Edison Studio, Cineteca di Bologna, Romaeuropa Festival"],
      ["Firma", "Simone Castellan"],
    ],
  },

  {
    slug: "lago-film-fest",
    title: "Your sound for silents — Lago Film Fest",
    titleEn: null,
    year: "2023",
    gruppo: "Sonorizzazioni",
    type: "Sonorizzazione",
    typeLine: "Musica per il cinema muto",
    featured: false, // niente video pubblico: fuori dal catalogo, resta qui come scheda
    order: 7,

    director: "",
    production: "Lago Film Fest",
    distributor: "",
    firma: "Marco Crivellaro",
    role: ["Composizione"],
    // [CERTO] scheda ufficiale OperaEstate
    awards: ["Primo premio per la miglior musica — Lago Film Fest 2023"],

    cover: "",
    stills: [],
    trailer: null,
    soundtrack: {},

    description:
      "Sonorizzazione originale per il concorso di musica sul cinema muto del Lago Film Fest, a Revine Lago.",
    credits: [
      ["Premio", "Your sound for silents — primo premio"],
      ["Dove", "Lago Film Fest 2023, Revine Lago"],
      ["Firma", "Marco Crivellaro"],
    ],
  },

  /* ---------- dischi e concerti ---------- */
  {
    slug: "2-planets",
    title: "2 Planets",
    titleEn: null,
    year: "2019",
    gruppo: "Musica",
    type: "Album",
    typeLine: "Marcus Grimm — album d'esordio",
    featured: false, // fuori dal catalogo: il sito resta sulla musica per immagini
    order: 14,

    director: "",
    production: "La Valigetta", // [CERTO] rockit, lavaligetta.com
    distributor: "",
    firma: "Marcus Grimm (Marco Crivellaro)",
    role: ["Composizione", "Pianoforte", "Produzione"],
    awards: [],

    cover: "assets/cover-2planets.jpg",
    stills: [],

    trailer: {
      platform: "youtube",
      id: "_rLzc1BEkeo",
      channel: "MarcusGrimmVEVO", // [CERTO] verificato via oEmbed
      url: "https://www.youtube.com/watch?v=_rLzc1BEkeo",
      embedUrl: "https://www.youtube-nocookie.com/embed/_rLzc1BEkeo",
      label: "Guarda «Gaia»",
    },
    soundtrack: {
      appleMusic: "https://music.apple.com/it/album/2-planets/1742696634",
      spotify: "https://open.spotify.com/artist/04rZw1GR1yi7AnM1Z4jxPP",
      tracks: 12,
      released: "2019",
    },

    press: [
      { testata: "Rockit", titolo: "Recensione di Chiara Lauretani, gennaio 2020",
        url: "https://www.rockit.it/recensione/46438/marcusgrimm-2-planets",
        citazione: "Un risultato finale davvero inaspettato, che non solo determina la grande tecnica di Marcus ma la porta a un livello successivo fatto di sfumature elettroniche." },
    ],
    description:
      "Dodici brani fra pianoforte, archi ed elettronica: un viaggio che parte da «Gaia» e finisce su «Pandora». Registrato al Teatro delle Voci di Treviso e masterizzato ad Abbey Road, Londra.",
    credits: [
      ["Etichetta", "La Valigetta"],
      ["Registrazione", "Teatro delle Voci, Treviso"],
      ["Mastering", "Abbey Road Studios, Londra"],
      ["Firma", "Marcus Grimm — Marco Crivellaro"],
    ],
  },

  {
    slug: "bosco-session",
    title: "BOSCO SESSION",
    titleEn: null,
    year: "2025",
    gruppo: "Musica",
    type: "Album",
    typeLine: "Registrazione dal vivo",
    featured: false, // niente video pubblico: fuori dal catalogo, resta qui come scheda
    order: 13,

    director: "",
    production: "",
    distributor: "",
    firma: "Marcus Grimm con Federico Motta",
    role: ["Composizione", "Pianoforte"],
    awards: [],

    cover: "assets/cover-boscosession.jpg",
    stills: [],
    trailer: null,
    soundtrack: {
      appleMusic: "https://music.apple.com/it/album/bosco-session/1794199142",
      spotify: "https://open.spotify.com/artist/04rZw1GR1yi7AnM1Z4jxPP",
      tracks: 10,
      released: "2025",
    },

    description:
      "Dieci brani registrati dal vivo nel bosco: il repertorio riletto per pianoforte e violoncello, senza rete.",
    credits: [
      ["Anno", "2025 — 10 brani"],
      ["Con", "Federico Motta, violoncello"],
      ["Firma", "Marcus Grimm — Marco Crivellaro"],
    ],
  },

  {
    slug: "by-this-river",
    title: "By this River",
    titleEn: null,
    year: "2024",
    gruppo: "Musica",
    type: "Concerto",
    typeLine: "Composizione originale per OperaEstate",
    featured: false, // niente video pubblico: fuori dal catalogo, resta qui come scheda
    order: 14,

    director: "",
    production: "OperaEstate Festival Veneto, con Veneto Barbaro", // [CERTO]
    distributor: "",
    firma: "Marcus Grimm & Ensemble",
    role: ["Composizione", "Pianoforte"],
    awards: [],

    cover: "",
    stills: [],
    trailer: null,
    soundtrack: {},

    description:
      "Un concerto scritto per il fiume: il Brenta dalla sorgente alla foce, con il suono dell'acqua che entra nell'organico come uno strumento. Composizione originale commissionata per la serata, eseguita in riva al fiume a Campolongo di Valbrenta.",
    credits: [
      ["Dove", "Campolongo, Valbrenta — 30 luglio 2024"],
      ["Produzione", "OperaEstate Festival Veneto con Veneto Barbaro"],
      ["Firma", "Marcus Grimm & Ensemble"],
    ],
  },

  {
    slug: "pianospheres",
    title: "Pianospheres",
    titleEn: null,
    year: "2026",
    gruppo: "Musica",
    type: "Concerto",
    typeLine: "Marcus Grimm feat. Federico Motta",
    featured: false, // niente video pubblico: fuori dal catalogo, resta qui come scheda
    order: 15,

    director: "",
    production: "Alveare Culturale Studio ETS", // [CERTO] Eventbrite
    distributor: "",
    firma: "Marcus Grimm con Federico Motta",
    role: ["Composizione", "Pianoforte"],
    awards: [],

    cover: "",
    stills: [],
    trailer: null,
    soundtrack: {},

    description:
      "Pianoforte e violoncello in dialogo: il repertorio dello studio portato in concerto a Milano.",
    credits: [
      ["Dove", "Milano — 6 marzo 2026"],
      ["Organizzazione", "Alveare Culturale Studio ETS"],
      ["Firma", "Marcus Grimm con Federico Motta"],
    ],
  },
];


/* ============================================================
   ESERCIZI DI SCRITTURA — «music rework»
   Spot già usciti, ri-sonorizzati da capo come esercizio di studio (2019).
   NON sono commesse dei marchi citati: i video appartengono a loro.
   Vivono nel filtro «Esercizi» con sigla RW-, e nella fascia in fondo.
   [CERTO] tutti pubblicati dal canale ufficiale CRASTEL
   ============================================================ */
const REWORK_BASE = [
  { id: "3YuZtqsL1WU", marchio: "Chanel", titolo: "Dark Chanel" },
  { id: "tinc0Vf7rj0", marchio: "Chanel", titolo: "Gabrielle" },
  { id: "TTCRdO4d-3M", marchio: "Chanel", titolo: "White" },
  { id: "bnflsFPCrsk", marchio: "Benetton", titolo: "Unhate" },
  { id: "wcNSBjJYm3M", marchio: "Benetton", titolo: "Beauty is fragile" },
  { id: "fCTaSxJ7fzc", marchio: "Benetton", titolo: "WE Program" },
  { id: "D7oJdYmM22A", marchio: "Diesel", titolo: "Say no to uncool wool" },
  { id: "f9sh70s0Ciw", marchio: "Marcelo Burlon", titolo: "Womenswear FW 2015-16" },
  { id: "blPlDZD8Fek", marchio: "Corto d'autore", titolo: "Melancholia" },
];

const REWORKS = REWORK_BASE.map((r, i) => ({
  slug: "rw-" + r.id,
  esercizio: true,
  gruppo: "Rework",
  type: "Rework",
  title: r.titolo,
  year: "2019",
  typeLine: r.marchio + " — riscrittura musicale",
  featured: false,
  order: 100 + i,
  director: "",
  production: r.marchio,
  distributor: "",
  firma: "",
  role: ["Musica"],
  awards: [],
  cover: "assets/rw-" + r.id + ".jpg",
  stills: [],
  trailer: {
    platform: "youtube",
    id: r.id,
    channel: "CRASTEL",
    url: "https://www.youtube.com/watch?v=" + r.id,
    embedUrl: "https://www.youtube-nocookie.com/embed/" + r.id,
    label: "Guarda il rework",
  },
  soundtrack: {},
  description:
    "Riscrittura musicale su uno spot già uscito: esercizio di studio del 2019, non una commessa. Il video appartiene a " + r.marchio + ".",
  credits: [
    ["Anno", "2019"],
    ["Video", r.marchio],
    ["Musica", "CRASTEL"],
  ],
}));

WORKS.push(...REWORKS);

/* ---------- release: brani CRASTEL pubblicati da Audio Library ----------
   Richiesta di Marco (13/10/2026): una sezione «Release» dopo i Rework, con YouTube e Spotify.
   [CERTO] verificati il 13/10: video sul canale «Audio Library Plus — Official Releases»
   (yt-dlp), brano su Spotify (oEmbed + music:release_date) e su Apple Music (iTunes Search API). */
const RELEASE_BASE = [
  { slug: "wanderlust", titolo: "Wanderlust", data: "2019-11-04", quando: "4 novembre 2019", durata: "3:53",
    yt: "79mSePaZkOU", spotify: "3f2cPZ3or5meOtbjpsDBIy",
    apple: "https://music.apple.com/it/album/wanderlust/1485817712" },
  { slug: "adventures", titolo: "Adventures", data: "2021-03-09", quando: "9 marzo 2021", durata: "3:14",
    yt: "qYluqO47lEI", spotify: "07GzUX2PNlAsDG62JBiUUT",
    apple: "https://music.apple.com/it/album/adventures/1555830333" },
];

const RELEASES = RELEASE_BASE.map((r, i) => ({
  slug: "release-" + r.slug,
  release: true,
  gruppo: "Release",
  type: "Singolo",
  title: r.titolo,
  year: r.data.slice(0, 4),
  typeLine: "CRASTEL — Audio Library Release",
  featured: false,
  order: 200 + i,
  director: "",
  production: "Audio Library",
  distributor: "",
  firma: "CRASTEL",
  role: ["Brano originale"],
  awards: [],
  cover: "assets/yt-" + r.yt + ".jpg",
  stills: [],
  trailer: {
    platform: "youtube",
    id: r.yt,
    channel: "Audio Library Plus — Official Releases",
    url: "https://www.youtube.com/watch?v=" + r.yt,
    embedUrl: "https://www.youtube-nocookie.com/embed/" + r.yt,
    label: "Ascolta su YouTube",
  },
  soundtrack: {
    spotify: "https://open.spotify.com/track/" + r.spotify,
    appleMusic: r.apple,
    tracks: 1,
    released: r.data.slice(0, 4),
    label: "Ascolta «" + r.titolo + "»",
  },
  description:
    "Brano di CRASTEL pubblicato da Audio Library, il catalogo di musica per chi crea video su YouTube.",
  credits: [
    ["Uscita", r.quando],
    ["Durata", r.durata],
    ["Pubblicato da", "Audio Library"],
  ],
}));

WORKS.push(...RELEASES);

/* ============================================================
   COSA FACCIAMO — testo pensato per essere letto e citato
   Le AI che rispondono a domande («chi scrive musica per documentari?»)
   citano passaggi autosufficienti e verificabili. Ogni frase qui sotto
   dice una cosa sola, con fatti che stanno anche nel catalogo.
   ============================================================ */
const COMPETENZE = {
  titolo: "Cosa scriviamo",
  intro:
    "CRASTEL Studio scrive musica originale per immagini: la partitura nasce sul montaggio del film, non su un catalogo di brani già pronti.",
  voci: [
    {
      nome: "Colonne sonore per film e documentari",
      pagine: [["Musica per film", "/musica-per-film/"], ["Musica per documentari", "/musica-per-documentari/"]],
      testo:
        "Temi originali per lungometraggi, documentari di spedizione e film di montagna, scritti per pianoforte, archi ed elettronica. Le musiche di «Immenso Blu» hanno accompagnato il film che ha vinto il Mountain Film Festival di Verona.",
    },
    {
      nome: "Musica per serie documentarie",
      pagine: [["Documentari e serie", "/musica-per-documentari/"]],
      testo:
        "Brani entrati in produzioni distribuite da Netflix: «Il caso Alex Schwazer» (2023) e «Il caso Yara: oltre ogni ragionevole dubbio» (2024).",
    },
    {
      nome: "Sonorizzazione di cinema muto",
      pagine: [["Sonorizzazione di film muti", "/sonorizzazione-film-muto/"]],
      testo:
        "Partiture eseguite dal vivo in sincrono con le immagini. Simone Castellan è fra i tre autori premiati a «Sounds of Silences» del Romaeuropa Festival su 162 candidature da 36 Paesi; Marco Crivellaro ha vinto «Your sound for silents» al Lago Film Fest 2023.",
    },
    {
      nome: "Musica per aziende e territori",
      pagine: [["Video aziendali, spot e jingle", "/musica-per-video-aziendali/"]],
      testo:
        "Jingle e colonne sonore per film d'impresa, campagne pubblicitarie e progetti di valorizzazione territoriale, dal jingle Todis ai sentieri della Valbrenta.",
    },
    {
      nome: "Sound design e post produzione",
      testo:
        "Programmazione musicale, progettazione del suono e mix: la stessa idea passa dalla scrittura al file consegnato senza cambiare mano.",
    },
  ],
  // per i dati strutturati: gli argomenti su cui lo studio è competente
  argomenti: [
    "Musica per immagini", "Colonna sonora", "Musica per film", "Musica per documentari",
    "Musica per serie TV", "Sound design", "Composizione musicale", "Musica per pubblicità",
    "Sonorizzazione di cinema muto", "Musica per video aziendali", "Post produzione audio",
    "Musica originale", "Score cinematografico",
  ],
};

/* Domande vere che arrivano da chi cerca un compositore.
   Risposte brevi, verificabili, senza promesse che non possiamo mantenere. */
const DOMANDE = [
  {
    d: "Chi è CRASTEL Studio?",
    r: "CRASTEL Studio è lo studio di composizione per immagini di Marco Crivellaro e Simone Castellan, con sede a Bassano del Grappa in provincia di Vicenza. Scrive musica originale per film, serie e documentari dal 2020.",
  },
  {
    d: "Che tipo di musica scrivete?",
    r: "Musica originale per immagini: temi per pianoforte e archi, elettronica e sound design. La scrittura parte dal film e viene costruita sul montaggio, non scelta da una libreria di brani preesistenti.",
  },
  {
    d: "Per quali produzioni avete lavorato?",
    r: "Due serie documentarie distribuite da Netflix («Il caso Alex Schwazer» e «Il caso Yara: oltre ogni ragionevole dubbio»), documentari di montagna prodotti da Karpos e da Manrico Dell'Agnola, cortometraggi selezionati in festival italiani e internazionali, film d'impresa e campagne pubblicitarie.",
  },
  {
    d: "Avete vinto premi?",
    r: "Marco Crivellaro ha vinto il Premio Mercurio d'Argento 2025 della Città di Massa e il primo premio «Your sound for silents» al Lago Film Fest 2023. Simone Castellan è fra i tre compositori premiati a «Sounds of Silences» del Romaeuropa Festival 2020, scelti su 162 candidature da 36 Paesi. I film che accompagnano hanno vinto il Mountain Film Festival di Verona e sono stati selezionati al Trento Film Festival.",
  },
  {
    d: "Si può ascoltare il vostro lavoro?",
    r: "Sì: ogni scheda del sito apre il trailer o il film e le colonne sonore pubblicate si ascoltano su Spotify e Apple Music. «Immenso Blu» conta quindici brani, «Donnafugata» sei, «Piccola Storia d'Amore» cinque.",
  },
  {
    d: "Come si lavora con voi?",
    r: "Si scrive dal modulo del sito indicando a che punto è il progetto e cosa serve. Rispondiamo entro due giorni lavorativi.",
  },
];


// Utility condivise
const featured = () => WORKS.filter((w) => w.featured).sort((a, b) => a.order - b.order);
const bySlug = (s) => WORKS.find((w) => w.slug === s);
const nextOf = (slug) => {
  const f = featured();
  const i = f.findIndex((w) => w.slug === slug);
  return f[(i + 1) % f.length];
};
const embedSrc = (w, { autoplay = 1, mute = 0 } = {}) =>
  w.trailer.platform === "vimeo"
    ? `${w.trailer.embedUrl}?autoplay=${autoplay}&muted=${mute}&title=0&byline=0&portrait=0&dnt=1`
    : `${w.trailer.embedUrl}?autoplay=${autoplay}&mute=${mute}&rel=0&modestbranding=1&playsinline=1`;
