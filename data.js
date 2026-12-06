// Stories for the site. Exported from the Newsroom Sheet by quediuqui-publish (Sheet rev 237), last run 2026-12-06: S14, S15, S16.
// Catalan fields at top level; Spanish in each story's `es` block (not shown by the site yet).
// Group keys: cat = Premsa catalana, sa = Sense adscripció clara, pe = Progressistes estatals, ce = Conservadors estatals.
window.STORIES = [
  {
    id: "S00",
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
  },

  {
    id: "S14",
    date: "3–4 des",
    dateLong: "3 des 2026",
    tags: ["Política"],
    outletsTotal: 16,
    headline: `PP i Vox negocien: uns miren el que demana Vox; els conservadors, el calendari`,
    lead: `Feijóo i Abascal es van reunir el 2 de desembre a Madrid, tres dies després del 29N, i han acordat negociar un govern amb pressa i amb discreció. Tots expliquen el mateix comunicat; canvia el que hi afegeixen: els mitjans progressistes, sobretot les exigències de Vox; els conservadors, el procés i el calendari.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 4,
        outlets: "3Cat, Ara, La Vanguardia, Nació Digital",
        bold: "Els mitjans catalans posen el focus en les demandes de Vox.",
        text: `Expliquen que Vox vol negociar la prioritat nacional, la remigració o la desregulació (3Cat, Ara, Nació Digital), i Ara preveu un «acord de govern exprés» amb un repàs del que han fet els pactes autonòmics entre tots dos partits.`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 4,
        outlets: "20minutos, À Punt, aldia.cat, Vozpópuli",
        bold: `Els mitjans sense adscripció clara destaquen la reserva de les negociacions.`,
        text: `Vozpópuli la presenta com un mètode de treball; À Punt i 20minutos remarquen que els acords no es faran públics fins al final, i aldia.cat parla d'un govern de coalició.`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 2,
        outlets: "El País, elDiario.es",
        bold: "Els progressistes subratllen el secret i el que demana Vox.",
        text: `Tots dos partits pacten «mantener en secreto» els equips després de dies d'avisos creuats entre Abascal i Feijóo, i Vox hi porta les seves demandes (elDiario.es); el PP vol Vox dins del govern (El País).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 6,
        outlets: `ABC, El Debate, El Español, El Mundo, Europa Press, Libertad Digital`,
        bold: `Els conservadors posen l'accent en la pressa per formar govern.`,
        text: `Alguns hi lliguen uns pressupostos pactats; d'altres presenten els pactes autonòmics de PP i Vox com un precedent que facilita l'entesa (El Debate, Libertad Digital, Europa Press).`
      }
    ],
    puntCec: {
      bold: `Els mitjans conservadors gairebé no expliquen què demana Vox a canvi del seu suport.`,
      text: `Dels conservadors que seguim, només El Español recull la prioritat nacional o la remigració que Vox porta a la negociació (1 de 7), mentre que la majoria dels progressistes sí que ho fa (4 de 5).`
    },
    coincideixen: [
      `<b>Feijóo i Abascal es van reunir en un hotel de Madrid i ho van anunciar l'endemà.</b> La trobada va ser el dimecres 2 de desembre, i l'anunci, un comunicat conjunt (3Cat, Ara, El Debate, Europa Press).`,
      `<b>Equip reduït i discreció durant les negociacions.</b> Un grup de negociadors treballarà el programa, i els acords es faran públics quan acabin les converses (3Cat, elDiario.es, ABC, El Español).`,
      `<b>Pressa per formar un govern estable.</b> Tots dos partits volen tancar l'acord com més aviat millor (Ara, La Vanguardia, El Mundo, Europa Press).`
    ],
    preguntes: [
      `Una negociació discreta pot facilitar l'acord. Com influiria l'opinió pública en el resultat final?`,
      `Poden els pactes autonòmics entre PP i Vox anticipar el que farà un govern estatal?`,
      `Si bé lligar l'acord als pressupostos pot facilitar la formació de govern, com gestionaran les qüestions que més separen els dos partits?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "El País",
            `Feijóo y Abascal se reúnen para comenzar las negociaciones para formar gobierno`,
            "es",
            `https://elpais.com/espana/elecciones-generales/2026-12-03/feijoo-y-abascal-se-reunen-presencialmente-para-arrancar-las-negociaciones.html`
          ],
          [
            "pe",
            "elDiario.es",
            `Feijóo y Abascal pactan mantener en secreto sus equipos negociadores y las conversaciones para un Gobierno conjunto`,
            "es",
            `https://www.eldiario.es/politica/feijoo-abascal-pactan-mantener-secreto-equipos-negociadores-conversaciones-gobierno-conjunto_1_13713368.html`
          ],
          [
            "cat",
            "3Cat",
            `Feijóo i Abascal comencen a negociar el nou govern en una reunió en un hotel a Madrid`,
            "ca",
            `https://www.3cat.cat/3catinfo/feijoo-i-abascal-comencen-a-negociar-el-nou-govern-en-una-reunio-en-un-hotel-a-madrid/noticia/3443496/`
          ],
          [
            "cat",
            "Ara",
            "Feijóo i Abascal s’encaminen cap a un acord de govern exprés",
            "ca",
            `https://www.ara.cat/politica/feijoo-abascal-reuneixen-formar-govern-mes-aviat-possible_1_5932024.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `Feijóo y Abascal se reúnen para “darle a España un Gobierno estable lo más pronto posible”`,
            "es",
            `https://www.lavanguardia.com/politica/20261203/11699781/feijoo-abascal-mantienen-reunion-presencial-iniciar-negociaciones.html`
          ],
          [
            "ce",
            "ABC",
            `Primer contacto PP-Vox: Feijóo y Abascal se reunieron el miércoles para «orientar» las negociaciones`,
            "es",
            `https://www.abc.es/espana/primer-contacto-ppvox-feijoo-abascal-reunieron-miercoles-20261203111528-nt.html`
          ],
          [
            "ce",
            "El Debate",
            `Feijóo y Abascal se reunieron ayer en un hotel de Madrid para hablar de «un nuevo Gobierno»`,
            "es",
            `https://www.eldebate.com/espana/20261203/feijoo-abascal-reunieron-ayer-hotel-madrid-hablar-nuevo-gobierno_488091.html`
          ],
          [
            "ce",
            "El Español",
            `Primera reunión y primer acuerdo de Feijóo y Abascal: crean un equipo negociador "para formar el nuevo Gobierno"`,
            "es",
            `https://www.elespanol.com/espana/politica/20261203/primera-reunion-primer-acuerdo-feijoo-abascal-crean-equipo-negociador-formar-nuevo-gobierno/1003744482056_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `Feijóo y Abascal abren la negociación "para la formación de un nuevo Gobierno estable lo más pronto posible" y mantendrán las conversaciones en secreto`,
            "es",
            `https://www.elmundo.es/espana/2026/12/03/6b114028e4d4d8004f8b457b.html`
          ],
          [
            "ce",
            "El Mundo",
            `Las claves de la negociación (no) secreta de PP y Vox: los fijos de Feijóo y Abascal en los "equipos sin foco"`,
            "es",
            `https://www.elmundo.es/espana/2026/12/03/6b11c108fdddff7b158b4586.html`
          ],
          [
            "ce",
            "Europa Press",
            `Feijóo y Abascal se vieron el miércoles para empezar a negociar un Gobierno y esperan cerrarlo lo más pronto posible`,
            "es",
            `https://www.europapress.es/nacional/noticia-feijoo-abascal-vieron-miercoles-empezar-negociar-gobierno-esperan-sea-mas-pronto-posible-20261203110837.html`
          ],
          [
            "ce",
            "Libertad Digital",
            `Feijóo y Abascal mantienen un encuentro para negociar el Gobierno`,
            "es",
            `https://www.libertaddigital.com/espana/politica/2026-12-03/feijoo-y-abascal-mantienen-un-encuentro-para-negociar-el-gobierno-7501398/`
          ],
          [
            "sa",
            "20minutos",
            `Feijóo y Abascal ya se han reunido para activar la negociación con un equipo reducido y con "discreción"`,
            "es",
            `https://www.20minutos.es/nacional/feijoo-abascal-se-reunieron-este-miercoles-para-activar-negociacion-con-un-equipo-reducido-bajo-absoluta-discrecion_7069144_0.html`
          ],
          [
            "sa",
            "À Punt",
            `Comencen les negociacions per al nou govern: Feijóo i Abascal tenen la primera reunió`,
            "ca",
            `https://www.apuntmedia.es/noticies/politica/arranquen-negociacions-nou-govern-feijoo-abascal-tenen-primera-reunio_1_1913282.html`
          ],
          [
            "sa",
            "aldia.cat",
            `Feijóo i Abascal es van veure dimecres per negociar la formació d'un govern de coalició`,
            "es",
            `https://www.aldia.cat/espanya/noticia-feijoo-abascal-van-veure-dimecres-per-comencar-negociar-formacio-dun-govern-coalicio-20261203111311.html`
          ],
          [
            "sa",
            "Vozpópuli",
            `Feijóo y Abascal confirman el primer contacto para alcanzar un acuerdo de Gobierno con rapidez`,
            "es",
            `https://www.vozpopuli.com/espana/politica/feijoo-y-abascal-confirman-el-primer-contacto-para-alcanzar-un-acuerdo-de-gobierno-con-rapidez.html`
          ]
        ]
      },
      {
        date: "4 des",
        items: [
          [
            "cat",
            "Nació Digital",
            `PP i Vox ja negocien: rapidesa, discreció i el programa primer`,
            "ca",
            `https://naciodigital.cat/politica/pp-i-vox-ja-negocien-rapidesa-discrecio-i-el-programa-primer.html`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (16): 3Cat, Ara, La Vanguardia, Nació Digital; 20minutos, À Punt, aldia.cat, Vozpópuli; El País, elDiario.es; ABC, El Debate, El Español, El Mundo, Europa Press, Libertad Digital. Peces del 3 al 4 de desembre de 2026.`,
    es: {
      date: "3–4 dic",
      dateLong: "3 dic 2026",
      headline: `PP y Vox negocian: unos miran lo que pide Vox; los conservadores, el calendario`,
      lead: `Feijóo y Abascal se reunieron el 2 de diciembre en Madrid, tres días después del 29N, y han acordado negociar un gobierno con prisa y con discreción. Todos cuentan el mismo comunicado; cambia lo que le añaden: los medios progresistas, sobre todo las exigencias de Vox; los conservadores, el proceso y el calendario.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: "Los medios catalanes ponen el foco en las demandas de Vox.",
          text: `Explican que Vox quiere negociar la prioridad nacional, la remigración o la desregulación (3Cat, Ara, Nació Digital), y Ara prevé un «acord de govern exprés» con un repaso de lo que han hecho los pactos autonómicos entre ambos partidos.`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: `Los medios sin afiliación definida destacan la reserva de las negociaciones.`,
          text: `Vozpópuli la presenta como un método de trabajo; À Punt y 20minutos subrayan que los acuerdos no se harán públicos hasta el final, y aldia.cat habla de un gobierno de coalición.`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "Los progresistas subrayan el secreto y lo que pide Vox.",
          text: `Ambos partidos pactan «mantener en secreto» los equipos tras días de avisos cruzados entre Abascal y Feijóo, y Vox lleva sus demandas (elDiario.es); el PP quiere a Vox dentro del gobierno (El País).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: `Los conservadores ponen el acento en la prisa por formar gobierno.`,
          text: `Algunos lo ligan a unos presupuestos pactados; otros presentan los pactos autonómicos de PP y Vox como un precedente que facilita el entendimiento (El Debate, Libertad Digital, Europa Press).`
        }
      ],
      puntCec: {
        bold: `Los medios conservadores apenas explican qué pide Vox a cambio de su apoyo.`,
        text: `De los conservadores que seguimos, solo El Español recoge la prioridad nacional o la remigración que Vox lleva a la negociación (1 de 7), mientras que la mayoría de los progresistas sí lo hace (4 de 5).`
      },
      coincideixen: [
        `<b>Feijóo y Abascal se reunieron en un hotel de Madrid y lo anunciaron al día siguiente.</b> El encuentro fue el miércoles 2 de diciembre, y el anuncio, un comunicado conjunto (3Cat, Ara, El Debate, Europa Press).`,
        `<b>Equipo reducido y discreción durante las negociaciones.</b> Un grupo de negociadores trabajará el programa, y los acuerdos se harán públicos cuando acaben las conversaciones (3Cat, elDiario.es, ABC, El Español).`,
        `<b>Prisa por formar un gobierno estable.</b> Ambos partidos quieren cerrar el acuerdo lo antes posible (Ara, La Vanguardia, El Mundo, Europa Press).`
      ],
      preguntes: [
        `Una negociación discreta puede facilitar el acuerdo. ¿Cómo influiría la opinión pública en el resultado final?`,
        `¿Pueden los pactos autonómicos entre PP y Vox anticipar lo que hará un gobierno estatal?`,
        `Aunque ligar el acuerdo a los presupuestos puede facilitar la formación de gobierno, ¿cómo gestionarán las cuestiones que más separan a los dos partidos?`
      ],
      footerOutlets: `Medios seguidos (16): 3Cat, Ara, La Vanguardia, Nació Digital; 20minutos, À Punt, aldia.cat, Vozpópuli; El País, elDiario.es; ABC, El Debate, El Español, El Mundo, Europa Press, Libertad Digital. Piezas del 3 al 4 de diciembre de 2026.`
    }
  },

  {
    id: "S15",
    date: "3 des",
    dateLong: "3 des 2026",
    tags: ["Justícia"],
    outletsTotal: 11,
    headline: `Europa desencalla l'amnistia de Jové i Salvadó; el revés als jutges, d'un sol costat`,
    lead: `La justícia europea ha rebutjat les preguntes del Tribunal Superior de Justícia de Catalunya sobre l'amnistia de Jové i Salvadó, els dos dirigents d'ERC encausats per l'organització de l'1-O. Tots els mitjans hi veuen el camí obert per aplicar-la; només els progressistes expliquen que el tribunal català es queda sense els arguments amb què la frenava.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 5,
        outlets: "Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb",
        bold: `Els mitjans catalans hi veuen un límit als jutges que frenaven l'amnistia.`,
        text: `Presenten la decisió com el final de la resistència del tribunal català a aplicar-la, i VilaWeb titula que Europa «força el TSJC» a fer-ho (Ara, El Nacional, Nació Digital, VilaWeb).`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 3,
        outlets: "Cadena SER, El País, elDiario.es",
        bold: "Un revés per als jutges que es resistien.",
        text: `Expliquen que Europa també rebutja l'argument del risc d'impunitat (elDiario.es, Cadena SER), i destaquen que la decisió aplana l'aplicació de l'amnistia (El País).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 3,
        outlets: "Crónica Global, El Mundo, The Objective",
        bold: `Els conservadors destaquen l'argument econòmic del tribunal europeu.`,
        text: `Si una part del territori se separés, la Unió no perdria diners, perquè aquell territori deixaria de contribuir al pressupost europeu (The Objective, Crónica Global). El Mundo anomena Jové i Salvadó «cerebros del procés».`
      }
    ],
    puntCec: {
      bold: `Els mitjans conservadors no expliquen que la decisió deixa sense arguments el tribunal català.`,
      text: `Cap dels quatre conservadors que seguim parla de la resistència d'aquest tribunal a aplicar l'amnistia, que sí que explica la majoria dels progressistes (5 de 7). Tampoc no recullen que Europa descarta el risc d'impunitat que el tribunal al·legava, un argument que surt a la majoria dels progressistes (4 de 7).`
    },
    noQuadra: [
      `<b>Els mitjans no coincideixen en quan el tribunal català va mantenir les preguntes.</b> La setmana passada, segons El Nacional; al setembre, segons Nació Digital.`,
      `<b>Els mitjans no coincideixen en el càrrec de Salvadó.</b> The Objective titula amb «dos diputados ERC»; Nació Digital i Crónica Global el situen com a director general del partit.`
    ],
    coincideixen: [
      `<b>Europa obre el camí per aplicar l'amnistia.</b> La justícia europea no admet les preguntes del tribunal català (Ara, Cadena SER, La Vanguardia, The Objective).`,
      `<b>Europa descarta que una secessió li fes perdre diners.</b> Si una part del territori se separés, deixaria de contribuir al pressupost europeu, i per això la Unió no hi perdria (Ara, VilaWeb, The Objective, Crónica Global).`,
      `<b>La decisió torna al tribunal català.</b> El Tribunal Superior de Justícia de Catalunya ha de resoldre sobre l'aplicació de l'amnistia a Jové i Salvadó (Ara, Nació Digital, Cadena SER).`
    ],
    preguntes: [
      `Si la justícia europea no veu cap problema per a la Unió, quin marge li queda al tribunal català i quan hauria de decidir?`,
      `Els tribunals poden preguntar a Europa abans d'aplicar una llei. Quan és una garantia i quan és una manera d'ajornar-la?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "Cadena SER",
            `El TJUE dona llum verda a l'amnistia dels organitzadors del referèndum Josep Maria Jové i Lluís Salvadó`,
            "es",
            `https://cadenaser.com/cataluna/2026/12/03/el-tjue-dona-llum-verda-a-lamnistia-dels-organitzadors-del-referendum-josep-maria-jove-i-lluis-salvado-sercat/`
          ],
          [
            "pe",
            "Cadena SER",
            `El TJUE da luz verde a la amnistía de los organizadores del referéndum, Josep Maria Jové y Lluís Salvadó`,
            "es",
            `https://cadenaser.com/nacional/2026/12/03/el-tjue-da-luz-verde-a-la-amnistia-de-los-organizadores-del-referendum-josep-maria-jove-i-lluis-salvado-cadena-ser/`
          ],
          [
            "pe",
            "El País",
            `El TJUE no admite las cuestiones prejudiciales del Superior de Cataluña sobre la amnistía de Jové y Salvadó`,
            "es",
            `https://elpais.com/espana/2026-12-03/el-tjue-no-admite-las-cuestiones-prejudiciales-del-superior-de-cataluna-sobre-la-amnistia-de-jove-y-salvado.html`
          ],
          [
            "pe",
            "elDiario.es",
            `Revés del TJUE a los jueces que se resistían a amnistiar a los excargos de ERC Jové y Salvadó`,
            "es",
            `https://www.eldiario.es/catalunya/reves-tjue-jueces-resistian-amnistiar-jove-salvado_1_13715633.html`
          ],
          [
            "cat",
            "Ara",
            "El TJUE dona llum verda a l’amnistia de Jové i Salvadó",
            "ca",
            `https://www.ara.cat/politica/tjue-dona-llum-verda-l-amnistia-jove-salvado_1_5932589.html`
          ],
          [
            "cat",
            "El Nacional",
            `El TJUE avala l'amnistia de Josep Maria Jové i Lluís Salvadó`,
            "ca",
            `https://www.elnacional.cat/ca/politica/tjue-ordena-aplicar-amnistia-josep-maria-jove-lluis-salvado_1735608_102.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `El Tribunal de Justicia de la UE avala la amnistía de Jové y Salvadó`,
            "es",
            `https://www.lavanguardia.com/politica/20261203/11700324/tribunal-justicia-ue-abre-puerta-amnistia-jove-salvado.html`
          ],
          [
            "cat",
            "Nació Digital",
            `Europa avala l'amnistia de Josep Maria Jové i Lluís Salvadó`,
            "ca",
            `https://naciodigital.cat/politica/europa-avala-lamnistia-de-josep-maria-jove-i-lluis-salvado.html`
          ],
          [
            "cat",
            "VilaWeb",
            "El TJUE força el TSJC a aplicar l’amnistia a Jové i Salvadó",
            "ca",
            `https://www.vilaweb.cat/noticies/tjue-tsjc-amnistia-jove-salvado/`
          ],
          [
            "ce",
            "Crónica Global",
            `El Tribunal Superior de Justicia de la Unión Europea da luz verde a la amnistía de Jové y Salvadó`,
            "es",
            `https://cronicaglobal.elespanol.com/politica/20261203/tribunal-superior-justicia-union-europea-jove-salvado/1003742817621_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `El TJUE abre la puerta a la amnistía de Jové y Salvadó (ERC), los 'cerebros del procés'`,
            "es",
            `https://www.elmundo.es/cataluna/2026/12/03/6b11c7c6e4d4d8e9258b459e.html`
          ],
          [
            "ce",
            "The Objective",
            `La Justicia europea da luz verde a la amnistía de dos diputados ERC acusados en el 1-O`,
            "es",
            `https://theobjective.com/espana/tribunales/2026-12-03/justicia-europea-verde-amnistia-jove-salvado/`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (11): Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb; Cadena SER, El País, elDiario.es; Crónica Global, El Mundo, The Objective. Peces del 3 de desembre de 2026.`,
    es: {
      date: "3 dic",
      dateLong: "3 dic 2026",
      headline: `Europa desbloquea la amnistía de Jové y Salvadó; el revés a los jueces, de un solo lado`,
      lead: `La justicia europea ha rechazado las preguntas del Tribunal Superior de Justicia de Cataluña sobre la amnistía de Jové y Salvadó, los dos dirigentes de ERC encausados por la organización del 1-O. Todos los medios ven abierto el camino para aplicarla; solo los progresistas explican que el tribunal catalán se queda sin los argumentos con los que la frenaba.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: `Los medios catalanes ven un límite a los jueces que frenaban la amnistía.`,
          text: `Presentan la decisión como el final de la resistencia del tribunal catalán a aplicarla, y VilaWeb titula que Europa «força el TSJC» a hacerlo (Ara, El Nacional, Nació Digital, VilaWeb).`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "Un revés para los jueces que se resistían.",
          text: `Explican que Europa también rechaza el argumento del riesgo de impunidad (elDiario.es, Cadena SER), y destacan que la decisión allana la aplicación de la amnistía (El País).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: `Los conservadores destacan el argumento económico del tribunal europeo.`,
          text: `Si una parte del territorio se separara, la Unión no perdería dinero, porque ese territorio dejaría de contribuir al presupuesto europeo (The Objective, Crónica Global). El Mundo llama a Jové y Salvadó «cerebros del procés».`
        }
      ],
      puntCec: {
        bold: `Los medios conservadores no explican que la decisión deja sin argumentos al tribunal catalán.`,
        text: `Ninguno de los cuatro conservadores que seguimos habla de la resistencia de ese tribunal a aplicar la amnistía, que sí explica la mayoría de los progresistas (5 de 7). Tampoco recogen que Europa descarta el riesgo de impunidad que el tribunal alegaba, un argumento que aparece en la mayoría de los progresistas (4 de 7).`
      },
      noQuadra: [
        `<b>Los medios no coinciden en cuándo el tribunal catalán mantuvo las preguntas.</b> La semana pasada, según El Nacional; en septiembre, según Nació Digital.`,
        `<b>Los medios no coinciden en el cargo de Salvadó.</b> The Objective titula con «dos diputados ERC»; Nació Digital y Crónica Global lo sitúan como director general del partido.`
      ],
      coincideixen: [
        `<b>Europa abre el camino para aplicar la amnistía.</b> La justicia europea no admite las preguntas del tribunal catalán (Ara, Cadena SER, La Vanguardia, The Objective).`,
        `<b>Europa descarta que una secesión le hiciera perder dinero.</b> Si una parte del territorio se separara, dejaría de contribuir al presupuesto europeo, y por eso la Unión no perdería (Ara, VilaWeb, The Objective, Crónica Global).`,
        `<b>La decisión vuelve al tribunal catalán.</b> El Tribunal Superior de Justicia de Cataluña debe resolver sobre la aplicación de la amnistía a Jové y Salvadó (Ara, Nació Digital, Cadena SER).`
      ],
      preguntes: [
        `Si la justicia europea no ve ningún problema para la Unión, ¿qué margen le queda al tribunal catalán y cuándo debería decidir?`,
        `Los tribunales pueden preguntar a Europa antes de aplicar una ley. ¿Cuándo es una garantía y cuándo es una forma de aplazarla?`
      ],
      footerOutlets: `Medios seguidos (11): Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb; Cadena SER, El País, elDiario.es; Crónica Global, El Mundo, The Objective. Piezas del 3 de diciembre de 2026.`
    }
  },

  {
    id: "S16",
    date: "3–4 des",
    dateLong: "3 des 2026",
    tags: ["Política", "Justícia"],
    outletsTotal: 18,
    headline: `Cas Leire Díez: el mateix escrit fiscal, llegit com un «no» a imputar Sánchez o un «encara no»`,
    lead: `Un informe de la Guàrdia Civil atribueix a Sánchez un paper rellevant en la trama, amb reunions i missatges, cosa que ell nega. Abans de decidir si el cas va al Suprem, Anticorrupció demana al jutge que interrogui tres investigats: Leire Díez, Santos Cerdán i Pérez Dolset. La majoria dels progressistes hi llegeix un no a imputar-lo; els conservadors, un ajornament.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 5,
        outlets: "3Cat, Ara, El Nacional, La Vanguardia, Nació Digital",
        bold: "La Fiscalia no fa el pas, de moment.",
        text: `Ara titula que «evita demanar la imputació»; els mitjans catalans recullen que Sánchez nega les reunions i diu que les acusacions són falses, i dubtes sobre les proves, en part de la presidenta del PSOE (Ara, 3Cat, Nació Digital, El Nacional).`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 4,
        outlets: "20minutos, À Punt, aldia.cat, Vozpópuli",
        bold: `Els mitjans sense adscripció clara expliquen què diu l'informe i quins passos queden.`,
        text: `À Punt detalla les reunions que l'informe atribueix a Sánchez; aldia.cat i 20minutos, que la Fiscalia vol escoltar primer els investigats, i Vozpópuli preveu que la decisió no arribarà fins al 2027.`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 3,
        outlets: "El País, elDiario.es, RTVE",
        bold: "La Fiscalia rebutja, per ara, imputar Sánchez.",
        text: `Segons elDiario.es, no hi ha cap prova que anés a les reunions que li atribueix l'informe. També s'hi recull el desmentiment de Sánchez (RTVE) i que portar el cas al Suprem exigeix una base sòlida d'indicis (El País).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 6,
        outlets: `ABC, El Debate, El Español, El Mundo, Europa Press, Libertad Digital`,
        bold: `Els conservadors hi veuen un ajornament i posen els indicis al davant.`,
        text: `Anticorrupció «aplaza la imputación» (Libertad Digital), i es detallen missatges i pagaments que l'informe atribueix a Sánchez i al PSOE (Libertad Digital, El Español). El Debate parla de guerra bruta socialista.`
      }
    ],
    puntCec: {
      bold: `Els mitjans conservadors gairebé no recullen el desmentiment de Sánchez ni els dubtes sobre les proves.`,
      text: `Cap dels set conservadors que seguim recull dubtes sobre la base de l'informe de la Guàrdia Civil, que sí que surten a la majoria dels progressistes (4 de 7). El desmentiment de Sánchez també surt sobretot als progressistes (4 de 7): només un conservador el recull.`
    },
    noQuadra: [
      `<b>Els mitjans no coincideixen en quantes reunions hi va haver ni en si Sánchez hi va anar.</b> Tres, segons la lectura que fa À Punt de l'informe de la Guàrdia Civil; dues a les quals hauria pogut assistir, segons elDiario.es, que diu que no hi ha cap prova que hi anés.`,
      `<b>Sánchez nega que l'informe contingui missatges seus.</b> Libertad Digital i À Punt diuen que l'informe de la Guàrdia Civil en cita; Sánchez, en un comunicat que recull À Punt, retreu que no n'hi ha cap.`
    ],
    coincideixen: [
      `<b>La Fiscalia vol interrogar tres investigats abans de decidir.</b> Demana al jutge Pedraz que citi a declarar Cerdán, Díez i Dolset (Ara, RTVE, El Español, Europa Press).`,
      `<b>Sánchez és aforat.</b> Només el Suprem el pot investigar, i portar-hi el cas exigeix una base d'indicis suficient i motivada (El País, Nació Digital, El Debate, Europa Press).`,
      `<b>Tot parteix d'un informe de la Guàrdia Civil.</b> L'informe atribueix a Sánchez un paper rellevant en la trama i demana investigar-lo (Ara, Europa Press, À Punt, 20minutos).`
    ],
    preguntes: [
      `Quins indicis hauria de confirmar o desmentir una declaració perquè el cas passés al Suprem, i qui ho ha de valorar?`,
      `Un informe policial recull indicis, no proves jutjades. Com se n'hauria d'informar abans que un jutge els valori?`,
      `Com canvia la lectura del cas si el titular parla d'un rebuig a imputar Sánchez o d'un ajornament?`,
      `Les fiscals apliquen el mateix criteri que quan el PP va demanar imputar el PSOE. Fins a quin punt els partits fan servir les peticions d'imputació com a arma política?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "El País",
            `La Fiscalía pide al juez Pedraz que declaren Leire Díez, Cerdán y Dolset antes de decidir sobre la investigación a Pedro Sánchez`,
            "es",
            `https://elpais.com/espana/2026-12-03/la-fiscalia-pide-al-juez-pedraz-que-declaren-leire-diez-cerdan-y-dolset-antes-de-decidir-sobre-pedro-sanchez.html`
          ],
          [
            "pe",
            "elDiario.es",
            `La Fiscalía rechaza por ahora imputar a Pedro Sánchez en el caso de Leire Díez en contra de lo que pide la UCO`,
            "es",
            `https://www.eldiario.es/politica/fiscalia-rechaza-momento-imputacion-pedro-sanchez-caso-leire-diez-pedia-uco_1_13713748.html`
          ],
          [
            "pe",
            "RTVE",
            `Anticorrupción pide la declaración de Cerdán, Díez y Dolset antes de decidir si lleva a Sánchez al Supremo`,
            "es",
            `https://www.rtve.es/noticias/20261203/anticorrupcion-sanchez-uco-supremo-leire-cerdan/17342861.shtml`
          ],
          [
            "cat",
            "3Cat",
            `La Fiscalia rebutja per ara demanar que s'investigui Sánchez i vol que abans declarin Leire, Cerdán i Dolset`,
            "ca",
            `https://www.3cat.cat/3catinfo/la-fiscalia-rebutja-per-ara-demanar-que-sinvestigui-sanchez-i-vol-que-abans-declarin-leire-cerdan-i-dolset/noticia/3443552/`
          ],
          [
            "cat",
            "Ara",
            `La Fiscalia evita demanar la imputació de Sánchez: vol que abans declarin Leire Díez i Santos Cerdán`,
            "ca",
            `https://www.ara.cat/politica/fiscalia-evita-demanar-imputacio-sanchez-vol-declarin-leire-diez-santos-cerdan_1_5932136.html`
          ],
          [
            "cat",
            "El Nacional",
            `Anticorrupció demana interrogar Díez, Dolset i Cerdán per aclarir si Sánchez va intervenir en el cas Leire`,
            "ca",
            `https://www.elnacional.cat/ca/politica/anticorrupcio-demana-interrogar-diez-dolset-cerdan-aclarir-sanchez-intervenir-cas-leire_1735299_102.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `Anticorrupción solicita la declaración de Cerdán, Díez y Dolset antes de decidir sobre Sánchez`,
            "es",
            `https://www.lavanguardia.com/politica/20261203/11699982/anticorrupcion-solicita-declaracion-cerdan-diez-dolset-decidir-sobre-sanchez.html`
          ],
          [
            "cat",
            "Nació Digital",
            "La Fiscalia evita demanar per ara la imputació de Sánchez",
            "ca",
            `https://naciodigital.cat/politica/anticorrupcio-demana-interrogar-diez-cerdan-i-dolset-abans-de-decidir-si-sinvestiga-sanchez.html`
          ],
          [
            "ce",
            "ABC",
            `Anticorrupción pide interrogar a Leire Díez, Dolset y Cerdán antes de decidir sobre la imputación de Sánchez`,
            "es",
            `https://www.abc.es/espana/anticorrupcion-pide-interrogar-leire-diez-dolset-cerdan-20261203134858-nt.html`
          ],
          [
            "ce",
            "El Debate",
            `Anticorrupción pide interrogar a Cerdán, Leire Díez y Pérez Dolset antes de decidir sobre la imputación de Sánchez`,
            "es",
            `https://www.eldebate.com/espana/20261203/anticorrupcion-pide-interrogar-cerdan-leire-diez-perez-dolset-antes-decidir-sobre-imputacion-sanchez_488245.html`
          ],
          [
            "ce",
            "El Español",
            `Anticorrupción pide al juez que cite a Cerdán, Leire Díez y Pérez Dolset por el informe de la UCO que señala a Pedro Sánchez`,
            "es",
            `https://www.elespanol.com/espana/tribunales/20261203/anticorrupcion-pedira-declaren-senalan-sanchez-mensajes-decidir-pide-imputacion/1003744481623_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `Anticorrupción pide tomar declaración a Cerdán, la 'fontanera' del PSOE y Dolset antes de decidir sobre Pedro Sánchez`,
            "es",
            `https://www.elmundo.es/espana/2026/12/03/6b115f05fdddffe8358b45a6.html`
          ],
          [
            "ce",
            "Europa Press",
            `Anticorrupción pide al juez interrogar a Cerdán, Leire Díez y Dolset antes de decidir sobre investigar a Sánchez`,
            "es",
            `https://www.europapress.es/nacional/noticia-anticorrupcion-pide-juez-tome-declaracion-cerdan-leire-diez-perez-dolset-antes-decidir-sanchez-20261203134742.html`
          ],
          [
            "ce",
            "Libertad Digital",
            `Anticorrupción aplaza la imputación de Sánchez hasta que declaren los cabecillas de la trama`,
            "es",
            `https://www.libertaddigital.com/espana/2026-12-03/anticorrupcion-aplaza-posicionarse-sobre-la-imputacion-de-sanchez-hasta-que-hablen-leire-y-dolset-7501286/`
          ],
          [
            "sa",
            "20minutos",
            `Anticorrupción pide interrogar a Cerdán, Leire y Dolset antes de decidir sobre la imputación de Sánchez`,
            "es",
            `https://www.20minutos.es/nacional/anticorrupcion-pide-interrogar-cerdan-leire-diez-perez-dolset-antes-decidir-sobre-imputacion-pedro-sanchez_7069267_0.html`
          ],
          [
            "sa",
            "À Punt",
            `La Fiscalia demana que declaren Cerdán, Leire Díez i Dolset abans de decidir si investiga Sánchez`,
            "ca",
            `https://www.apuntmedia.es/noticies/politica/fiscalia-demana-declaren-cerdan-leire-diez-dolset-decidir-investiga-sanchez_1_1913321.html`
          ],
          [
            "sa",
            "aldia.cat",
            `Anticorrupció demana al jutge que interrogui Cerdán, Leire Díez i Dolset abans d'investigar Sánchez`,
            "es",
            `https://www.aldia.cat/espanya/noticia-anticorrupcio-demana-jutge-interrogui-cerdan-leire-diez-dolset-abans-dinvestigar-sanchez-20261203155637.html`
          ],
          [
            "sa",
            "Vozpópuli",
            `La Fiscalía pide interrogar a Leire, Cerdán y Dolset antes de decidir sobre la imputación de Sánchez`,
            "es",
            `https://www.vozpopuli.com/tribunales/el-juez-y-la-fiscalia-sopesan-interrogar-a-leire-cerdan-y-dolset-antes-de-decidir-sobre-la-imputacion-de-sanchez.html`
          ]
        ]
      },
      {
        date: "4 des",
        items: [
          [
            "pe",
            "El País",
            `La petición de Anticorrupción prolonga el horizonte judicial de Sánchez y del PSOE`,
            "es",
            `https://elpais.com/espana/2026-12-04/la-peticion-de-anticorrupcion-prolonga-el-horizonte-judicial-de-sanchez-y-del-psoe.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `La Fiscalía pide escuchar a Cerdán antes de decidir sobre Sánchez`,
            "es",
            `https://www.lavanguardia.com/politica/20261204/11700410/fiscalia-pide-escuchar-cerdan-decidir-sobre-sanchez.html`
          ],
          [
            "sa",
            "20minutos",
            `Los equilibrios de fiscales y juez: el aforamiento les impide investigar a Sánchez e ir al Supremo exige "indicios sólidos"`,
            "es",
            `https://www.20minutos.es/nacional/los-equilibrios-las-fiscales-juez-aforamiento-les-impide-investigar-sanchez-ir-supremo-exige-indicios-solidos_7069413_0.html`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (18): 3Cat, Ara, El Nacional, La Vanguardia, Nació Digital; 20minutos, À Punt, aldia.cat, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, Europa Press, Libertad Digital. Peces del 3 al 4 de desembre de 2026.`,
    es: {
      date: "3–4 dic",
      dateLong: "3 dic 2026",
      headline: `Caso Leire Díez: el mismo escrito fiscal, leído como un «no» a imputar a Sánchez o un «aún no»`,
      lead: `Un informe de la Guardia Civil atribuye a Sánchez un papel relevante en la trama, con reuniones y mensajes, algo que él niega. Antes de decidir si el caso va al Supremo, Anticorrupción pide al juez que interrogue a tres investigados: Leire Díez, Santos Cerdán y Pérez Dolset. La mayoría de los progresistas lee un no a imputarle; los conservadores, un aplazamiento.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: "La Fiscalía no da el paso, de momento.",
          text: `Ara titula que «evita demanar la imputació»; los medios catalanes recogen que Sánchez niega las reuniones y dice que las acusaciones son falsas, y dudas sobre las pruebas, en parte de la presidenta del PSOE (Ara, 3Cat, Nació Digital, El Nacional).`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: `Los medios sin afiliación definida explican qué dice el informe y qué pasos quedan.`,
          text: `À Punt detalla las reuniones que el informe atribuye a Sánchez; aldia.cat y 20minutos, que la Fiscalía quiere escuchar primero a los investigados, y Vozpópuli prevé que la decisión no llegará hasta 2027.`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "La Fiscalía rechaza, por ahora, imputar a Sánchez.",
          text: `Según elDiario.es, no hay ninguna prueba de que fuera a las reuniones que le atribuye el informe. También se recoge el desmentido de Sánchez (RTVE) y que llevar el caso al Supremo exige una base sólida de indicios (El País).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: `Los conservadores ven un aplazamiento y ponen los indicios por delante.`,
          text: `Anticorrupción «aplaza la imputación» (Libertad Digital), y se detallan mensajes y pagos que el informe atribuye a Sánchez y al PSOE (Libertad Digital, El Español). El Debate habla de guerra sucia socialista.`
        }
      ],
      puntCec: {
        bold: `Los medios conservadores apenas recogen el desmentido de Sánchez ni las dudas sobre las pruebas.`,
        text: `Ninguno de los siete conservadores que seguimos recoge dudas sobre la base del informe de la Guardia Civil, que sí aparecen en la mayoría de los progresistas (4 de 7). El desmentido de Sánchez también aparece sobre todo en los progresistas (4 de 7): solo un conservador lo recoge.`
      },
      noQuadra: [
        `<b>Los medios no coinciden en cuántas reuniones hubo ni en si Sánchez fue.</b> Tres, según la lectura que hace À Punt del informe de la Guardia Civil; dos a las que habría podido asistir, según elDiario.es, que dice que no hay ninguna prueba de que fuera.`,
        `<b>Sánchez niega que el informe contenga mensajes suyos.</b> Libertad Digital y À Punt dicen que el informe de la Guardia Civil los cita; Sánchez, en un comunicado que recoge À Punt, reprocha que no hay ninguno.`
      ],
      coincideixen: [
        `<b>La Fiscalía quiere interrogar a tres investigados antes de decidir.</b> Pide al juez Pedraz que cite a declarar a Cerdán, Díez y Dolset (Ara, RTVE, El Español, Europa Press).`,
        `<b>Sánchez es aforado.</b> Solo el Supremo puede investigarle, y llevar allí el caso exige una base de indicios suficiente y motivada (El País, Nació Digital, El Debate, Europa Press).`,
        `<b>Todo parte de un informe de la Guardia Civil.</b> El informe atribuye a Sánchez un papel relevante en la trama y pide investigarle (Ara, Europa Press, À Punt, 20minutos).`
      ],
      preguntes: [
        `¿Qué indicios tendría que confirmar o desmentir una declaración para que el caso pasara al Supremo, y quién debe valorarlo?`,
        `Un informe policial recoge indicios, no pruebas juzgadas. ¿Cómo se debería informar de ellos antes de que un juez los valore?`,
        `¿Cómo cambia la lectura del caso si el titular habla de un rechazo a imputar a Sánchez o de un aplazamiento?`,
        `Las fiscales aplican el mismo criterio que cuando el PP pidió imputar al PSOE. ¿Hasta qué punto los partidos usan las peticiones de imputación como arma política?`
      ],
      footerOutlets: `Medios seguidos (18): 3Cat, Ara, El Nacional, La Vanguardia, Nació Digital; 20minutos, À Punt, aldia.cat, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, Europa Press, Libertad Digital. Piezas del 3 al 4 de diciembre de 2026.`
    }
  },

  {
    id: "S17",
    date: "3 des",
    dateLong: "3 des 2026",
    tags: ["Economia"],
    outletsTotal: 18,
    headline: `El cap de Nvidia admet contraban de xips a la Xina, amb pocs matisos entre mitjans`,
    lead: `Jensen Huang va reconèixer al Senat dels Estats Units que ordinadors amb xips de Nvidia entren de contraban a la Xina. La cobertura és semblant; les diferències són menors: només alguns mitjans progressistes recorden que abans ho negava, i són gairebé els únics que posen el focus en el Departament de Comerç.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 4,
        outlets: "3Cat, Ara, El Nacional, La Vanguardia",
        bold: `L'admissió i els seus precedents.`,
        text: `S'explica que Huang reconeix el desviament i es posa atenció als seus vincles amb Trump; Ara i El Nacional recorden a més que abans s'havia dit una altra cosa (3Cat, Ara, El Nacional, La Vanguardia).`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 3,
        outlets: "20minutos, EFE, Las Provincias",
        bold: `L'admissió i la credibilitat.`,
        text: `20minutos destaca que hi ha xips que han arribat a la Xina; l'agència EFE, les incoherències del testimoni; Las Provincias, la duresa dels congressistes.`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 3,
        outlets: "El País, elDiario.es, RTVE",
        bold: "Contraban admès i vincles amb Trump.",
        text: `elDiario.es hi afegeix el paper del Departament de Comerç i recorda que Huang havia negat el contraban (elDiario.es, El País, RTVE).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 8,
        outlets: `ABC, El Debate, El Español, El Mundo, La Razón, OKDiario, The Objective, VOZ`,
        bold: `L'interrogatori i la defensa de Trump.`,
        text: `Destaca el to dur dels senadors, que segons El Mundo «acorralan» Huang i segons ABC el «abronca» el Congrés; The Objective se centra en el suport que li dona Trump.`
      }
    ],
    puntCec: {
      items: [
        {
          bold: "Les contradiccions queden en un costat.",
          text: `Dels 15 mitjans progressistes i conservadors que seguim, 3 dels 6 progressistes recorden que Huang o Nvidia havien dit una altra cosa, i cap dels 9 conservadors.`
        },
        {
          bold: "El Departament de Comerç, gairebé també.",
          text: `El paper del departament que controla les exportacions l'expliquen 3 progressistes i un sol conservador (La Razón).`
        }
      ]
    },
    noQuadra: [
      `<b>Sessió a porta tancada.</b> Huang va declarar dimarts davant la Cambra de Representants durant 11 hores, segons RTVE i El País, o 12, segons elDiario.es.`
    ],
    coincideixen: [
      `<b>Contraban reconegut.</b> Huang va admetre davant del Comitè de Banca del Senat que equips amb xips de Nvidia arriben a la Xina de contraban (3Cat, elDiario.es, El Español, OKDiario).`,
      `<b>La línia de defensa.</b> Huang nega haver venut xips restringits a clients sospitosos de desviar-los i situa el problema més avall de la cadena de venda (El Nacional, RTVE, El Debate).`
    ],
    preguntes: [
      `Si el fabricant diu que el desviament passa lluny d'ell, qui hauria de respondre dels xips un cop venuts?`,
      `Els controls d'exportació depenen d'un Govern i d'unes empreses amb interessos propis. Quines garanties farien creïble que es compleixen?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "El País",
            `Ro Khanna, congresista que interrogó durante 11 horas a Jensen Huang: “La Administración de Trump primó el lucro a la seguridad nacional”`,
            "es",
            `https://elpais.com/us/2026-12-03/ro-khanna-congresista-que-interrogo-durante-11-horas-a-jensen-huang-la-administracion-de-trump-primo-el-lucro-a-la-seguridad-nacional.html`
          ],
          [
            "pe",
            "El País",
            `Jensen Huang reconoce que se produjo contrabando de chips de Nvidia a China`,
            "es",
            `https://elpais.com/us/2026-12-03/jensen-huang-reconoce-que-se-produjo-contrabando-de-chips-de-nvidia-a-china.html`
          ],
          [
            "pe",
            "elDiario.es",
            `Jensen Huang reconoce ante el Senado de EEUU que "equipos informáticos con chips" de Nvidia entran "de contrabando en China"`,
            "es",
            `https://www.eldiario.es/economia/jensen-huang-asegura-senado-eeuu-nvidia-no-facilitado-chips-china-no-sabia-alice-huang-fuera-espia_1_13714719.html`
          ],
          [
            "pe",
            "RTVE",
            `Jensen Huang reconoce que se han desviado chips de Nvidia a China en su comparecencia ante el Senado de EE. UU.`,
            "es",
            `https://www.rtve.es/noticias/20261203/jensen-huang-reconoce-se-han-introducido-chips-nvidia-china/17343642.shtml`
          ],
          [
            "cat",
            "3Cat",
            `Jensen Huang reconeix que s'han introduït xips de Nvidia de contraban a la Xina`,
            "ca",
            `https://www.3cat.cat/3catinfo/jensen-huang-reconeix-que-shan-introduit-xips-de-nvidia-de-contraban-a-la-xina/noticia/3443626/`
          ],
          [
            "cat",
            "Ara",
            `L’advocat de Nvidia contradiu Jensen Huang davant del Congrés dels EUA`,
            "ca",
            `https://www.ara.cat/economia/tecnologia/l-advocat-nvidia-contradiu-jensen-huang-davant-congres-dels-eua_1_5931710.html`
          ],
          [
            "cat",
            "Ara",
            `Huang admet que hi va haver desviament de xips de Nvidia a la Xina`,
            "ca",
            `https://www.ara.cat/economia/tecnologia/huang-nega-nvidia-vengues-xips-empreses-desviessin-xina_1_5932318.html`
          ],
          [
            "cat",
            "El Nacional",
            `Jensen Huang, al Senat: "Nvidia no ha venut xips restringits a qui crèiem que els desviaria a la Xina"`,
            "ca",
            `https://www.elnacional.cat/ca/tecnologia/jensen-huang-senat-nvidia-no-ha-venut-xips-restringits-qui-creiem-desviaria-xina_1735584_102.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `Jensen Huang asegura en el Senado que Trump nunca le dijo que era accionista de Nvidia`,
            "es",
            `https://www.lavanguardia.com/economia/20261203/11700154/jensen-huang-asegura-trump-nunca-le-dijo-accionista-nvidia.html`
          ],
          [
            "ce",
            "ABC",
            `«¿Usted cree que Elvis está vivo?»: el Congreso abronca a Huang y cuestiona su credibilidad`,
            "es",
            `https://www.abc.es/internacional/jensen-huang-intenta-despejar-ante-senado-sospechas-20261203193902-nt.html`
          ],
          [
            "ce",
            "El Debate",
            `Jensen Huang reconoce que se han introducido chips de Nvidia de contrabando en China`,
            "es",
            `https://www.eldebate.com/internacional/20261203/jensen-huang-reconoce-han-introducido-chips-nvidia-contrabando-china_488444.html`
          ],
          [
            "ce",
            "El Español",
            `Jensen Huang reconoce en el Senado de EEUU que se han introducido chips de Nvidia de contrabando en China`,
            "es",
            `https://www.elespanol.com/mundo/20261203/jensen-huang-reconoce-senado-eeuu-introducido-chips-nvidia-contrabando-china/1003744483238_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `Los senadores acorralan a Jensen Huang: reconoce por primera vez que hubo exportaciones de chips a China`,
            "es",
            `https://www.elmundo.es/economia/2026/12/03/6b119fdde85ece6a568b4573.html`
          ],
          [
            "ce",
            "La Razón",
            `Jensen Huang reconoce que considera que semiconductores sujetos a restricciones de EE UU han terminado en China`,
            "es",
            `https://www.larazon.es/internacional/jensen-huang-reconoce-que-considera-que-semiconductores-sujetos-restricciones-han-terminado-china_202612036b11c0783ff32874f90b323b.html`
          ],
          [
            "ce",
            "OKDiario",
            `Jensen Huang reconoce que existió contrabando de chips de Nvidia a China`,
            "es",
            `https://okdiario.com/economia/jensen-huang-reconoce-primera-vez-que-existio-contrabando-chips-nvidia-china-21338469`
          ],
          [
            "ce",
            "The Objective",
            `Trump sale en defensa de Jensen Huang y pide al Congreso que no prolongue la investigación`,
            "es",
            `https://theobjective.com/internacional/2026-12-03/trump-jensen-huang-congreso-no-prolongue-investigacion/`
          ],
          [
            "ce",
            "VOZ",
            `Huang reconoce que se están introduciendo de contrabando en el extranjero chips sensibles de Nvidia`,
            "es",
            `https://voz.us/es/politica/261203/1001111/huang-reconoce-que-se-estan-introduciendo-de-contrabando-en-el-extranjero-chips-sensibles.html`
          ],
          [
            "sa",
            "20minutos",
            `Jensen Huang admite ante el Senado de EEUU que chips de Nvidia han llegado hasta China de contrabando`,
            "es",
            `https://www.20minutos.es/internacional/jensen-huang-comparece-ante-senado-eeuu-para-dar-explicaciones-por-crisis-nvidia_7069376_0.html`
          ],
          [
            "sa",
            "EFE",
            `Huang’s testimony before Senate reveals inconsistencies in Nvidia’s chip control policies`,
            "es",
            `https://efe.com/english/science-and-technology/2026-12-03/huangs-testimony-before-senate-reveals-inconsistencies/`
          ],
          [
            "sa",
            "Las Provincias",
            `«¿Usted cree que Elvis está vivo?»: el Congreso abronca a Huang y cuestiona su credibilidad`,
            "es",
            `https://www.lasprovincias.es/internacional/eeuu/cree-elvis-vivo-congreso-abronca-huang-cuestiona-20261203200745-ntrc.html`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (18): 3Cat, Ara, El Nacional, La Vanguardia; 20minutos, EFE, Las Provincias; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, La Razón, OKDiario, The Objective, VOZ. Peces del 3 de desembre de 2026.`,
    es: {
      date: "3 dic",
      dateLong: "3 dic 2026",
      headline: `El jefe de Nvidia admite contrabando de chips a China, con pocos matices entre medios`,
      lead: `Jensen Huang reconoció en el Senado de Estados Unidos que ordenadores con chips de Nvidia entran de contrabando en China. La cobertura es parecida; las diferencias son menores: solo algunos medios progresistas recuerdan que antes lo negaba, y son casi los únicos que ponen el foco en el Departamento de Comercio.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: "La admisión y sus precedentes.",
          text: `Se explica que Huang reconoce el desvío y se atiende a sus vínculos con Trump; Ara y El Nacional recuerdan además que antes se había dicho otra cosa (3Cat, Ara, El Nacional, La Vanguardia).`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: "La admisión y la credibilidad.",
          text: `20minutos destaca que hay chips que han llegado a China; la agencia EFE, las incoherencias del testimonio; Las Provincias, la dureza de los congresistas.`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "Contrabando admitido y vínculos con Trump.",
          text: `elDiario.es añade el papel del Departamento de Comercio y recuerda que Huang había negado el contrabando (elDiario.es, El País, RTVE).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: "El interrogatorio y la defensa de Trump.",
          text: `Destaca el tono duro de los senadores, que según El Mundo «acorralan» a Huang y según ABC el Congreso le «abronca»; The Objective se centra en el apoyo que le da Trump.`
        }
      ],
      puntCec: {
        items: [
          {
            bold: "Las contradicciones se quedan en un lado.",
            text: `De los 15 medios progresistas y conservadores que seguimos, 3 de los 6 progresistas recuerdan que Huang o Nvidia habían dicho otra cosa, y ninguno de los 9 conservadores.`
          },
          {
            bold: "El Departamento de Comercio, casi también.",
            text: `El papel del departamento que controla las exportaciones lo explican 3 progresistas y un solo conservador (La Razón).`
          }
        ]
      },
      noQuadra: [
        `<b>Sesión a puerta cerrada.</b> Huang declaró el martes ante la Cámara de Representantes durante 11 horas, según RTVE y El País, o 12, según elDiario.es.`
      ],
      coincideixen: [
        `<b>Contrabando reconocido.</b> Huang admitió ante el Comité de Banca del Senado que equipos con chips de Nvidia llegan a China de contrabando (3Cat, elDiario.es, El Español, OKDiario).`,
        `<b>La línea de defensa.</b> Huang niega haber vendido chips restringidos a clientes sospechosos de desviarlos y sitúa el problema más abajo en la cadena de venta (El Nacional, RTVE, El Debate).`
      ],
      preguntes: [
        `Si el fabricante dice que el desvío ocurre lejos de él, ¿quién debería responder de los chips una vez vendidos?`,
        `Los controles de exportación dependen de un Gobierno y de unas empresas con intereses propios. ¿Qué garantías harían creíble que se cumplen?`
      ],
      footerOutlets: `Medios seguidos (18): 3Cat, Ara, El Nacional, La Vanguardia; 20minutos, EFE, Las Provincias; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, La Razón, OKDiario, The Objective, VOZ. Piezas del 3 de diciembre de 2026.`
    }
  },

  {
    id: "S18",
    date: "3 des",
    dateLong: "3 des 2026",
    tags: ["Immigració", "Política"],
    outletsTotal: 12,
    headline: `El Rei defensa Ceuta davant Europa: uns mitjans hi posen el Marroc al centre`,
    lead: `Felip VI va qualificar a Brussel·les l'entrada massiva a Ceuta d'aquest estiu d'atac greu contra les fronteres, i va dir que són també les de la Unió Europea. Això centra la cobertura; part dels mitjans conservadors hi afegeixen el Marroc, i cap mitjà progressista català dels que seguim en parla.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 1,
        outlets: "La Vanguardia",
        bold: "La protecció de la frontera sud.",
        text: `Només un mitjà català dels que seguim, La Vanguardia, en parla, i hi destaca la defensa que el Rei fa de protegir aquesta frontera.`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 3,
        outlets: "20minutos, EFE, Vozpópuli",
        bold: "El suport europeu a Ceuta.",
        text: `Vozpópuli i EFE recullen les demandes del president de la ciutat, com ara més protecció de la frontera; 20minutos destaca les paraules del Rei.`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 3,
        outlets: "El País, elDiario.es, RTVE",
        bold: "Les paraules del Rei i el seu context.",
        text: `El País titula amb el «gravísimo atentado»; elDiario.es destaca la crida a la convivència quan, segons recorda, l'extrema dreta pot entrar al govern, i RTVE explica que el Govern de Sánchez va impulsar l'entrada al Comitè.`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 5,
        outlets: "ABC, El Debate, El Español, El Mundo, Libertad Digital",
        bold: "La frontera i el Marroc.",
        text: `El Español destaca el «mutismo de Marruecos»; Libertad Digital diu que el Rei «sube el tono» després de la caiguda de Sánchez, i El Mundo precisa que l'entrada venia del Marroc.`
      }
    ],
    puntCec: {
      items: [
        {
          bold: `El Marroc surt sobretot d'un costat.`,
          text: `Dels 9 mitjans progressistes i conservadors que seguim, l'esmenten 3 dels 6 conservadors i 1 dels 3 progressistes (RTVE).`
        },
        {
          bold: "Falta la veu progressista catalana.",
          text: `Cap dels mitjans progressistes catalans que seguim ha cobert el discurs.`
        },
        {
          bold: "Les persones que van entrar no hi parlen.",
          text: `Cap mitjà que seguim recull la seva veu ni contrasta que se'n digui un atemptat.`
        }
      ]
    },
    coincideixen: [
      `<b>Les paraules del Rei.</b> L'entrada massiva de l'estiu va ser un atemptat molt greu contra les fronteres (elDiario.es, RTVE, ABC, El Español).`,
      `<b>Una frontera europea.</b> El Rei va defensar que les fronteres exteriors dels estats són la frontera exterior de la Unió Europea (elDiario.es, RTVE, El Debate, EFE).`
    ],
    preguntes: [
      `Quan un cap d'Estat parla d'atemptat contra les fronteres, qui se n'assenyala com a responsable i qui queda sense anomenar?`,
      `Si la frontera de Ceuta és europea, quines obligacions hi té la Unió, tant sobre el control com sobre les persones que arriben?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "El País",
            `El Rey recuerda en Bruselas que la entrada masiva de migrantes en Ceuta fue un “gravísimo atentado” contra la frontera`,
            "es",
            `https://elpais.com/espana/2026-12-03/el-rey-recuerda-que-la-entrada-masiva-de-migrantes-en-ceuta-fue-un-gravisimo-atentado-contra-la-frontera.html`
          ],
          [
            "pe",
            "elDiario.es",
            `El rey Felipe VI señala como "gravísimo atentado" la crisis de Ceuta y pide que las fronteras de la UE sean solo una`,
            "es",
            `https://www.eldiario.es/politica/rey-felipe-vi-senala-gravisimo-atentado-crisis-ceuta-pide-fronteras-ue-sean_1_13713667.html`
          ],
          [
            "pe",
            "RTVE",
            `El rey arropa a Ceuta y Melilla tras su entrada en el Comité de las Regiones y tacha de "gravísimo atentado" la entrada masiva`,
            "es",
            `https://www.rtve.es/noticias/20261203/rey-felipe-vi-ceuta-melilla-comite-regiones-ue/17342503.shtml`
          ],
          [
            "cat",
            "La Vanguardia",
            `El Rey defiende en Bruselas la importancia de proteger la frontera sur`,
            "es",
            `https://www.lavanguardia.com/politica/20261203/11699894/rey-defiende-bruselas-importancia-proteger-frontera-sur-ue.html`
          ],
          [
            "ce",
            "ABC",
            `El Rey defiende en Bruselas la necesidad de protegerse tras el «gravísimo atentado contra nuestra frontera» en Ceuta`,
            "es",
            `https://www.abc.es/espana/casa-real/rey-felipe-interviene-comite-europeo-regiones-20261203112656-nt.html`
          ],
          [
            "ce",
            "El Debate",
            `El Rey respalda a Ceuta y Melilla en Bruselas: «Que nadie subestime nuestra fuerza»`,
            "es",
            `https://www.eldebate.com/espana/casa-real/20261203/rey-respalda-ceuta-melilla-bruselas-nadie-subestime-nuestra-fuerza_488189.html`
          ],
          [
            "ce",
            "El Español",
            `El Rey pide en Bruselas proteger Ceuta como frontera sur de la UE: "Lo ocurrido este verano fue un gravísimo atentado"`,
            "es",
            `https://www.elespanol.com/mundo/europa/20261203/rey-pide-bruselas-proteger-ceuta-frontera-sur-ue-ocurrido-verano-gravisimo-atentado/1003744482319_0.html`
          ],
          [
            "ce",
            "El Español",
            `El Rey alza la voz por Ceuta y Melilla ante el repentino mutismo de Marruecos`,
            "es",
            `https://www.elespanol.com/mundo/20261203/rey-alza-voz-ceuta-melilla-repentino-mutismo-marruecos/1003744482809_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `El Rey denuncia en Bruselas el "gravísimo atentado" que sufrió Ceuta con la entrada masiva`,
            "es",
            `https://www.elmundo.es/espana/2026/12/03/6b115c5be85ece7a238b459b.html`
          ],
          [
            "ce",
            "El Mundo",
            `El Rey denuncia en Bruselas el "gravísimo atentado" que sufrió Ceuta con la entrada "masiva" de inmigrantes desde Marruecos`,
            "es",
            `https://www.elmundo.es/espana/2026/12/03/6b11733ee4d4d8002c8b45b1-video.html`
          ],
          [
            "ce",
            "Libertad Digital",
            `El Rey sube el tono sobre Ceuta en su primer discurso tras la caída de Sánchez`,
            "es",
            `https://www.libertaddigital.com/espana/2026-12-03/el-rey-sube-el-tono-sobre-ceuta-en-su-primer-discurso-tras-la-caida-de-sanchez-7501520/`
          ],
          [
            "sa",
            "20minutos",
            `El rey Felipe VI califica en Bruselas de "gravísimo atentado a las fronteras" la crisis de Ceuta`,
            "es",
            `https://www.20minutos.es/nacional/felipe-vi-pide-proteger-las-fronteras-europeas-con-solidaridad-reivindica-papel-ceuta-melilla-son-un-ejemplo_7069063_0.html`
          ],
          [
            "sa",
            "EFE",
            `Felipe VI y Vivas piden en Bruselas «solidaridad» y más respaldo de la UE para Ceuta`,
            "es",
            `https://efe.com/euro-efe/2026-12-03/felipe-vi-y-vivas-piden-en-bruselas-solidaridad-y-mas-respaldo-de-la-ue-para-ceuta/`
          ],
          [
            "sa",
            "Vozpópuli",
            `Felipe VI reclama a Europa "redoblar el compromiso" con Ceuta tras el "gravísimo atentado" de este verano`,
            "es",
            `https://www.vozpopuli.com/espana/politica/felipe-vi-reclama-a-europa-redoblar-el-compromiso-con-ceuta-tras-el-gravisimo-atentado-de-este-verano.html`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (12): La Vanguardia; 20minutos, EFE, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, Libertad Digital. Peces del 3 de desembre de 2026.`,
    es: {
      date: "3 dic",
      dateLong: "3 dic 2026",
      headline: `El Rey defiende Ceuta ante Europa: algunos medios ponen a Marruecos en el centro`,
      lead: `Felipe VI calificó en Bruselas la entrada masiva en Ceuta de este verano de grave ataque contra las fronteras, y dijo que son también las de la Unión Europea. Eso centra la cobertura; parte de los medios conservadores añaden a Marruecos, y ningún medio progresista catalán de los que seguimos habla de ello.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: "La protección de la frontera sur.",
          text: `Solo un medio catalán de los que seguimos, La Vanguardia, habla de ello, y destaca la defensa que hace el Rey de proteger esa frontera.`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: "El apoyo europeo a Ceuta.",
          text: `Vozpópuli y EFE recogen las demandas del presidente de la ciudad, como más protección de la frontera; 20minutos destaca las palabras del Rey.`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "Las palabras del Rey y su contexto.",
          text: `El País titula con el «gravísimo atentado»; elDiario.es destaca el llamamiento a la convivencia cuando, según recuerda, la extrema derecha puede entrar en el gobierno, y RTVE explica que el Gobierno de Sánchez impulsó la entrada en el Comité.`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: "La frontera y Marruecos.",
          text: `El Español destaca el «mutismo de Marruecos»; Libertad Digital dice que el Rey «sube el tono» tras la caída de Sánchez, y El Mundo precisa que la entrada venía de Marruecos.`
        }
      ],
      puntCec: {
        items: [
          {
            bold: "Marruecos aparece sobre todo en un lado.",
            text: `De los 9 medios progresistas y conservadores que seguimos, lo mencionan 3 de los 6 conservadores y 1 de los 3 progresistas (RTVE).`
          },
          {
            bold: "Falta la voz progresista catalana.",
            text: `Ninguno de los medios progresistas catalanes que seguimos ha cubierto el discurso.`
          },
          {
            bold: "Las personas que entraron no hablan.",
            text: `Ningún medio que seguimos recoge su voz ni contrasta que se llame atentado.`
          }
        ]
      },
      coincideixen: [
        `<b>Las palabras del Rey.</b> La entrada masiva del verano fue un atentado muy grave contra las fronteras (elDiario.es, RTVE, ABC, El Español).`,
        `<b>Una frontera europea.</b> El Rey defendió que las fronteras exteriores de los estados son la frontera exterior de la Unión Europea (elDiario.es, RTVE, El Debate, EFE).`
      ],
      preguntes: [
        `Cuando un jefe de Estado habla de atentado contra las fronteras, ¿a quién se señala como responsable y quién queda sin nombrar?`,
        `Si la frontera de Ceuta es europea, ¿qué obligaciones tiene la Unión, tanto sobre el control como sobre las personas que llegan?`
      ],
      footerOutlets: `Medios seguidos (12): La Vanguardia; 20minutos, EFE, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, Libertad Digital. Piezas del 3 de diciembre de 2026.`
    }
  }
];
