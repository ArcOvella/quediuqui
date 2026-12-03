// Hardcoded content from the Newsroom sheet (Article tab, rev 134) and the mock-up (S00 visuals), 28 Nov 2026.
// Three stories, Catalan only, all drafts.
// Group keys: cat = Premsa catalana, sa = Sense adscripció clara, pe = Progressistes estatals, ce = Conservadors estatals.
window.STORIES = [
  {
    id: "S00",
    status: "Esborrany",
    date: "11–13 nov",
    dateLong: "11 nov 2026",
    tags: ["Treball i vagues", "Habitatge", "Eleccions 29N"],
    outletsTotal: 10,
    headline: `Vaga general per l'habitatge: seguiment discutit i aldarulls a Barcelona`,
    lead: `CCOO i UGT van convocar l'11 de novembre la primera vaga general en 14 anys, per l'habitatge i els salaris: carreteres tallades, vols cancel·lats, grans marxes i aldarulls amb detinguts a Barcelona. El veredicte divideix: els tres mitjans conservadors estatals hi veuen fracàs o violència; la resta, entre l'èxit sindical i un seguiment desigual.`,
    groups: [
      { key: "cat", name: "Premsa catalana", n: 5, outlets: "Ara, Catalan News, El Nacional, Nació Digital, VilaWeb",
        bold: `Dividits entre l'èxit sindical i un seguiment desigual.`,
        text: `Catalan News destaca la indústria i el transport aturats i Nació Digital hi veu un canvi de cicle per l'habitatge; Ara contraposa el 84% sindical al 6,7-8% de les patronals i VilaWeb, un dia no normal que «queda lluny de ser massiva».` },
      { key: "sa", name: "Sense adscripció clara", n: 1, outlets: "Demócrata",
        bold: `Cap xifra estatal fiable.`,
        text: `Hi veu aturades desiguals, cap xifra de participació verificada a mitja tarda i avisa que la caiguda del consum elèctric no demostra una aturada general.` },
      { key: "pe", name: "Progressistes estatals", n: 1, outlets: "elDiario.es",
        bold: `Una mobilització massiva per l'habitatge.`,
        text: `Només en seguim un, elDiario.es: titula «moviliza a millones», dona l'habitatge i els salaris com a motiu i posa les xifres sindicals i patronals de costat. Dedica espai als atacs del PP i Vox als sindicats i a les càrregues de Madrid.` },
      { key: "ce", name: "Conservadors estatals", n: 3, outlets: "Libertad Digital, The Objective, VOZ",
        bold: `Fracàs, ordre públic i lectura electoral.`,
        text: `Libertad Digital parla de «Fracaso histórico» i de vaga política abans del 29N; VOZ, d'una vaga de l'esquerra fallida, amb la xifra de la CEOE; The Objective, detinguts i molèsties, i després un sindicat que acusa piquets d'agredir vigilants.` }
    ],
    puntCec: {
      bold: `L'habitatge, un dels motius declarats, gairebé només surt d'un costat.`,
      text: `Dels 10 mitjans que seguim, el posen en primer pla elDiario.es, Catalan News i Nació Digital; cap dels tres conservadors estatals, centrats en el fracàs i la violència. L'eix estatal-català també separa: la lectura política, a 18 dies del 29N, surt als quatre estatals i en un dels cinc catalans; les càrregues policials, sobretot a Madrid, en tres estatals i com a molt en un català.`
    },
    // Dot grid: [aspect, progressistes (de 1), catalans (de 5), conservadors (de 3)]
    grid: {
      denoms: [1, 5, 3],
      rows: [
        ["Seguiment", 1, 4, 3], ["Habitatge com a causa", 1, 2, 0], ["Assistència a les manifestacions", 1, 2, 1],
        ["Aldarulls", 1, 3, 3], ["Càrregues policials", 1, 0, 2], ["Transport", 1, 3, 2],
        ["Serveis mínims", 0, 3, 1], ["Lectura política (29N)", 1, 1, 3]
      ],
      note: `Punt més gran = més mitjans del grup posen l'aspecte en primer pla. Demócrata, sense adscripció, no hi surt: destaca el seguiment i la lectura política.`
    },
    rich: {
      catTitle: "Seguiment a Catalunya, segons qui compta",
      catBars: [
        ["CCOO i UGT", "84%", 84, "teal", "Torns de nit i de matí, descomptats els serveis mínims (Ara)."],
        ["Govern: docents", "21,9%", 21.9, "grey", "Seguiment entre el professorat (VilaWeb)."],
        ["Govern: personal propi", "12,6%", 12.6, "grey", "Treballadors de la Generalitat (VilaWeb)."],
        ["Pimec", "8%", 8, "orange", "Empreses que van donar dades (Ara)."],
        ["Foment del Treball", "7%", 7, "orange", "Empreses que van donar dades (Ara)."],
        ["Cecot", "6,7%", 6.7, "orange", "Empreses que van donar dades (Ara)."]
      ],
      catNote: `Les bases no són les mateixes: els sindicats compten treballadors als torns de nit i de matí, descomptats els serveis mínims; les patronals, les empreses que van donar dades (Ara). Dades del Govern via VilaWeb.`,
      espTitle: "Seguiment a Espanya",
      espanya: {
        range: { label: "Sindicats, per comunitats", val: "41–75%", from: 41, width: 34, note: "41% a Extremadura i Castella-la Manxa; 75% a Andalusia i Aragó (elDiario.es)." },
        ceoe: { label: "CEOE i Cepyme", val: "menys del 5%", width: 5, note: "Mitjana (elDiario.es). A mitja tarda no hi havia cap xifra estatal verificada (Demócrata)." }
      },
      bcn: { label: "Manifestació de Barcelona", a: ["55.000", "Guàrdia Urbana"], b: ["400.000", "Sindicat de Llogateres"], src: "Catalan News, elDiario.es, Nació Digital" },
      arrests: { label: "Detinguts a Barcelona", seq: ["18", "50", "52"], note: `18 en un balanç dels Mossos, 50 segons l'alcalde Jaume Collboni (The Objective); 52, sis d'ells menors, al balanç judicial del 13 de novembre (El Nacional, amb dades del TSJC).` },
      elecTitle: "Consum elèctric per sota del normal",
      elec: [
        ["~9%", 9, "teal", "A primera hora (Red Eléctrica, via elDiario.es)."],
        ["7,46%", 7.46, "teal", "Fins a les 11 h, per sota de la previsió (Red Eléctrica, via Demócrata)."],
        ["4,87%", 4.87, "teal", "A les 18 h, per sota de la previsió (Red Eléctrica, via elDiario.es)."],
        ["~2,5%", 2.5, "orange", "Libertad Digital, sense font."]
      ],
      elecNote: `Canvien l'hora i la referència: unes xifres comparen amb la previsió i d'altres amb un dia normal.`,
      texts: [
        `<b>Manifestació de Madrid.</b> La Delegació del Govern en compta 120.000. El Sindicato de Inquilinas en dona 400.000 segons elDiario.es i 600.000 segons The Objective.`,
        `<b>Detinguts a tot Espanya.</b> Interior: més de 40 (Libertad Digital) i més de 50 sense comptar Mossos ni Ertzaintza (The Objective). Més de 70 al vespre, amb les dues policies (elDiario.es). Més de 100, provisional (Libertad Digital, l'endemà).`
      ]
    },
    coincideixen: [
      `<b>Primera vaga general en 14 anys.</b> Convocada per CCOO i UGT per l'habitatge i els salaris, a 18 dies de les eleccions del 29N (Catalan News, elDiario.es, The Objective, VOZ).`,
      `<b>Transport i carreteres.</b> Unes 50 carreteres tallades i metro i Rodalies sense servei de 9:30 a 16:30, segons els serveis mínims (Catalan News); entre 263 i 332 vols cancel·lats segons l'hora del recompte d'Aena (Libertad Digital, elDiario.es, The Objective).`,
      `<b>Marxes i aldarulls.</b> Grans manifestacions al vespre i, a Barcelona, aldarulls després de la marxa, amb saquejos i detinguts (Catalan News, elDiario.es, El Nacional, The Objective).`,
      `<b>Cap xifra neutral.</b> Totes les xifres de seguiment les donen sindicats, patronals, empreses o governs; elDiario.es i Ara les posen de costat sense validar-ne cap.`
    ],
    preguntes: [
      `Els sindicats compten treballadors de torn i les patronals, les empreses que van donar dades. Parlen de la mateixa vaga?`,
      `Per què el mateix sindicat apareix amb 400.000 o 600.000 persones a Madrid segons el mitjà que el cita?`,
      `Què et convenceria que una vaga ha funcionat: el seguiment, el consum elèctric o la gent al carrer?`
    ],
    days: [
      { date: "11 nov", items: [
        ["pe", "elDiario.es", "La primera huelga general por la vivienda moviliza a millones de personas y eleva la tensión con PP y Vox", "es", "https://www.eldiario.es/economia/primera-huelga-general-vivienda-moviliza-millones-personas-eleva-tension-pp-vox_1_13656244.html"],
        ["pe", "elDiario.es", "La huelga general por la vivienda en Catalunya para la industria, vacía las aulas y llena las calles", "es", "https://www.eldiario.es/catalunya/huelga-general-vivienda-catalunya-industria-vacia-aulas-llena-calles_1_13656320.html"],
        ["pe", "elDiario.es", "Así te hemos contado la huelga general del 11 de noviembre de 2026", "es", "https://www.eldiario.es/economia/huelga-general-11-noviembre-ultima-hora-directo-arranca-gran-paro-vivienda_133_13653845.html"],
        ["cat", "Ara", "The employers' associations speak of low incidence of the strike and the unions of success", "en", "https://en.ara.cat/economy/the-employers-associations-speak-of-low-incidence-of-the-strike-and-the-unions-of-success_1_5907131.html"],
        ["cat", "Catalan News", "General strike over wages and housing causes widespread disruption across Catalonia", "en", "https://www.catalannews.com/politics/item/general-strike-catalonia-november-11-2026"],
        ["cat", "Catalan News", "Thousands gather in Barcelona for unified general strike demonstration", "en", "https://www.catalannews.com/society-science/item/general-strike-barcelona-evening-demonstration-november-11-2026"],
        ["cat", "Nació Digital", "Els brots de la ràbia s'acumulen en la vaga general", "ca", "https://naciodigital.cat/societat/els-brots-de-la-rabia-sacumulen-en-la-vaga-general.html"],
        ["cat", "VilaWeb", "La vaga aconsegueix que no sigui un dia normal, però queda lluny de ser massiva", "ca", "https://www.vilaweb.cat/noticies/vaga-general-11-n-manifestacions-incidencies-serveis-minims/"],
        ["ce", "Libertad Digital", "Despliegue policial y discreta presencia de sindicalistas en las primeras horas de la huelga general", "es", "https://www.libertaddigital.com/espana/politica/2026-11-11/en-directo-huelga-general-11n-seguimiento-servicios-minimos-noticias-ultima-hora-7488896/"],
        ["ce", "The Objective", "Del baile de cifras a los piquetes; las claves de la primera huelga general en 14 años", "es", "https://theobjective.com/espana/2026-11-11/sumario-tarde-claves-huelga-general-14-anos/"],
        ["ce", "The Objective", "Así hemos contado la última hora sobre la huelga general del 11-N en toda España", "es", "https://theobjective.com/sociedad/2026-11-11/ultima-hora-huelga-general-11-n/directo/"],
        ["ce", "VOZ", "Left's general strike against opposition fails", "en", "https://voz.us/en/world/261111/1000500/spain-general-strike-the-left-against-the-opposition-fails.html"],
        ["sa", "Demócrata", "La huelga general del 11N, ¿camino del fracaso? Qué dicen los datos por ahora frente a otros paros", "es", "https://www.democrata.es/actualidad/huelga-general-11n-camino-fracaso-dicen-datos-por-ahora-frente-otros-paros/"]
      ] },
      { date: "12 nov", items: [
        ["ce", "Libertad Digital", "11-N: Fracaso General de Sánchez y los sindicatos", "es", "https://www.libertaddigital.com/espana/2026-11-12/11-n-fracaso-general-de-sanchez-y-los-sindicatos-7490347/"]
      ] },
      { date: "13 nov", items: [
        ["cat", "El Nacional", "El jutge envia a presó tres dels detinguts en els aldarulls de la manifestació de l'11N a Barcelona", "ca", "https://www.elnacional.cat/ca/societat/jutge-envia-preso-tres-detinguts-aldarulls-manifestacio-11n-barcelona_1725458_102.html"],
        ["ce", "The Objective", "Un sindicato señala a UGT y CCOO por la violencia de la huelga: «Agredían a vigilantes»", "es", "https://theobjective.com/economia/2026-11-13/sindicato-ugt-ccoo-violencia-huelga/"]
      ] }
    ],
    footerOutlets: `Mitjans seguits (10): elDiario.es; Ara, Catalan News, El Nacional, Nació Digital, VilaWeb; Libertad Digital, The Objective, VOZ; Demócrata. Peces de l'11 al 13 de novembre de 2026.`
  },

  {
    id: "S01",
    status: "Esborrany",
    date: "12–26 nov",
    dateLong: "12–26 nov 2026",
    tags: ["Eleccions 29N"],
    outletsTotal: 11,
    headline: `Enquestes del 29N: el CIS va a la contra i la premsa conservadora en dubta`,
    lead: `Gairebé totes les enquestes publicades fins al 23 de novembre, l'últim dia permès, donen el PP primer i una majoria de PP i Vox; el CIS, en canvi, posa el PSOE gairebé deu punts per davant. La diferència és què se'n fa: tres dels cinc mitjans conservadors estatals en qüestionen la fiabilitat; la resta, sobretot, el presenta com l'excepció.`,
    groups: [
      { key: "cat", name: "Premsa catalana", n: 2, outlets: "Ara, El Nacional",
        bold: `El CIS com a excepció, amb dubtes de mètode.`,
        text: `Ara el posa al costat de 40dB i del seu model (PP i Vox per sobre de 176 en el 94% de simulacions) i recorda que el 2023 ja va anar sol i que el vot recordat sembla inflat. El Nacional només explica la veda d'enquestes.` },
      { key: "sa", name: "Sense adscripció clara", n: 2, outlets: "Demócrata, Vozpópuli",
        bold: `Només el CIS veu guanyar el PSOE.`,
        text: `Demócrata contraposa el CIS, l'únic amb un avantatge còmode del PSOE (9,7 punts), a Celeste-Tel, Invymark i la seva pròpia mitjana, que posen el PP primer. Vozpópuli diu que gairebé tots els sondejos donen la victòria al PP.` },
      { key: "pe", name: "Progressistes estatals", n: 2, outlets: "elDiario.es, Público",
        bold: `La majoria de PP i Vox, amb el CIS com a excepció.`,
        text: `Público recull que quasi totes les enquestes la mantenen i que fonts del PP descarten «el último CIS de Tezanos». elDiario.es hi fa una sola reserva (el treball de camp és anterior al debat), explica la veda i veu el PSOE a l'alça.` },
      { key: "ce", name: "Conservadors estatals", n: 5, outlets: "El Debate, El Español, Libertad Digital, OKDiario, The Objective",
        bold: `El CIS, sota sospita; la majoria de dretes, segura.`,
        text: `El Español parla de «La última estafa del CIS» per un biaix de 17 punts; El Debate i OKDiario recorden la militància socialista de Tezanos; Libertad Digital ni l'analitza i conclou que la dreta governarà; The Objective el veu com un valor atípic.` }
    ],
    puntCec: {
      bold: `Cap punt cec clar.`,
      text: `Dels 11 mitjans que seguim, vuit contrasten el CIS amb la resta d'enquestes, i a banda i banda surt la majoria de PP i Vox. La diferència és d'enfocament: tres dels cinc conservadors estatals en qüestionen la fiabilitat i dos citen la militància de Tezanos; Ara i elDiario.es també hi posen reserves de mètode. L'únic buit és menor: la veda l'expliquen elDiario.es i El Nacional, i entre els conservadors només en parla El Debate, per denunciar que un càrrec del PSOE la burla.`
    },
    // Dot grid: [aspect, progressistes (de 2), catalans (de 2), conservadors (de 5)]
    grid: {
      denoms: [2, 2, 5],
      rows: [
        ["Xifres del CIS", 2, 1, 4], ["Contrast amb altres enquestes", 2, 1, 4], ["Majoria PP-Vox", 2, 1, 4],
        ["Escons", 1, 1, 3], ["Fiabilitat i mètode del CIS", 1, 1, 3], ["Militància de Tezanos", 0, 0, 2],
        ["Veda d'enquestes", 1, 1, 1], ["PSOE a l'alça", 1, 0, 2]
      ],
      note: `Punt més gran = més mitjans del grup posen l'aspecte en primer pla. Demócrata i Vozpópuli, sense adscripció, no hi surten: tots dos destaquen el contrast amb altres enquestes i la majoria de PP i Vox.`
    },
    noQuadra: [
      `<b>Avantatge del PSOE al CIS.</b> 7,8 punts al macrosondeig del 12 de novembre (33,3% davant de 25,5%) i 9,7 al baròmetre del 23 (34,4% davant de 24,7%), que elDiario.es titula «casi diez» i OKDiario i El Debate, 10. El subtítol d'OKDiario dona el PSOE al 34,7%.`,
      `<b>Escons de PP i Vox, segons qui.</b> El CIS, 171 com a màxim (Ara); Sigma Dos, 183-194, i 40dB, 187 (Público); Celeste-Tel, 191 (Demócrata); el model d'Ara, 191; SocioMétrica, 197 amb UPN (El Español). La majoria absoluta és 176.`,
      `<b>Vot recordat al CIS.</b> Per al mateix macrosondeig del 12 de novembre, Ara diu que el 39,6% dels enquestats recorda haver votat PSOE el 2023 i El Español, el 37,4%, que compara amb un 22,1% real per calcular-hi un biaix de 17 punts.`,
      `<b>Escons del PP segons 40dB.</b> El mateix sondeig apareix amb 129 escons per al PP a Público, 130 a Ara i 133 a Vozpópuli; el PSOE, 124 als tres.`
    ],
    coincideixen: [
      `<b>El 23 de novembre, últim dia per publicar enquestes.</b> La llei electoral les veta del 24 al 28 (elDiario.es, Demócrata, Público).`,
      `<b>El CIS va sol.</b> Els mitjans que en parlen el presenten com l'excepció davant de la resta d'enquestes (Público, The Objective, Ara, Demócrata, elDiario.es).`,
      `<b>PP i Vox, per sobre de 176.</b> La majoria d'enquestes privades els dona la majoria absoluta (Público, Libertad Digital, Ara, El Español, Demócrata).`
    ],
    preguntes: [
      `El CIS ja va anar sol el 2023. Què caldria saber del seu mètode per creure'l o descartar-lo?`,
      `Una enquesta en línia sense mostra aleatòria i una de 45.000 entrevistes valen el mateix?`,
      `Després del 29N, quina enquesta s'haurà acostat més al resultat?`
    ],
    footerOutlets: `Mitjans seguits (11): Ara, El Nacional; Demócrata, Vozpópuli; elDiario.es, Público; El Debate, El Español, Libertad Digital, OKDiario, The Objective. Peces del 12 al 26 de novembre de 2026.`
  },

  {
    id: "S03",
    status: "Esborrany",
    date: "2–27 nov",
    dateLong: "2–27 nov 2026",
    tags: ["Política catalana", "Justícia", "Eleccions 29N"],
    outletsTotal: 15,
    headline: `Retorn de Puigdemont el 12-D: uns n'expliquen el pla, els conservadors el valoren`,
    lead: `Puigdemont va anunciar el 25 de novembre a Brussel·les que tornarà el dissabte 12 de desembre al migdia i anirà directament al Parlament, dos dies després que el Suprem li apliqués l'amnistia. Els mitjans catalans i progressistes en detallen el pla i les paraules; tres dels quatre conservadors estatals se centren sobretot a valorar-lo.`,
    groups: [
      { key: "cat", name: "Premsa catalana", n: 5, outlets: "3Cat, Ara, El Nacional, Nació Digital, VilaWeb",
        bold: `El pla del retorn, amb les seves paraules.`,
        text: `El vol, el Parlament i la conferència del 17 de desembre; Nació, 3Cat i Ara en destaquen el «sense demanar perdó». VilaWeb l'anomena «president» i El Nacional retreu a Illa la distància i a les portades que rebaixin la notícia.` },
      { key: "sa", name: "Sense adscripció clara", n: 4, outlets: "Demócrata, Diari de Tarragona, Segre, Vozpópuli",
        bold: `Sense una línia comuna.`,
        text: `Vozpópuli parla d'un missatge «triunfalista» i de Junts en risc d'irrellevància; Segre en segueix el relat. Demócrata (12 de novembre) i Diari de Tarragona (2 de novembre) són anteriors a l'anunci: la data probable i el xoc entre Feijóo i Illa per l'amnistia.` },
      { key: "pe", name: "Progressistes estatals", n: 2, outlets: "elDiario.es, Público",
        bold: `L'anunci i el seu ús polític.`,
        text: `Público diu que Puigdemont «se ha colgado la medalla» de l'amnistia, una pulla a ERC. elDiario.es detalla el pla i amb qui es vol reunir, recull la «traición» que hi veu Abascal i, en una columna, veu l'entrevista a El Mundo com un regal a PP i Vox.` },
      { key: "ce", name: "Conservadors estatals", n: 4, outlets: "El Debate, El Español, OKDiario, The Objective",
        bold: `Sobretot, la valoració del retorn.`,
        text: `El Español n'explica el pla, però parla d'un Puigdemont «triunfante»; El Debate veu en la rebuda d'Illa una «alfombra institucional»; OKDiario recull Vicente Vallés: «Los delitos se borran»; The Objective dona el cas per tancat.` }
    ],
    puntCec: {
      bold: `Les paraules i els plans de Puigdemont, gairebé només d'un costat.`,
      text: `Dels 15 mitjans que seguim, sis dels set catalans i progressistes estatals en citen el «sense demanar perdó» i sis, la conferència del 17 de desembre sobre l'estratègia independentista. Dels quatre conservadors estatals, només El Español recull totes dues coses; els altres tres se centren a valorar el retorn: l'amnistia amortitzada, la rebuda d'Illa o els delictes esborrats.`
    },
    // Dot grid: [aspect, progressistes (de 2), catalans (de 5), conservadors (de 4)]
    grid: {
      denoms: [2, 5, 4],
      rows: [
        ["Pla del retorn", 2, 5, 3], ["«Sense demanar perdó»", 1, 5, 1], ["Amnistia com a victòria", 1, 4, 1],
        ["Rebuda institucional", 2, 3, 2], ["Estratègia independentista (17-D)", 2, 4, 1], ["Reaccions de partits", 1, 2, 1],
        ["Lectura electoral", 1, 2, 2], ["Crítica a l'amnistia", 1, 0, 1]
      ],
      note: `Punt més gran = més mitjans del grup posen l'aspecte en primer pla. Demócrata, Diari de Tarragona, Segre i Vozpópuli, sense adscripció, no hi surten: el pla del retorn surt en tres dels quatre i la lectura electoral, en dos.`
    },
    noQuadra: [
      `<b>Temps d'exili.</b> 3.315 dies segons el seu propi recompte, que reprenen VilaWeb, El Español i elDiario.es; Público en compta nou anys i un mes des del 31 d'octubre del 2017, i Nació, Segre, Vozpópuli i Ara, nou anys.`,
      `<b>Ple al Parlament.</b> Nació i Segre parlen del ple del 15 i 16 de desembre; El Nacional diu que prendrà possessió de l'escó el 15, i Ara situa el 16 una sessió de control en què no replicarà el govern d'Illa.`,
      `<b>L'escó.</b> Vozpópuli diu que hi renunciarà en el ple; Segre, que no va confirmar si el mantindrà, i El Nacional, que en prendrà possessió el 15 de desembre.`
    ],
    coincideixen: [
      `<b>Data i ruta.</b> Tornarà el dissabte 12 de desembre i anirà directament al Parlament (VilaWeb, elDiario.es, Ara, El Español, Segre).`,
      `<b>L'amnistia, aplicada.</b> El Suprem va arxivar la causa el 23 de novembre (The Objective, elDiario.es, Público).`,
      `<b>Rebuda al Palau.</b> Illa el rebrà a la Generalitat, sense data fixada (El Nacional, El Debate, Ara, Segre).`,
      `<b>Concentració a la Ciutadella.</b> L'ANC, Òmnium i el Consell de la República el rebran a les 11 davant del Parlament (VilaWeb, El Debate, Segre).`
    ],
    preguntes: [
      `El resultat del 29N pot canviar el pla del retorn, o no hi té res a veure?`,
      `Puigdemont conservarà l'escó? Tres mitjans en donen tres versions diferents.`,
      `Per què un mateix anunci es llegeix com una victòria, com un cas tancat o com uns delictes esborrats?`
    ],
    footerOutlets: `Mitjans seguits (15): 3Cat, Ara, El Nacional, Nació Digital, VilaWeb; Demócrata, Diari de Tarragona, Segre, Vozpópuli; elDiario.es, Público; El Debate, El Español, OKDiario, The Objective. Peces del 2 al 27 de novembre de 2026.`
  }
];
