// Stories for the site. Exported from the Newsroom Sheet by quediuqui-publish (Sheet rev 298), last run 2026-12-10: S19, S20, S24.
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
      `<b>Els mitjans no coincideixen en si l'informe situa Sánchez en reunions.</b> À Punt en compta tres (Moncloa, Ferraz i un restaurant) entre les 22 seqüències de la UCO; elDiario.es, dues on el president podria haver estat, sense cap prova. Sánchez nega haver-s'hi reunit (Nació Digital).`,
      `<b>Els mitjans no coincideixen en si l'informe inclou missatges de Sánchez.</b> Libertad Digital diu que n'hi ha de seus a Cerdán per Signal, i À Punt, que la UCO en cita; Sánchez assegura que no n'hi ha cap de seu (À Punt). Ara i Vozpópuli citen missatges d'altres investigats sobre ell.`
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
        `<b>Los medios no coinciden en si el informe sitúa a Sánchez en reuniones.</b> À Punt cuenta tres (Moncloa, Ferraz y un restaurante) entre las 22 secuencias de la UCO; elDiario.es, dos donde el presidente podría haber estado, sin ninguna prueba. Sánchez niega haber ido (Nació Digital).`,
        `<b>Los medios no coinciden en si el informe incluye mensajes de Sánchez.</b> Libertad Digital dice que hay mensajes suyos a Cerdán por Signal, y À Punt, que la UCO los cita; Sánchez asegura que no hay ninguno suyo (À Punt). Ara y Vozpópuli citan mensajes de otros investigados sobre él.`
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
      `<b>Els mitjans no coincideixen en si Alice Huang és una espia.</b> elDiario.es l'anomena espia xinesa sense matisos; Ara, 3Cat i Las Provincias, presumpta o sospitosa d'espia; RTVE, El Español i El Debate atribueixen l'etiqueta al Govern de Trump o a la intel·ligència dels EUA.`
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
        `<b>Los medios no coinciden en si Alice Huang es una espía.</b> elDiario.es la llama espía china sin matices; Ara, 3Cat y Las Provincias, presunta o sospechosa de espionaje; RTVE, El Español y El Debate atribuyen la etiqueta al Gobierno de Trump o a la inteligencia de EE. UU.`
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
  },

  {
    id: "S19",
    date: "3–4 des",
    dateLong: "3 des 2026",
    tags: ["Política"],
    outletsTotal: 20,
    headline: `González torna a Veneçuela: «president electe» per a uns, excandidat per als altres`,
    lead: `Edmundo González, candidat de l'oposició el 2024, va tornar a Caracas el 3 de desembre després de més de dos anys d'exili a Espanya i onze mesos després que els EUA capturessin Maduro; el va rebre l'opositora María Corina Machado. Els mitjans ho expliquen igual; canvia com l'anomenen: tres conservadors estatals, president electe, i la majoria dels altres, excandidat.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 4,
        outlets: "3Cat, Ara, La Vanguardia, VilaWeb",
        bold: `El reben a l'aeroport malgrat l'accés restringit.`,
        text: `El partit de Machado denuncia que les autoritats van blocar l'accés (VilaWeb, 3Cat), i va ser un bany de masses (La Vanguardia). L'antichavisme el té per guanyador del 2024, i l'última paraula sobre les eleccions serà de Washington (Ara).`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 4,
        outlets: "20minutos, À Punt, EFE, Vozpópuli",
        bold: "Un retorn que tanca un exili forçat.",
        text: `Hi destaquen l'arribada i la resposta del ministre de l'Interior, Diosdado Cabello, que l'havia amenaçat (EFE); l'alegria i el bany de masses (20minutos); la seva trajectòria (Vozpópuli), i que va fugir després de denunciar frau (À Punt).`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 3,
        outlets: "El País, elDiario.es, RTVE",
        bold: "Machado i una multitud el reben a Caracas.",
        text: `El retorn arriba en una transició sota la tutela dels EUA, que no han convidat González ni Machado a les converses (RTVE), gairebé un any després de l'atac nord-americà que va acabar amb la detenció de Maduro (elDiario.es).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 9,
        outlets: `ABC, El Confidencial, El Español, El Mundo, Europa Press, Libertad Digital, OKDiario, The Objective, VOZ`,
        bold: "Machado i una multitud el reben.",
        text: `Alguns l'anomenen president electe (Libertad Digital, OKDiario, VOZ) i el lliguen a la intervenció dels EUA (VOZ, Libertad Digital). El retorn pot impulsar les eleccions del 2027 (El Español) o no alterar l'equilibri de forces (El Confidencial).`
      }
    ],
    puntCec: {
      items: [
        {
          bold: "Cap costat no deixa fora res de pes.",
          text: `Dels 16 mitjans progressistes i conservadors que seguim, cap aspecte surt només d'un costat; el més desigual, la resposta del Govern veneçolà, l'esmenten la meitat dels progressistes i dos conservadors (3 de 6 i 2 de 10).`
        },
        {
          bold: `Ningú no aclareix si l'ordre de detenció continua vigent.`,
          text: `Cap mitjà no diu si s'ha anul·lat, malgrat l'amnistia del febrer (Ara, 3Cat), ni recull cap declaració del Govern de Delcy Rodríguez sobre l'arribada.`
        }
      ]
    },
    noQuadra: [
      `<b>El percentatge de González el 2024 depèn de qui compta.</b> El Consejo Nacional Electoral li va donar el 43,18% dels vots, sense publicar resultats per mesa; el Carter Center, amb les actes que va recollir l'oposició, més del 67% (VOZ). Canvia la font: el recompte oficial o les actes.`,
      `<b>Els mitjans no coincideixen en si torna un president electe o un excandidat.</b> Libertad Digital, OKDiario i VOZ en diuen president electe; la majoria dels altres, excandidat, i atribueixen la victòria a qui la hi reconeix, com l'Eurocambra (Ara, El Español). Ell diu que custodia un mandat.`
    ],
    coincideixen: [
      `<b>González va entrar al país sense ser retingut.</b> Va aterrar a Maiquetía, prop de Caracas, en un vol comercial des de Madrid i va passar el control migratori sense problemes; el 2024 havia marxat amb una ordre de detenció en contra (EFE, RTVE, ABC).`,
      `<b>Machado el va rebre amb una multitud.</b> La líder opositora, que havia tornat el 25 d'octubre, l'esperava a l'aeroport, i més de 200 motos els van acompanyar fins a Caracas (Libertad Digital, El Confidencial, À Punt, 3Cat).`,
      `<b>González promet tornar als carrers amb Machado quan calgui.</b> En un vídeo a X va dir que torna per ajudar a consolidar la democràcia i que la captura de Maduro pels EUA va obrir una nova etapa (OKDiario, RTVE, El Español, À Punt).`,
      `<b>L'oposició vol eleccions el 2027.</b> Machado proposa el juliol, i la presidenta interina, Delcy Rodríguez, promet convocar-les però encara no n'ha fixat la data (El Español, 3Cat, OKDiario).`
    ],
    preguntes: [
      `Si l'autoritat electoral no va publicar mai els resultats per mesa, amb quines proves es pot presentar algú com a guanyador d'unes eleccions?`,
      `González diu que és custodi d'un mandat dels veneçolans. Quin pes pot tenir aquest mandat en una transició que depèn tant de Washington?`,
      `Què hauria de canviar perquè un opositor pugui tornar sense dependre de la bona voluntat del govern que el perseguia?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "El País",
            `Edmundo González vuelve a Venezuela de su exilio en España: “Regresamos con esperanzas”`,
            "es",
            `https://elpais.com/videos/2026-12-03/edmundo-gonzalez-vuelve-a-venezuela-de-su-exilio-en-espana-regresamos-con-esperanzas.html`
          ],
          [
            "cat",
            "Ara",
            `L’opositor Edmundo González torna avui a Veneçuela després de dos anys d’exili a Espanya`,
            "ca",
            `https://www.ara.cat/internacional/america/l-opositor-edmundo-gonzalez-torna-avui-venecuela-despres-anys-d-exili-espanya_1_5931980.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `Edmundo González regresa a Venezuela tras dos años de exilio en Madrid`,
            "es",
            `https://www.lavanguardia.com/internacional/20261203/11700313/edmundo-gonzalez-regresa-venezuela-dos-anos-exilio-madrid.html`
          ],
          [
            "ce",
            "Libertad Digital",
            `Edmundo González Urrutia pone fin a su exilio en España y viaja a Venezuela`,
            "es",
            `https://www.libertaddigital.com/internacional/latinoamerica/2026-12-03/edmundo-gonzalez-urrutia-pone-fin-a-su-exilio-en-espana-y-viaja-a-venezuela-7501698/`
          ],
          [
            "ce",
            "OKDiario",
            `Edmundo González regresa a Venezuela tras más de dos años de exilio en España: «Vuelvo con alegría y esperanza»`,
            "es",
            `https://okdiario.com/internacional/edmundo-gonzalez-regresa-venezuela-mas-dos-anos-exilio-mucha-alegria-esperanza-21338023`
          ],
          [
            "ce",
            "The Objective",
            `María Corina Machado y la oposición esperan la vuelta de Edmundo González a Venezuela`,
            "es",
            `https://theobjective.com/internacional/2026-12-03/maria-corina-machado-oposicion-esperan-vuelta-edmundo-gonzalez-venezuela/`
          ],
          [
            "ce",
            "VOZ",
            `Edmundo González regresa a Venezuela dos años después tras sufrir la represión de Nicolás Maduro`,
            "es",
            `https://voz.us/es/mundo/261203/1001119/edmundo-gonzalez-regresa-a-venezuela-dos-anos-despues.html`
          ],
          [
            "sa",
            "20minutos",
            `Edmundo González regresa a Venezuela con "mucha alegría" y "esperanza" tras más de dos años de exilio`,
            "es",
            `https://www.20minutos.es/internacional/edmundo-gonzalez-regresa-venezuela-con-mucha-alegria-esperanza-tras-mas-dos-anos-exilio_7069469_0.html`
          ],
          [
            "sa",
            "EFE",
            `Diosdado Cabello sobre el regreso a Venezuela de Edmundo González Urrutia: «Que venga»`,
            "es",
            `https://efe.com/mundo/2026-12-03/diosdado-cabello-regreso-edmundo-gonzalez-venezuela/`
          ],
          [
            "sa",
            "EFE",
            `¿Quién es Edmundo González Urrutia, el «presidente» aclamado por la oposición que regresa a Venezuela?`,
            "es",
            `https://efe.com/mundo/2026-12-03/quien-es-edmundo-gonzalez-urrutia-expresidente-presidencial-regresa-venezuela/`
          ],
          [
            "sa",
            "Vozpópuli",
            `De presidente electo al exilio: Edmundo González Urrutia regresa a Venezuela dos años después`,
            "es",
            `https://www.vozpopuli.com/internacional/de-presidente-electo-al-exilio-edmundo-gonzalez-urrutia-regresa-a-venezuela-2-anos-despues.html`
          ]
        ]
      },
      {
        date: "4 des",
        items: [
          [
            "pe",
            "El País",
            `Edmundo González Urrutia vuelve a Venezuela desde su exilio en España`,
            "es",
            `https://elpais.com/america/2026-12-04/edmundo-gonzalez-urrutia-vuelve-a-venezuela-desde-su-exilio-en-espana.html`
          ],
          [
            "pe",
            "elDiario.es",
            `El opositor Edmundo González vuelve a Venezuela tras dos años en España`,
            "es",
            `https://www.eldiario.es/internacional/edmundo-gonzalez-vuelve-venezuela-anos-espana_1_13715932.html`
          ],
          [
            "pe",
            "RTVE",
            `Edmundo González regresa a Venezuela tras más de dos años de exilio en España`,
            "es",
            `https://www.rtve.es/noticias/20261204/edmundo-gonzalez-regresa-caracas-mas-dos-anos-exilio-espana/17342502.shtml`
          ],
          [
            "cat",
            "3Cat",
            `Edmundo González Urrutia, opositor de Maduro, torna a Veneçuela després de dos anys d'exili a Espanya`,
            "ca",
            `https://www.3cat.cat/3catinfo/edmundo-gonzalez-urrutia-opositor-de-maduro-torna-a-venecuela-despres-de-dos-anys-dexili-a-espanya/noticia/3443680/`
          ],
          [
            "cat",
            "La Vanguardia",
            `Baño de masas en la llegada de Edmundo González Urrutia a Venezuela`,
            "es",
            `https://www.lavanguardia.com/internacional/20261204/11700623/bano-masas-llegada-edmundo-gonzalez-urrutia-venezuela.html`
          ],
          [
            "cat",
            "VilaWeb",
            `Edmundo González torna a Veneçuela després de més de dos anys d’exili`,
            "ca",
            `https://www.vilaweb.cat/noticies/edmundo-gonzalez-torna-venecuela-exili/`
          ],
          [
            "ce",
            "ABC",
            `Edmundo González deja el exilio en España y entra sin problemas en Venezuela`,
            "es",
            `https://www.abc.es/internacional/edmundo-gonzalez-deja-exilio-madrid-vuelve-familia-20261204001954-nt.html`
          ],
          [
            "ce",
            "El Confidencial",
            `Edmundo González regresa a Venezuela tras más de dos años en el exilio en España`,
            "es",
            `https://www.elconfidencial.com/mundo/2026-12-04/edmundo-gonzalez-regresa-venezuela-1tps_4478524/`
          ],
          [
            "ce",
            "El Español",
            `Edmundo González regresa a Venezuela tras dos años exiliado para impulsar junto a Machado la convocatoria de elecciones`,
            "es",
            `https://www.elespanol.com/mundo/america/20261204/edmundo-gonzalez-regresa-venezuela-anos-exiliado-impulsar-junto-machado-convocatoria-elecciones/1003744482939_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `Edmundo González regresa a Venezuela: "¡Bienvenido, presidente electo!"`,
            "es",
            `https://www.elmundo.es/internacional/2026/12/04/6b125ceee85ecefa338b45b2.html`
          ],
          [
            "ce",
            "Europa Press",
            `Edmundo González regresa a Venezuela tras más de dos años en España`,
            "es",
            `https://www.europapress.es/internacional/noticia-edmundo-gonzalez-aterriza-venezuela-mas-dos-anos-espana-20261204034218.html`
          ],
          [
            "ce",
            "Libertad Digital",
            `Edmundo González llega a Venezuela en medio de una multitud encabezada por María Corina Machado`,
            "es",
            `https://www.libertaddigital.com/internacional/latinoamerica/2026-12-04/gonzalez-urrutia-llega-a-venezuela-en-medio-de-una-multitud-encabezada-por-maria-corina-machado-7501832/`
          ],
          [
            "ce",
            "The Objective",
            `El regreso de Edmundo González a Venezuela tras más de dos años de exilio, en imágenes`,
            "es",
            `https://theobjective.com/galerias/internacional/2026-12-04/edmundo-gonzalez-venezuela-exilio-imagenes/`
          ],
          [
            "ce",
            "VOZ",
            `El ganador de las presidenciales de 2024 en Venezuela regresa a casa: Edmundo González Urrutia aterriza en Caracas y se abraza con María Corina Machado`,
            "es",
            `https://voz.us/es/mundo/261204/1001130/regresa-a-casa-edmundo-gonzalez-urrutia-maria-corina-machado-venezuela.html`
          ],
          [
            "sa",
            "20minutos",
            `Baño de masas para recibir a Edmundo González en su regreso a Venezuela tras más de dos años de exilio: "Es una nueva etapa"`,
            "es",
            `https://www.20minutos.es/internacional/machado-gonzalez-urrutia-se-reencuentran-venezuela-tras-mas-dos-anos-exilio-excandidato-espana_7069552_0.html`
          ],
          [
            "sa",
            "À Punt",
            `Edmundo González torna a Veneçuela després de més de dos anys exiliat a Espanya`,
            "ca",
            `https://www.apuntmedia.es/noticies/mon/edmundo-gonzalez-torna-venecuela-despres-anys-exiliat-espanya_1_1913535.html`
          ],
          [
            "sa",
            "EFE",
            `Edmundo González Urrutia aterriza en Venezuela tras más de dos años en el exilio`,
            "es",
            `https://efe.com/mundo/2026-12-04/edmundo-gonzalez-regresa-venezuela-exilio/`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (20): 3Cat, Ara, La Vanguardia, VilaWeb; 20minutos, À Punt, EFE, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Confidencial, El Español, El Mundo, Europa Press, Libertad Digital, OKDiario, The Objective, VOZ. Peces del 3 al 4 de desembre de 2026.`,
    es: {
      date: "3–4 dic",
      dateLong: "3 dic 2026",
      headline: `González vuelve a Venezuela: «presidente electo» para unos, excandidato para los demás`,
      lead: `Edmundo González, candidato de la oposición en 2024, volvió a Caracas el 3 de diciembre tras más de dos años de exilio en España y once meses después de que EE. UU. capturara a Maduro; lo recibió la opositora María Corina Machado. Los medios lo cuentan igual; cambia cómo lo llaman: tres conservadores, presidente electo, y la mayoría de los demás, excandidato.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: "Lo reciben en el aeropuerto pese al acceso restringido.",
          text: `El partido de Machado denuncia que las autoridades bloquearon el acceso (VilaWeb, 3Cat), y fue un baño de masas (La Vanguardia). El antichavismo lo tiene por ganador de 2024, y la última palabra sobre las elecciones será de Washington (Ara).`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: "Un regreso que cierra un exilio forzado.",
          text: `Destacan la llegada y la respuesta del ministro de Interior, Diosdado Cabello, que lo había amenazado (EFE); la alegría y el baño de masas (20minutos); su trayectoria (Vozpópuli), y que huyó tras denunciar fraude (À Punt).`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "Machado y una multitud lo reciben en Caracas.",
          text: `El regreso llega en una transición bajo la tutela de EE. UU., que no ha invitado a González ni a Machado a las conversaciones (RTVE), casi un año después del ataque estadounidense que acabó con la detención de Maduro (elDiario.es).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: "Machado y una multitud lo reciben.",
          text: `Algunos lo llaman presidente electo (Libertad Digital, OKDiario, VOZ) y lo vinculan a la intervención de EE. UU. (VOZ, Libertad Digital). El regreso puede impulsar las elecciones de 2027 (El Español) o no alterar el equilibrio de fuerzas (El Confidencial).`
        }
      ],
      puntCec: {
        items: [
          {
            bold: "Ningún lado deja fuera nada de peso.",
            text: `De los 16 medios progresistas y conservadores que seguimos, ningún aspecto sale solo de un lado; el más desigual, la respuesta del Gobierno venezolano, lo mencionan la mitad de los progresistas y dos conservadores (3 de 6 y 2 de 10).`
          },
          {
            bold: "Nadie aclara si la orden de detención sigue vigente.",
            text: `Ningún medio dice si se ha anulado, pese a la amnistía de febrero (Ara, 3Cat), ni recoge ninguna declaración del Gobierno de Delcy Rodríguez sobre la llegada.`
          }
        ]
      },
      noQuadra: [
        `<b>El porcentaje de González en 2024 depende de quién cuenta.</b> El Consejo Nacional Electoral le dio el 43,18% de los votos, sin publicar resultados por mesa; el Carter Center, con las actas que recogió la oposición, más del 67% (VOZ). Cambia la fuente: el recuento oficial o las actas.`,
        `<b>Los medios no coinciden en si vuelve un presidente electo o un excandidato.</b> Libertad Digital, OKDiario y VOZ lo llaman presidente electo; la mayoría de los demás, excandidato, y atribuyen la victoria a quien se la reconoce, como la Eurocámara (Ara, El Español). Él dice que custodia un mandato.`
      ],
      coincideixen: [
        `<b>González entró en el país sin ser retenido.</b> Aterrizó en Maiquetía, cerca de Caracas, en un vuelo comercial desde Madrid y pasó el control migratorio sin problemas; en 2024 se había marchado con una orden de detención en su contra (EFE, RTVE, ABC).`,
        `<b>Machado lo recibió con una multitud.</b> La líder opositora, que había vuelto el 25 de octubre, lo esperaba en el aeropuerto, y más de 200 motos los acompañaron hasta Caracas (Libertad Digital, El Confidencial, À Punt, 3Cat).`,
        `<b>González promete volver a las calles con Machado cuando haga falta.</b> En un vídeo en X dijo que vuelve para ayudar a consolidar la democracia y que la captura de Maduro por EE. UU. abrió una nueva etapa (OKDiario, RTVE, El Español, À Punt).`,
        `<b>La oposición quiere elecciones en 2027.</b> Machado propone julio, y la presidenta interina, Delcy Rodríguez, promete convocarlas pero aún no ha fijado la fecha (El Español, 3Cat, OKDiario).`
      ],
      preguntes: [
        `Si la autoridad electoral nunca publicó los resultados por mesa, ¿con qué pruebas se puede presentar a alguien como ganador de unas elecciones?`,
        `González dice que es custodio de un mandato de los venezolanos. ¿Qué peso puede tener ese mandato en una transición que depende tanto de Washington?`,
        `¿Qué tendría que cambiar para que un opositor pueda volver sin depender de la buena voluntad del gobierno que lo perseguía?`
      ],
      footerOutlets: `Medios seguidos (20): 3Cat, Ara, La Vanguardia, VilaWeb; 20minutos, À Punt, EFE, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Confidencial, El Español, El Mundo, Europa Press, Libertad Digital, OKDiario, The Objective, VOZ. Piezas del 3 al 4 de diciembre de 2026.`
    }
  },

  {
    id: "S20",
    date: "3–6 des",
    dateLong: "3 des 2026",
    tags: ["Política"],
    outletsTotal: 29,
    headline: `Gestora d'Armengol: un «mur» per als catalans; sense autocrítica per a alguns conservadors`,
    lead: `El Comitè Federal del PSOE va aprovar per unanimitat el 5 de desembre la gestora, la direcció provisional presidida per Francina Armengol que el dirigirà fins que triï el successor de Pedro Sánchez, en una data per fixar. La cobertura és semblant; canvia l'èmfasi: els catalans destaquen el mur promès davant PP i Vox, i alguns conservadors, la falta d'autocrítica.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 6,
        outlets: `3Cat, Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb`,
        bold: `El PSOE es presenta unit i promet fer de mur davant PP i Vox.`,
        text: `Destaquen que Armengol posa per davant l'oposició al futur govern i aparca la successió (3Cat, El Nacional, Ara, Nació Digital, La Vanguardia), i que el president Illa defensa el llegat de Sánchez (El Nacional, Nació Digital).`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 10,
        outlets: `20minutos, À Punt, aldia.cat, Ara Balears, EFE, IB3, Las Provincias, Última Hora, Valencia Plaza, Vozpópuli`,
        bold: `Els mitjans sense adscripció clara expliquen la gestora i el pes dels territoris.`,
        text: `EFE i À Punt destaquen la unanimitat i el calendari aparcat; IB3 i Ara Balears, el salt d'Armengol; Las Provincias, que els líders territorials hi col·loquen gent seva, i Vozpópuli, que el PSOE no ajusta comptes.`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 4,
        outlets: "Cadena SER, El País, elDiario.es, RTVE",
        bold: `El PSOE tanca files entorn d'Armengol i reivindica Sánchez.`,
        text: `Destaquen la unanimitat i que la data del congrés queda per a la gestora (RTVE, El País, Cadena SER), i la promesa d'una oposició de «pie en pared» (elDiario.es). Recullen veus autocrítiques com Pilar Alegría (RTVE, elDiario.es).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 9,
        outlets: `ABC, Crónica Global, El Debate, El Español, El Mundo, Europa Press, La Razón, Libertad Digital, The Objective`,
        bold: `Els conservadors destaquen qui controla la gestora i el calendari aparcat.`,
        text: `Detallen noms i equilibris territorials (Europa Press, El Debate, The Objective). Alguns hi veuen Armengol reivindicar Sánchez «sin autocrítica» (Libertad Digital), i El Español, una gestora nascuda sota sospita.`
      }
    ],
    puntCec: {
      items: [
        {
          bold: "Cap costat no deixa fora cap tema central.",
          text: `Tant els progressistes com els conservadors que seguim expliquen la unitat, el calendari i el llegat de Sánchez en proporcions semblants (9 i 10 mitjans).`
        },
        {
          bold: `Gairebé ningú no parla dels vincles de membres de la gestora amb el cas Koldo.`,
          text: `Només El Español recorda contactes d'Armengol amb investigats d'aquest cas de presumpta corrupció i obres adjudicades pel departament de Rebeca Torró a l'empresa d'un altre investigat (1 de 19).`
        }
      ]
    },
    noQuadra: [
      `<b>Els mitjans no coincideixen en si ja està decidit que el congrés serà després de maig.</b> El Español ho dona per fet i Libertad Digital titula que els barons imposen l'ajornament; la direcció del PSOE diu que no ha canviat res i que ho decidirà la gestora (Europa Press, El Debate, RTVE, Ara).`,
      `<b>Els mitjans no coincideixen en si al Comitè hi va haver autocrítica.</b> Segons La Razón, ningú no en va fer, i El Español i ABC diuen que s'evita; RTVE i elDiario.es recullen que l'aragonesa Pilar Alegría demana analitzar la derrota, i RTVE i EFE, que l'asturià Adrián Barbón diu que el partit en fa.`,
      `<b>Els mitjans no coincideixen en si la gestora és majoritàriament afí a Sánchez.</b> Europa Press hi veu una àmplia majoria de vocals afins i només dos crítics; Las Provincias, El Español, Ara i Libertad Digital hi veuen gent de confiança de cada baró, de sensibilitats diverses.`
    ],
    coincideixen: [
      `<b>El Comitè Federal va aprovar la gestora per unanimitat.</b> És una direcció provisional de 22 membres, 12 dones i 10 homes segons el PSOE, amb un representant per federació (RTVE, Europa Press, À Punt, El Nacional).`,
      `<b>Armengol és la primera dona que dirigeix el PSOE.</b> Presidenta del Congrés i líder dels socialistes balears, encapçalarà el partit fins al congrés extraordinari, amb Rebeca Torró de coordinadora (EFE, La Razón, Ara Balears, Vozpópuli).`,
      `<b>La data del congrés que triarà el successor queda per a més endavant.</b> La gestora, amb la primera reunió prevista el 9 de desembre, l'ha de proposar i un altre Comitè Federal l'ha d'aprovar (RTVE, El Debate, La Razón, Ara).`,
      `<b>Armengol reivindica el llegat de Sánchez i promet una oposició dura a PP i Vox.</b> En l'únic discurs obert, va agrair la feina de Sánchez i va dir que el PSOE es plantarà davant de qualsevol retallada de drets (elDiario.es, El Español, Vozpópuli, Nació Digital).`
    ],
    preguntes: [
      `Una gestora pactada entre tots els territoris dona estabilitat. Quin marge li queda per prendre decisions que incomodin algun baró?`,
      `Ajornar el congrés fins després de les municipals i autonòmiques de maig protegeix els candidats locals. Què perd un partit que fa campanya sense un líder escollit?`,
      `Després d'una derrota, tancar files evita la divisió. Com es pot saber si també ajorna el debat sobre què va fallar?`
    ],
    days: [
      {
        date: "3 des",
        items: [
          [
            "pe",
            "RTVE",
            `El PSOE se encomienda a una gestora de "unidad y moderación" liderada por Armengol con el respaldo de los líderes territoriales`,
            "es",
            `https://www.rtve.es/noticias/20261203/psoe-se-encomienda-a-gestora-unidad-moderacion-liderada-por-armengol-con-respaldo-lideres-territoriales/17342799.shtml`
          ],
          [
            "ce",
            "Europa Press",
            `La gestora del PSOE celebrará su primera reunión el día 9 y tendrá un mandato amplio de entre tres y nueve meses`,
            "es",
            `https://www.europapress.es/nacional/noticia-gestora-psoe-celebrara-primera-reunion-dia-tendra-mandato-amplio-tres-nueve-meses-20261203143935.html`
          ],
          [
            "sa",
            "Las Provincias",
            "El PSOE salva su primer escollo con una gestora coral",
            "es",
            `https://www.lasprovincias.es/politica/psoe-salva-primer-escollo-gestora-coral-20261203201703-ntrc.html`
          ]
        ]
      },
      {
        date: "4 des",
        items: [
          [
            "pe",
            "Cadena SER",
            "La ibicenca Milena Herrera, en la gestora del PSOE",
            "es",
            `https://cadenaser.com/baleares/2026/12/04/la-ibicenca-milena-herrera-en-la-gestora-del-psoe-radio-ibiza/`
          ],
          [
            "pe",
            "Cadena SER",
            `La socialista lacianiega y vicesecretaria general del PSOE en CyL, Nuria Rubio, entra en la gestora Federal`,
            "es",
            `https://cadenaser.com/castillayleon/2026/12/04/la-socialista-lacianiega-y-vicesecretaria-general-del-psoe-en-cyl-nuria-rubio-entra-en-la-gestora-federal-radio-bierzo/`
          ],
          [
            "pe",
            "Cadena SER",
            "La navarra Esther Iso será vocal de la gestora del PSOE",
            "es",
            `https://cadenaser.com/navarra/2026/12/04/la-navarra-esther-iso-sera-vocal-de-la-gestora-del-psoe-radio-pamplona/`
          ],
          [
            "pe",
            "Cadena SER",
            `La gestora que dirigirá al PSOE hasta el congreso extraordinario: 22 personas lideradas por Francina Armengol`,
            "es",
            `https://cadenaser.com/nacional/2026/12/04/la-gestora-que-dirigira-al-psoe-hasta-el-congreso-extraordinario-22-personas-lideradas-por-francina-armengol-cadena-ser/`
          ],
          [
            "pe",
            "elDiario.es",
            `El líder del PSOE de Málaga entrará en la gestora federal tras la falta de consenso para que esté dentro Montero`,
            "es",
            `https://www.eldiario.es/andalucia/lider-psoe-malaga-entrara-gestora-federal-falta-consenso-montero_1_13716082.html`
          ],
          [
            "pe",
            "elDiario.es",
            `Torró eleva una propuesta de gestora del PSOE de 22 personas pactada con los territorios`,
            "es",
            `https://www.eldiario.es/politica/torro-eleva-propuesta-gestora-psoe-22-personas-pactada-territorios_1_13716375.html`
          ],
          [
            "pe",
            "RTVE",
            `El PSOE diseña una gestora con una lista con 12 mujeres y 10 hombres bajo la presidencia de Armengol`,
            "es",
            `https://www.rtve.es/noticias/20261204/psoe-gestora-partido-dimision-sanchez/17344318.shtml`
          ],
          [
            "cat",
            "Ara",
            `Aquestes són les 22 persones que decidiran el futur immediat del PSOE`,
            "ca",
            `https://www.ara.cat/politica/eleccions-generals/aquests-son-22-persones-decidiran-futur-immediat-psoe_1_5933049.html`
          ],
          [
            "cat",
            "VilaWeb",
            `Armengol, Torró, Hereu, Mascarell i Herrera formaran part de la gestora del PSOE`,
            "ca",
            `https://www.vilaweb.cat/noticies/armengol-torro-hereu-mascarell-i-herrera-formaran-part-de-la-gestora-del-psoe/`
          ],
          [
            "ce",
            "El Debate",
            `Estos son los 22 nombres de la gestora del PSOE: el ministro Hereu y Adriana Lastra, la ex mano derecha de Sánchez`,
            "es",
            `https://www.eldebate.com/espana/20261204/psoe-disena-gestora-lista-compuesta-doce-mujeres-diez-hombres_488549.html`
          ],
          [
            "ce",
            "El Español",
            `La gestora del PSOE nace bajo sospecha por los vínculos de Armengol con Koldo y Aldama y de Torró con el constructor Ruz`,
            "es",
            `https://www.elespanol.com/espana/20261204/gestora-psoe-nace-sospecha-vinculos-armengol-koldo-aldama-torro-constructor-ruz/1003744482877_0.html`
          ],
          [
            "ce",
            "El Español",
            `El PSOE crea una 'gestora de salvación': de Lastra al 'dos' de Page o Sabrina Moh, señalada por el escándalo de Melilla`,
            "es",
            `https://www.elespanol.com/espana/politica/20261204/psoe-crea-gestora-salvacion-lastra-page-sabrina-moh-senalada-escandalo-melilla/1003744483654_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `Adriana Lastra estará en la Gestora que pilotará la sucesión de Pedro Sánchez en el PSOE en representación de Asturias`,
            "es",
            `https://www.elmundo.es/espana/2026/12/04/6b128e8f21efa005248b45b4.html`
          ],
          [
            "ce",
            "Europa Press",
            `Torró coordinará la gestora del PSOE presidida por Armengol, con representantes de todas las federaciones`,
            "es",
            `https://www.europapress.es/nacional/noticia-torro-coordinara-gestora-psoe-presidida-armengol-representantes-todas-federaciones-20261204112117.html`
          ],
          [
            "ce",
            "The Objective",
            `El PSOE propone una gestora con 22 miembros y la presencia de Adriana Lastra`,
            "es",
            `https://theobjective.com/espana/politica/2026-12-04/el-psoe-propone-una-gestora-con-22-miembros-y-la-presencia-de-adriana-lastra/`
          ],
          [
            "sa",
            "Las Provincias",
            "Los barones sientan a sus fieles en la gestora del PSOE",
            "es",
            `https://www.lasprovincias.es/politica/barones-sientan-fieles-gestora-psoe-20261204112158-ntrc.html`
          ],
          [
            "sa",
            "Última Hora",
            "Milena Herrera será la voz del PSIB en la gestora del PSOE",
            "es",
            `https://www.ultimahora.es/noticias/local/2026/12/04/2763701/milena-herrera-sera-voz-del-psib-gestora-del-psoe.html`
          ],
          [
            "sa",
            "Valencia Plaza",
            `Comunitat Valenciana | El secretario de Organización del PSPV, Vicent Mascarell, representante valenciano en la gestora del PSOE`,
            "es",
            `https://valenciaplaza.com/valenciaplaza/comunitat-valenciana1/el-secretario-de-organizacion-del-pspv-vicent-mascarell-representante-valenciano-en-la-gestora-del-psoe`
          ]
        ]
      },
      {
        date: "5 des",
        items: [
          [
            "pe",
            "Cadena SER",
            `Page pide recuperar la confianza de los votantes "desde la sensatez" en el primer Comité Federal tras la dimisión de Sánchez`,
            "es",
            `https://cadenaser.com/castillalamancha/2026/12/05/page-tras-el-primer-comite-federal-del-pos-sanchismo-para-gobernar-hay-que-hacerlo-desde-la-sensatez-ser-toledo/`
          ],
          [
            "pe",
            "Cadena SER",
            `Pedro Sánchez reaparecerá por primera vez tras su dimisión como líder del PSOE este domingo en el Día de la Constitución`,
            "es",
            `https://cadenaser.com/nacional/2026/12/05/pedro-sanchez-reaparecera-por-primera-vez-tras-su-dimision-como-lider-del-psoe-este-domingo-en-el-dia-de-la-constitucion-cadena-ser/`
          ],
          [
            "pe",
            "El País",
            `El PSOE aprueba por unanimidad la gestora pilotada por Armengol: “Ahora más que nunca nos toca defender una democracia fuerte y robusta”`,
            "es",
            `https://elpais.com/espana/elecciones-generales/2026-12-05/el-psoe-aprueba-por-unanimidad-la-gestora-pilotada-por-armengol-ahora-mas-que-nunca-nos-toca-defender-una-democracia-fuerte-y-robusta.html`
          ],
          [
            "pe",
            "El País",
            "Un Comité Federal del PSOE de tregua",
            "es",
            `https://elpais.com/videos/2026-12-05/un-comite-federal-del-psoe-de-tregua.html`
          ],
          [
            "pe",
            "elDiario.es",
            `El PSOE aprueba su gestora y Armengol promete "pie en pared" con PP y Vox: "La gente nos necesita"`,
            "es",
            `https://www.eldiario.es/politica/comite-federal-psoe-aprueba-unanimidad-nueva-gestora_1_13718938.html`
          ],
          [
            "pe",
            "elDiario.es",
            `Francina Armengol, dentro del Comité Federal: "Mi intención es hablar, escuchar y luego decidir juntos el calendario"`,
            "es",
            `https://www.eldiario.es/politica/francina-armengol-reunion-comite-federal-intencion-hablar-escuchar-luego-decidir-calendario_1_13719133.html`
          ],
          [
            "pe",
            "RTVE",
            `Francina Armengol: presidenta de Baleares, del Congreso de los Diputados y ahora líder de la gestora que pilotará el PSOE`,
            "es",
            `https://www.rtve.es/noticias/20261205/armengol-perfil-lider-gestora-psoe/17343723.shtml`
          ],
          [
            "pe",
            "RTVE",
            `El PSOE exhibe unidad en el Comité Federal y aplaza el debate sobre la fecha del Congreso Extraordinario`,
            "es",
            `https://www.rtve.es/noticias/20261205/comite-federal-psoe-directo-video-resumen/17343503.shtml`
          ],
          [
            "pe",
            "RTVE",
            `El PSOE constituye este sábado una gestora de consenso a la espera de marcar en el calendario la fecha de sus primarias`,
            "es",
            `https://www.rtve.es/noticias/20261205/psoe-constituye-gestora-consenso-espera-calendario-primarias/17341722.shtml`
          ],
          [
            "pe",
            "RTVE",
            `Los barones socialistas cierran filas en torno a Armengol y reivindican el "legado" de Sánchez en un Comité "de unidad"`,
            "es",
            `https://www.rtve.es/noticias/20261205/barones-socialistas-cierran-filas-torno-a-armengol-reivindican-legado-sanchez-ante-comite-unidad/17346022.shtml`
          ],
          [
            "pe",
            "RTVE",
            `El Comité Federal del PSOE aprueba por unanimidad la gestora con Armengol al frente: "Empezamos bien y terminaremos mejor"`,
            "es",
            `https://www.rtve.es/noticias/20261205/psoe-gestora-armengol-sanchez-elecciones-generales/17345969.shtml`
          ],
          [
            "cat",
            "3Cat",
            `Armengol ja presideix la gestora del PSOE, reivindica Sánchez i avisa PP-Vox: "Ens tindran davant"`,
            "ca",
            `https://www.3cat.cat/3catinfo/el-psoe-reuneix-el-comite-federal-per-formalitzar-la-gestora-amb-22-noms-que-marcaran-el-futur-del-partit/noticia/3443769/`
          ],
          [
            "cat",
            "Ara",
            `El PSOE exhibeix unitat al voltant d’Armengol i ajorna el debat sobre el calendari de la successió`,
            "ca",
            `https://www.ara.cat/politica/armengol-nova-lider-gestora-psoe-serem-mur-contencio-davant-pp-vox_1_5934306.html`
          ],
          [
            "cat",
            "El Nacional",
            `Armengol empeny el PSOE a fer de "mur" davant PP i Vox i evita obrir ja el debat de successió`,
            "ca",
            `https://www.elnacional.cat/ca/politica/armengol-empeny-psoe-fer-mur-davant-pp-vox-evita-obrir-ja-debat-successio_1736283_102.html`
          ],
          [
            "cat",
            "El Nacional",
            `Illa tanca files amb Sánchez i carrega contra els intents d'erosionar el seu llegat: "En prenem nota"`,
            "ca",
            `https://www.elnacional.cat/ca/politica/illa-tanca-files-sanchez-carrega-contra-intents-erosionar-seu-llegat-prenem-nota_1736271_102.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `Armengol inyecta esperanza al PSOE ante el PP y Vox: “Nos tendrán enfrente”`,
            "es",
            `https://www.lavanguardia.com/politica/20261205/11701674/armengol-inyecta-esperanza-psoe-pp-vox-tendran-enfrente-partir-cara.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `Illa trata de preservar el legado de Sánchez en Catalunya en la nueva hoja de ruta del PSOE`,
            "es",
            `https://www.lavanguardia.com/politica/20261205/11701715/illa-trata-preservar-legado-sanchez-catalunya-nueva-hoja-ruta-psoe.html`
          ],
          [
            "cat",
            "Nació Digital",
            `Illa reivindica el llegat de Sánchez i reclama que el nou PSOE faci de la pluralitat d'Espanya una fortalesa`,
            "ca",
            `https://naciodigital.cat/politica/illa-reivindica-el-llegat-de-sanchez-i-reclama-que-el-nou-psoe-faci-de-la-pluralitat-desapnya-una-fortalesa.html`
          ],
          [
            "cat",
            "Nació Digital",
            `El PSOE es conjura per ser «un mur de contenció» davant PP i Vox en el postsanchisme`,
            "ca",
            `https://naciodigital.cat/politica/el-psoe-aprova-per-unanimitat-la-comissio-gestora-presidida-per-armengol.html`
          ],
          [
            "ce",
            "Crónica Global",
            "Illa reivindica el legado de Sánchez",
            "es",
            `https://cronicaglobal.elespanol.com/politica/20261205/illa-reivindica-sanchez-psoe-pluralidad-espana-fortaleza/1003742818072_0.html`
          ],
          [
            "ce",
            "El Debate",
            `Page, increpado en Ferraz, regatea la defensa del sanchismo a la entrada al Comité Federal: «Vete al PP»`,
            "es",
            `https://www.eldebate.com/espana/20261205/page-increpado-ferraz-regatea-defensa-sanchismo-entrada-comite-federal-vete-pp_488962.html`
          ],
          [
            "ce",
            "El Debate",
            `El PSOE se apropia de una frase de Lorca en el primer discurso de Armengol al frente de la gestora`,
            "es",
            `https://www.eldebate.com/cultura/20261205/psoe-vuelve-hacer-suyo-lorca-primer-discurso-armengol-frente-gestora_488975.html`
          ],
          [
            "ce",
            "El Debate",
            `El Comité Federal evidencia que la mayoría del PSOE prefiere elegir un nuevo líder tras las autonómicas`,
            "es",
            `https://www.eldebate.com/espana/20261205/comite-federal-evidencia-mayoria-psoe-prefiere-elegir-nuevo-lider-autonomicas_489048.html`
          ],
          [
            "ce",
            "El Español",
            `Armengol reivindica a Sánchez sin autocrítica y anuncia una oposición "de pie en pared", porque "la calle nos espera"`,
            "es",
            `https://www.elespanol.com/espana/politica/20261205/gestora-entierra-sanchismo-orgullo-infinito-acusa-pp-querer-destruccion-psoe-no-vamos-olvidar/1003744485191_0.html`
          ],
          [
            "ce",
            "El Español",
            `Page y Armengol cierran la crisis con el barón más crítico: él elogia a la gestora y ella le llama "luz y faro" del PSOE`,
            "es",
            `https://www.elespanol.com/espana/politica/20261205/page-armengol-cierran-crisis-baron-critico-elogia-gestora-llama-luz-faro-psoe/1003744485336_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `Armengol, nueva referencia del PSOE: gestora de derrotas, experta en pactos y sin relevo en su feudo de Baleares`,
            "es",
            `https://www.elmundo.es/baleares/2026/12/05/6b131814e4d4d8446d8b459b.html`
          ],
          [
            "ce",
            "Europa Press",
            `El Comité Federal del PSOE aprueba por unanimidad la comisión gestora presidida por Armengol`,
            "es",
            `https://www.europapress.es/nacional/noticia-comite-federal-psoe-aprueba-unanimidad-comision-gestora-presidida-armengol-20261205115100.html`
          ],
          [
            "ce",
            "Libertad Digital",
            `Armengol debuta al frente del PSOE sin autocrítica y reivindicando el municipalismo`,
            "es",
            `https://www.libertaddigital.com/espana/politica/2026-12-05/armengol-debuta-al-frente-del-psoe-sin-autocritica-y-reivindicando-el-municipalismo-7502462/`
          ],
          [
            "ce",
            "Libertad Digital",
            `La caída de Sánchez del poder deja a sus fieles sin escudo: los barones imponen aplazar el Congreso`,
            "es",
            `https://www.libertaddigital.com/espana/politica/2026-12-05/la-caida-de-sanchez-del-poder-deja-a-sus-fieles-sin-escudo-los-barones-imponen-aplazar-el-congreso-7502132/`
          ],
          [
            "ce",
            "The Objective",
            `Illa aboga por construir una alternativa a PP y Vox sobre el legado de Sánchez`,
            "es",
            `https://theobjective.com/espana/politica/2026-12-05/illa-alternativa-pp-vox-sanchez/`
          ],
          [
            "sa",
            "20minutos",
            `El PSOE exhibe unidad "ciega" en torno a Armengol y aboga por fechar el congreso que elegirá al relevo de Sánchez antes de Navidad`,
            "es",
            `https://www.20minutos.es/nacional/psoe-exhibe-unidad-ciega-torno-armengol-aboga-por-fechar-congreso-que-elegira-relevo-sanchez-antes-navidad_7070195_0.html`
          ],
          [
            "sa",
            "20minutos",
            `La gestora del PSOE echa andar con Armengol al frente: quién es quién en la comisión de 22 miembros que pilotará a los socialistas`,
            "es",
            `https://www.20minutos.es/nacional/gestora-psoe-echa-andar-con-armengol-frente-quien-es-quien-comision-22-miembros-que-pilotara-los-socialistas_7070212_0.html`
          ],
          [
            "sa",
            "À Punt",
            `El PSOE ratifica una gestora de 22 membres presidida per Francina Armengol, després de la dimissió de Pedro Sánchez`,
            "ca",
            `https://www.apuntmedia.es/noticies/politica/psoe-ratifica-una-gestora-22-membres-presidida-francina-armengol-despres-dimissio-pedro-sanchez_1_1913816.html`
          ],
          [
            "sa",
            "aldia.cat",
            `El Comitè Federal del PSOE aprova per unanimitat la comissió gestora presidida per Armengol`,
            "es",
            `https://www.aldia.cat/espanya/noticia-comite-federal-psoe-aprova-per-unanimitat-comissio-gestora-presidida-per-armengol-20261205115626.html`
          ],
          [
            "sa",
            "aldia.cat",
            `Illa reivindica el llegat de Sánchez i demana que el nou PSOE faci de la pluralitat d'Espanya una "fortalesa"`,
            "es",
            `https://www.aldia.cat/espanya/noticia-illa-reivindica-llegat-sanchez-demana-nou-psoe-faci-pluralitat-despanya-fortalesa-20261205111025.html`
          ],
          [
            "sa",
            "Ara Balears",
            `El Comitè Federal del PSOE avala per unanimitat la gestora encapçalada per Armengol`,
            "ca",
            `https://www.arabalears.cat/politica/comite-federal-psoe-avala-unanimitat-gestora-encapcalada-armengol_1_5934279.html`
          ],
          [
            "sa",
            "EFE",
            `El PSOE cierra filas en torno a Armengol y aparca el debate sobre el congreso y el líder`,
            "es",
            `https://efe.com/espana/2026-12-05/psoe-cierra-filas-torno-armengol-aparca-debate-congreso-lider/`
          ],
          [
            "sa",
            "EFE",
            `Armengol promete «partirse la cara» en el PSOE y da un «gracias enorme» a Sánchez`,
            "es",
            `https://efe.com/espana/2026-12-05/armengol-psoe-comite-federal-gestora/`
          ],
          [
            "sa",
            "EFE",
            `Armengol, la mujer templada y de consenso que guiará al PSOE hacia su próximo congreso`,
            "es",
            `https://efe.com/espana/2026-12-05/armengol-mujer-templada-consenso-guiara-psoe-hacia-proximo-congreso/`
          ],
          [
            "sa",
            "EFE",
            `Illa pide al Comité Federal del PSOE estar unidos y construir una alternativa a PP y Vox`,
            "es",
            `https://efe.com/espana/2026-12-05/illa-pide-comite-federal-psoe-estar-unidos-construir-alternativa-pp-y-vox/`
          ],
          [
            "sa",
            "IB3",
            `El Comitè Federal del PSOE elegeix Armengol com a presidenta de la gestora, per unanimitat`,
            "ca",
            `https://ib3.org/el-comite-federal-del-psoe-confirma-armengol-com-a-presidenta-de-la-gestora`
          ],
          [
            "sa",
            "Última Hora",
            `Armengol se estrena al frente del PSOE y anuncia una oposición «de pie en pared»`,
            "es",
            `https://www.ultimahora.es/noticias/local/2026/12/05/2764383/armengo-estrena-frente-del-psoe-anuncia-oposicion-pie-pared.html`
          ],
          [
            "sa",
            "Última Hora",
            `Milena Herrera reivindica a Armengol como garantía de consenso para pilotar la transición del PSOE`,
            "es",
            `https://www.ultimahora.es/noticias/local/2026/12/05/2764393/milena-herrera-reivindica-armengol-como-garantia-consenso-para-pilotar-transicion-del-psoe.html`
          ],
          [
            "sa",
            "Última Hora",
            `El PSIB se hace con Ferraz: empieza el 'armengolato'`,
            "es",
            `https://www.ultimahora.es/noticias/local/2026/12/05/2764613/psib-hace-ferraz-empieza-armengolato.html`
          ],
          [
            "sa",
            "Vozpópuli",
            `Armengol recupera el "muro" de Sánchez en su debut al frente del PSOE: "Ante lo que viene, pie en pared"`,
            "es",
            `https://www.vozpopuli.com/espana/armengol-recupera-el-muro-de-sanchez-en-su-debut-al-frente-del-psoe-ante-lo-que-viene-pie-en-pared.html`
          ],
          [
            "sa",
            "Vozpópuli",
            `Las risas fingidas de Patxi López, el 'capitán' Page y la búsqueda desesperada de las cámaras: lo que no se vio del Comité Federal de Ferraz`,
            "es",
            `https://www.vozpopuli.com/espana/politica/las-risas-de-patxi-lopez-el-capitan-page-y-la-busqueda-de-las-camaras-lo-que-no-se-vio-del-comite-federal-de-ferraz.html`
          ],
          [
            "sa",
            "Vozpópuli",
            `El PSOE despide a Sánchez sin ajustar cuentas internas y deja para después de mayo los debates que dividen al partido`,
            "es",
            `https://www.vozpopuli.com/espana/politica/el-psoe-despide-a-sanchez-sin-ajustar-cuentas-internas-y-deja-para-despues-de-mayo-los-debates-que-dividen-al-partido.html`
          ]
        ]
      },
      {
        date: "6 des",
        items: [
          [
            "ce",
            "ABC",
            `El PSOE cierra filas y evita hacer autocrítica para no romperse`,
            "es",
            `https://www.abc.es/espana/psoe-dos-semanas-fijar-fecha-relevo-sanchez-20261205155520-nt.html`
          ],
          [
            "ce",
            "El Mundo",
            `El PSOE aceptará la fecha para la sucesión de Sánchez que decida la Gestora: "No puede haber un cierre en falso"`,
            "es",
            `https://www.elmundo.es/espana/2026/12/06/6b14432ffdddff247c8b457d.html`
          ],
          [
            "ce",
            "La Razón",
            `La primera reunión de la gestora del PSOE será el próximo miércoles`,
            "es",
            `https://www.larazon.es/espana/primera-reunion-gestora-psoe-sera-proximo-miercoles_202612066b14c58e3ff32874f90d6fe8.html`
          ],
          [
            "ce",
            "La Razón",
            "El PSOE levanta un «muro» al Gobierno de PP y Vox",
            "es",
            `https://www.larazon.es/espana/psoe-levanta-muro-gobierno-vox_202612066b14b3a1cbdd9a279d931e5e.html`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (29): 3Cat, Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb; 20minutos, À Punt, aldia.cat, Ara Balears, EFE, IB3, Las Provincias, Última Hora, Valencia Plaza, Vozpópuli; Cadena SER, El País, elDiario.es, RTVE; ABC, Crónica Global, El Debate, El Español, El Mundo, Europa Press, La Razón, Libertad Digital, The Objective. Peces del 3 al 6 de desembre de 2026.`,
    es: {
      date: "3–6 dic",
      dateLong: "3 dic 2026",
      headline: `Gestora de Armengol: un «muro» para los catalanes; sin autocrítica para algunos conservadores`,
      lead: `El Comité Federal del PSOE aprobó por unanimidad el 5 de diciembre la gestora, la dirección provisional presidida por Francina Armengol que lo dirigirá hasta que elija al sucesor de Pedro Sánchez, en una fecha por fijar. La cobertura es parecida; cambia el énfasis: los catalanes destacan el muro prometido frente a PP y Vox, y algunos conservadores, la falta de autocrítica.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: `El PSOE se presenta unido y promete hacer de muro frente a PP y Vox.`,
          text: `Destacan que Armengol antepone la oposición al futuro gobierno y aparca la sucesión (3Cat, El Nacional, Ara, Nació Digital, La Vanguardia), y que el president Illa defiende el legado de Sánchez (El Nacional, Nació Digital).`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: `Los medios sin afiliación definida explican la gestora y el peso de los territorios.`,
          text: `EFE y À Punt destacan la unanimidad y el calendario aparcado; IB3 y Ara Balears, el salto de Armengol; Las Provincias, que los líderes territoriales colocan a los suyos, y Vozpópuli, que el PSOE no ajusta cuentas.`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: `El PSOE cierra filas en torno a Armengol y reivindica a Sánchez.`,
          text: `Destacan la unanimidad y que la fecha del congreso queda para la gestora (RTVE, El País, Cadena SER), y la promesa de una oposición de «pie en pared» (elDiario.es). Recogen voces autocríticas como Pilar Alegría (RTVE, elDiario.es).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: `Los conservadores destacan quién controla la gestora y el calendario aparcado.`,
          text: `Detallan nombres y equilibrios territoriales (Europa Press, El Debate, The Objective). Algunos ven a Armengol reivindicar a Sánchez «sin autocrítica» (Libertad Digital), y El Español, una gestora nacida bajo sospecha.`
        }
      ],
      puntCec: {
        items: [
          {
            bold: "Ningún lado deja fuera un tema central.",
            text: `Tanto los progresistas como los conservadores que seguimos explican la unidad, el calendario y el legado de Sánchez en proporciones parecidas (9 y 10 medios).`
          },
          {
            bold: `Casi nadie habla de los vínculos de miembros de la gestora con el caso Koldo.`,
            text: `Solo El Español recuerda contactos de Armengol con investigados de este caso de presunta corrupción y obras adjudicadas por el departamento de Rebeca Torró a la empresa de otro investigado (1 de 19).`
          }
        ]
      },
      noQuadra: [
        `<b>Los medios no coinciden en si ya está decidido que el congreso será después de mayo.</b> El Español lo da por hecho y Libertad Digital titula que los barones imponen el aplazamiento; la dirección del PSOE dice que no ha cambiado nada y que lo decidirá la gestora (Europa Press, El Debate, RTVE, Ara).`,
        `<b>Los medios no coinciden en si en el Comité hubo autocrítica.</b> Según La Razón, nadie la hizo, y El Español y ABC dicen que se evita; RTVE y elDiario.es recogen que la aragonesa Pilar Alegría pide analizar la derrota, y RTVE y EFE, que el asturiano Adrián Barbón dice que el partido la hace.`,
        `<b>Los medios no coinciden en si la gestora es mayoritariamente afín a Sánchez.</b> Europa Press ve una amplia mayoría de vocales afines y solo dos críticos; Las Provincias, El Español, Ara y Libertad Digital ven a gente de confianza de cada barón, de sensibilidades diversas.`
      ],
      coincideixen: [
        `<b>El Comité Federal aprobó la gestora por unanimidad.</b> Es una dirección provisional de 22 miembros, 12 mujeres y 10 hombres según el PSOE, con un representante por federación (RTVE, Europa Press, À Punt, El Nacional).`,
        `<b>Armengol es la primera mujer que dirige el PSOE.</b> Presidenta del Congreso y líder de los socialistas baleares, encabezará el partido hasta el congreso extraordinario, con Rebeca Torró como coordinadora (EFE, La Razón, Ara Balears, Vozpópuli).`,
        `<b>La fecha del congreso que elegirá al sucesor queda para más adelante.</b> La gestora, con la primera reunión prevista el 9 de diciembre, debe proponerla y otro Comité Federal debe aprobarla (RTVE, El Debate, La Razón, Ara).`,
        `<b>Armengol reivindica el legado de Sánchez y promete una oposición dura a PP y Vox.</b> En el único discurso abierto, agradeció el trabajo de Sánchez y dijo que el PSOE se plantará ante cualquier recorte de derechos (elDiario.es, El Español, Vozpópuli, Nació Digital).`
      ],
      preguntes: [
        `Una gestora pactada entre todos los territorios da estabilidad. ¿Qué margen le queda para tomar decisiones que incomoden a algún barón?`,
        `Aplazar el congreso hasta después de las municipales y autonómicas de mayo protege a los candidatos locales. ¿Qué pierde un partido que hace campaña sin un líder elegido?`,
        `Después de una derrota, cerrar filas evita la división. ¿Cómo se puede saber si también aplaza el debate sobre qué falló?`
      ],
      footerOutlets: `Medios seguidos (29): 3Cat, Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb; 20minutos, À Punt, aldia.cat, Ara Balears, EFE, IB3, Las Provincias, Última Hora, Valencia Plaza, Vozpópuli; Cadena SER, El País, elDiario.es, RTVE; ABC, Crónica Global, El Debate, El Español, El Mundo, Europa Press, La Razón, Libertad Digital, The Objective. Piezas del 3 al 6 de diciembre de 2026.`
    }
  },

  {
    id: "S24",
    date: "7–9 des",
    dateLong: "7 des 2026",
    tags: ["Política"],
    outletsTotal: 18,
    headline: `AfD governa un land per primer cop: el dubte és qui li va donar els cinc vots`,
    lead: `Ulrich Siegmund, d'AfD, és des del 8 de desembre cap del govern de Saxònia-Anhalt, el primer d'extrema dreta d'un land des del 1945. Va tenir 44 vots en votació secreta, cinc més que els escons d'AfD, i va trencar el cordó sanitari que l'aïllava del poder. Els mitjans no coincideixen en qui va posar els cinc vots: la CDU del canceller Merz o el BSW, escissió d'esquerres.`,
    groups: [
      {
        key: "cat",
        name: "Premsa catalana",
        n: 6,
        outlets: `3Cat, Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb`,
        bold: `Una fita històrica: l'extrema dreta torna al poder vuit dècades després.`,
        text: `Hi sumen la caiguda del cordó sanitari, que «implosiona» segons Ara. Dels cinc vots, diuen que el vot secret no deixa saber de qui són (3Cat, Ara, El Nacional, Nació Digital), i alguns apunten al BSW (Ara, El Nacional).`
      },
      {
        key: "sa",
        name: "Sense adscripció clara",
        n: 4,
        outlets: "20minutos, À Punt, Diari Més, Vozpópuli",
        bold: `Els mitjans sense adscripció clara es queden amb el resultat i amb el perfil de Siegmund.`,
        text: `Vozpópuli diu que la identitat dels cinc diputats és una incògnita; À Punt explica la campanya de Siegmund a les xarxes; Diari Més i 20minutos donen el resultat de la votació.`
      },
      {
        key: "pe",
        name: "Progressistes estatals",
        n: 3,
        outlets: "El País, elDiario.es, RTVE",
        bold: "Una prova per al «Nunca Más» alemany.",
        text: `Recorden que els nazis van arribar al govern d'Anhalt el 1932 (RTVE) i parlen d'un abans i un després (elDiario.es). Sobre els cinc vots, un hi veu una ruptura de disciplina a la CDU (elDiario.es) i l'altre, que no es poden atribuir a cap partit (RTVE).`
      },
      {
        key: "ce",
        name: "Conservadors estatals",
        n: 5,
        outlets: "ABC, El Debate, El Español, El Mundo, Europa Press",
        bold: `El focus, en els cinc vots que van fer caure el cordó sanitari.`,
        text: `AfD arriba al poder «por cinco tránsfugas», titula ABC; es parla de deserció i de sospites sobre la CDU (El Español), i Merz nega que fossin del seu partit (El Debate). La resta destaca la fita històrica (Europa Press, El Mundo).`
      }
    ],
    puntCec: {
      items: [
        {
          bold: "Cap bàndol en deixa fora res de clau.",
          text: `Progressistes i conservadors cobreixen els mateixos aspectes (8 i 6 mitjans), tot i que hi posen l'accent en llocs diferents.`
        },
        {
          bold: "Gairebé ningú mira qui forma el govern de Siegmund.",
          text: `Només elDiario.es diu que el cap de la cancelleria va militar en una organització neonazi prohibida (1 de 18).`
        },
        {
          bold: "Pocs expliquen que AfD governarà sense majoria.",
          text: `Que necessitarà suports per a lleis i pressupostos només surt a RTVE i El Nacional (2 de 18).`
        }
      ]
    },
    noQuadra: [
      `<b>Els mitjans no coincideixen en si els cinc vots eren de la CDU.</b> elDiario.es ho dona per fet i El Español hi apunta les sospites; ABC parla de trànsfugues, sense partit. Merz ho nega i assenyala el BSW, que diu que es va abstenir (3Cat, El Nacional). Per a molts, el vot secret no ho deixa saber.`,
      `<b>Els mitjans no coincideixen en l'etiqueta d'AfD.</b> La majoria en diu extrema dreta o ultradreta; ABC, dreta radical, i El Debate presenta Siegmund com a conservador. Els serveis d'intel·ligència del land classifiquen la branca regional del partit d'extremista de dretes (3Cat, Ara, RTVE).`
    ],
    coincideixen: [
      `<b>Siegmund va necessitar dues votacions.</b> En la primera es va quedar a un vot dels 42 necessaris; en la segona en va tenir 44 (RTVE, El Nacional, elDiario.es, Nació Digital).`,
      `<b>Almenys cinc diputats d'altres partits van votar Siegmund.</b> AfD té 39 dels 83 escons del Parlament de Saxònia-Anhalt (3Cat, Ara, RTVE, Europa Press, Vozpópuli).`,
      `<b>Merz vol expulsar de la CDU qui col·labori amb el govern d'AfD.</b> Comença per Mike Mohring, antic líder del partit a Turíngia, que entra al govern de Siegmund (3Cat, Ara, RTVE, El Debate, El Español).`,
      `<b>Els partits contraris a AfD no van presentar un candidat comú.</b> La CDU va presentar Tamara Zieschang, amb el suport anunciat de l'SPD i els Verds, i Die Linke, la seva pròpia candidata (RTVE, El Nacional, 3Cat).`
    ],
    preguntes: [
      `Un cordó sanitari és un pacte entre partits, no una llei. Com es pot mantenir quan el partit aïllat guanya unes eleccions amb el 43,8% dels vots?`,
      `Fins a quin punt la por de repetir eleccions pot empènyer diputats a facilitar un govern que el seu partit rebutja?`,
      `Com canvia la lectura de la notícia si el titular parla d'extrema dreta, de dreta radical o de conservadors?`
    ],
    days: [
      {
        date: "7 des",
        items: [
          [
            "pe",
            "El País",
            `La extrema derecha de Alemania aspira a formar su primer Gobierno frente a un cordón sanitario roto`,
            "es",
            `https://elpais.com/internacional/2026-12-07/la-extrema-derecha-de-alemania-aspira-a-formar-su-primer-gobierno-frente-a-un-cordon-sanitario-roto.html`
          ]
        ]
      },
      {
        date: "8 des",
        items: [
          [
            "pe",
            "elDiario.es",
            `Qué significa que la ultraderecha alemana logre su primer gobierno regional desde la derrota del nazismo y el fin de la Segunda Guerra Mundial`,
            "es",
            `https://www.eldiario.es/internacional/significa-ultraderecha-alemana-logre-primer-gobierno-regional-derrota-nazismo-segunda-guerra-mundial_129_13722997.html`
          ],
          [
            "pe",
            "RTVE",
            `La ultraderecha alemana logra en Sajonia-Anhalt su primer Gobierno regional desde la Segunda Guerra Mundial`,
            "es",
            `https://www.rtve.es/noticias/20261208/ultraderecha-alemana-poder-sajonia-anhalt-eleccion-siegmund/17348237.shtml`
          ],
          [
            "pe",
            "RTVE",
            `Alemania ante su propio espejo: AfD llega al poder y pone a prueba los límites de su "Nunca Más"`,
            "es",
            `https://www.rtve.es/noticias/20261208/alemania-afd-poder-prueba-limites-historia/17348770.shtml`
          ],
          [
            "cat",
            "3Cat",
            `L'extrema dreta alemanya governarà un land, Saxònia-Anhalt, per primer cop des de la II Guerra Mundial`,
            "ca",
            `https://www.3cat.cat/3catinfo/lextrema-dreta-presidira-saxonia-anhalt-el-primer-land-alemany-que-governara-des-de-la-ii-guerra-mundial/noticia/3444156/`
          ],
          [
            "cat",
            "3Cat",
            `Protestes en diverses ciutats d'Alemanya contra el trencament del cordó sanitari a l'extrema dreta`,
            "ca",
            `https://www.3cat.cat/3catinfo/protestes-en-diverses-ciutats-dalemanya-contra-el-trencament-del-cordo-sanitari-a-lextrema-dreta/noticia/3444196/`
          ],
          [
            "cat",
            "Ara",
            `El cordó sanitari implosiona a Alemanya: l’extrema dreta arriba al govern de Saxònia-Anhalt`,
            "ca",
            `https://www.ara.cat/internacional/candidat-l-extrema-dreta-alemanya-perd-primera-votacio-presidir-govern-saxonia-anhalt_1_5936568.html`
          ],
          [
            "cat",
            "El Nacional",
            `L'extrema dreta arriba al poder en un estat alemany per primer cop des de la caiguda del nazisme el 1945`,
            "ca",
            `https://www.elnacional.cat/ca/internacional/extrema-dreta-alemanya-es-queda-vot-poder-cordo-sanitari-torna-saltar-aires_1737216_102.html`
          ],
          [
            "cat",
            "El Nacional",
            `Qui és Ulrich Siegmund, l'ultra que ha fet caure el cordó sanitari a Alemanya`,
            "ca",
            `https://www.elnacional.cat/ca/internacional/qui-es-ulrich-siegmund-ultra-ha-fet-caure-cordo-sanitari-alemanya_1737342_102.html`
          ],
          [
            "cat",
            "El Nacional",
            `Et preocupa que l'extrema dreta governi un estat a Alemanya?`,
            "ca",
            `https://www.elnacional.cat/ca/enquestes/preocupa-extrema-dreta-governi-estat-alemanya_1737384_102.html`
          ],
          [
            "cat",
            "El Nacional",
            `Merz rebutja que els trànsfugues siguin de la CDU, però estudia expulsar col·laboradors del partit amb l'AfD`,
            "ca",
            `https://www.elnacional.cat/ca/internacional/merz-rebutja-possibilitat-vots-cdu-favor-afd-demana-alemanys-confiar-en-democracia_1737390_102.html`
          ],
          [
            "cat",
            "La Vanguardia",
            `La ultraderecha toca poder en Alemania por primera vez desde 1945`,
            "es",
            `https://www.lavanguardia.com/internacional/20261208/11703167/investidura-sajonia-anhalt-ultra-siegmund-rechazado-primera-votacion-voto.html`
          ],
          [
            "cat",
            "Nació Digital",
            `L'extrema dreta governarà per primer cop en un land alemany des de la Segona Guerra Mundial`,
            "ca",
            `https://naciodigital.cat/internacional/lextrema-dreta-governara-per-primer-cop-en-un-land-alemany-des-de-la-segona-guerra-mundial.html`
          ],
          [
            "cat",
            "VilaWeb",
            `Missatges d’una supervivent de l’Holocaust, protestes i alarmes d’incendi interrompen la investidura del nou president de Saxònia-Anhalt`,
            "ca",
            `https://www.vilaweb.cat/noticies/videos-alarmes-dincendi-i-missatges-de-victimes-de-lholocaust-interrrompen-la-presa-de-posessio-del-nou-president-de-saxonia-anhalt/`
          ],
          [
            "cat",
            "VilaWeb",
            `El canceller alemany assenyala la preocupació social després de l’elecció d’un govern d’extrema dreta a Saxònia-Anhalt`,
            "ca",
            `https://www.vilaweb.cat/noticies/el-canceller-alemany-assenyala-la-preocupacio-social-despres-de-leleccio-dun-govern-dextrema-dreta-a-saxonia-anhalt/`
          ],
          [
            "ce",
            "El Debate",
            `Cae el cordón sanitario alemán con la AfD a las puertas de su primer Gobierno regional`,
            "es",
            `https://www.eldebate.com/internacional/20261208/cae-cordon-sanitario-aleman-afd-puertas-primer-gobierno-regional_489115.html`
          ],
          [
            "ce",
            "El Español",
            `La hora de la verdad en Sajonia-Anhalt: la ultraderecha de AfD confía en gobernar con los votos de tres tránsfugas de la CDU`,
            "es",
            `https://www.elespanol.com/mundo/europa/20261208/hora-verdad-sajonia-anhalt-ultraderecha-afd-confia-gobernar-votos-transfugas-cdu/1003744486294_0.html`
          ],
          [
            "ce",
            "El Mundo",
            `El fin del 'cortafuegos' en una Alemania donde pesa tanto el pasado`,
            "es",
            `https://www.elmundo.es/internacional/2026/12/08/6b183e9f21efa0e3038b4570.html`
          ],
          [
            "ce",
            "Europa Press",
            `Siegmund se convierte en el primer ultraderechista al frente de un estado federado en Alemania desde 1945`,
            "es",
            `https://www.europapress.es/internacional/noticia-siegmund-convierte-primer-ultraderechista-frente-estado-federado-alemania-1945-20261208133516.html`
          ],
          [
            "sa",
            "20minutos",
            `La AfD gana la votación en Sajonia-Anhalt y logra el primer gobierno regional de ultraderecha desde la II Guerra Mundial`,
            "es",
            `https://www.20minutos.es/nacional/candidato-ultraderechista-afd-votacion-parlamento-gobierno-sajonia-anhalt_7070732_0.html`
          ],
          [
            "sa",
            "À Punt",
            `La ultradreta alemanya aconseguix presidir un govern regional per primera vegada des de la Segona Guerra Mundial`,
            "ca",
            `https://www.apuntmedia.es/noticies/mon/ultradreta-alemanya-aconseguix-presidir-un-govern-regional-primera-vegada-des-segona-guerra-mundial_1_1914287.html`
          ],
          [
            "sa",
            "Diari Més",
            `Ulrich Siegmund, del partido de ultraderecha AfD, nuevo presidente del land alemán de Sajonia-Anhalt`,
            "es",
            `https://www.diarimes.com/es/actualidad/261208/ulrich-siegmund-partido-ultraderecha-afd-nuevo-presidente-land-aleman-sajonia-anhalt_246141.html`
          ],
          [
            "sa",
            "Vozpópuli",
            `​El partido ultraderechista AfD llega por primera vez al poder en Alemania al ganar la presidencia de Sajonia-Anhalt`,
            "es",
            `https://www.vozpopuli.com/internacional/el-partido-ultraderechista-afd-llega-por-primera-vez-al-poder-en-alemania-al-ganar-la-presidencia-de-sajonia-anhalt.html`
          ]
        ]
      },
      {
        date: "9 des",
        items: [
          [
            "cat",
            "La Vanguardia",
            "Cómo frenar a la AfD o a Vox",
            "es",
            `https://www.lavanguardia.com/opinion/20261209/11703407/como-frenar-afd-vox.html`
          ],
          [
            "ce",
            "ABC",
            `Terremoto político en Alemania al llegar la derecha radical de AfD al poder por cinco tránsfugas`,
            "es",
            `https://www.abc.es/internacional/terremoto-politico-alemania-llegar-derecha-radical-afd-20261209005856-nt.html`
          ],
          [
            "ce",
            "El Debate",
            `Merz expulsará a miembros de la CDU con cargos en el nuevo Gobierno de Sajonia y niega sus votos en la investidura`,
            "es",
            `https://www.eldebate.com/internacional/20261209/merz-expulsara-miembros-cdu-cargos-nuevo-gobierno-sajonia-niega-votos-investidura_489652.html`
          ],
          [
            "ce",
            "El Español",
            `La llegada al poder en Sajonia-Anhalt de la extrema derecha desata protestas en Alemania y temor al contagio en la UE`,
            "es",
            `https://www.elespanol.com/mundo/europa/20261209/llegada-poder-sajonia-anhalt-extrema-derecha-desata-protestas-alemania-temor-contagio-ue/1003744486962_0.html`
          ]
        ]
      }
    ],
    footerOutlets: `Mitjans seguits (18): 3Cat, Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb; 20minutos, À Punt, Diari Més, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, Europa Press. Peces del 7 al 9 de desembre de 2026.`,
    es: {
      date: "7–9 dic",
      dateLong: "7 dic 2026",
      headline: `AfD gobierna un land por primera vez: la duda es quién le dio los cinco votos`,
      lead: `Ulrich Siegmund, de AfD, es desde el 8 de diciembre jefe del gobierno de Sajonia-Anhalt, el primero de extrema derecha de un land desde 1945. Logró 44 votos en voto secreto, cinco más que los escaños de AfD, y rompió el cordón sanitario que la aislaba del poder. Los medios discrepan en quién puso los cinco votos: la CDU del canciller Merz o el BSW, escisión izquierdista.`,
      groups: [
        {
          key: "cat",
          name: "Prensa catalana",
          bold: `Un hito histórico: la extrema derecha vuelve al poder ocho décadas después.`,
          text: `Suman la caída del cordón sanitario, que «implosiona» según Ara. De los cinco votos, dicen que el voto secreto no deja saber de quién son (3Cat, Ara, El Nacional, Nació Digital), y algunos apuntan al BSW (Ara, El Nacional).`
        },
        {
          key: "sa",
          name: "Sin adscripción clara",
          bold: `Los medios sin afiliación definida se quedan con el resultado y con el perfil de Siegmund.`,
          text: `Vozpópuli dice que la identidad de los cinco diputados es una incógnita; À Punt explica la campaña de Siegmund en las redes; Diari Més y 20minutos dan el resultado de la votación.`
        },
        {
          key: "pe",
          name: "Progresistas estatales",
          bold: "Una prueba para el «Nunca Más» alemán.",
          text: `Recuerdan que los nazis llegaron al gobierno de Anhalt en 1932 (RTVE) y hablan de un antes y un después (elDiario.es). Sobre los cinco votos, uno ve una ruptura de disciplina en la CDU (elDiario.es) y el otro, que no se pueden atribuir a ningún partido (RTVE).`
        },
        {
          key: "ce",
          name: "Conservadores estatales",
          bold: `El foco, en los cinco votos que hicieron caer el cordón sanitario.`,
          text: `AfD llega al poder «por cinco tránsfugas», titula ABC; se habla de deserción y de sospechas sobre la CDU (El Español), y Merz niega que fueran de su partido (El Debate). El resto destaca el hito histórico (Europa Press, El Mundo).`
        }
      ],
      puntCec: {
        items: [
          {
            bold: "Ningún bando deja fuera nada clave.",
            text: `Progresistas y conservadores cubren los mismos aspectos (8 y 6 medios), aunque ponen el acento en lugares distintos.`
          },
          {
            bold: "Casi nadie mira quién forma el gobierno de Siegmund.",
            text: `Solo elDiario.es dice que el jefe de la cancillería militó en una organización neonazi prohibida (1 de 18).`
          },
          {
            bold: "Pocos explican que AfD gobernará sin mayoría.",
            text: `Que necesitará apoyos para leyes y presupuestos solo aparece en RTVE y El Nacional (2 de 18).`
          }
        ]
      },
      noQuadra: [
        `<b>Los medios no coinciden en si los cinco votos eran de la CDU.</b> elDiario.es lo da por hecho y El Español apunta ahí las sospechas; ABC habla de tránsfugas, sin partido. Merz lo niega y señala al BSW, que dice que se abstuvo (3Cat, El Nacional). Para muchos, el voto secreto no permite saberlo.`,
        `<b>Los medios no coinciden en la etiqueta de AfD.</b> La mayoría habla de extrema derecha o ultraderecha; ABC, de derecha radical, y El Debate presenta a Siegmund como conservador. Los servicios de inteligencia del land clasifican la rama regional del partido de extremista de derechas (3Cat, Ara, RTVE).`
      ],
      coincideixen: [
        `<b>Siegmund necesitó dos votaciones.</b> En la primera se quedó a un voto de los 42 necesarios; en la segunda obtuvo 44 (RTVE, El Nacional, elDiario.es, Nació Digital).`,
        `<b>Al menos cinco diputados de otros partidos votaron a Siegmund.</b> AfD tiene 39 de los 83 escaños del Parlamento de Sajonia-Anhalt (3Cat, Ara, RTVE, Europa Press, Vozpópuli).`,
        `<b>Merz quiere expulsar de la CDU a quien colabore con el gobierno de AfD.</b> Empieza por Mike Mohring, antiguo líder del partido en Turingia, que entra en el gobierno de Siegmund (3Cat, Ara, RTVE, El Debate, El Español).`,
        `<b>Los partidos contrarios a AfD no presentaron un candidato común.</b> La CDU presentó a Tamara Zieschang, con el apoyo anunciado del SPD y los Verdes, y Die Linke, a su propia candidata (RTVE, El Nacional, 3Cat).`
      ],
      preguntes: [
        `Un cordón sanitario es un pacto entre partidos, no una ley. ¿Cómo se puede mantener cuando el partido aislado gana unas elecciones con el 43,8% de los votos?`,
        `¿Hasta qué punto el miedo a repetir elecciones puede empujar a diputados a facilitar un gobierno que su partido rechaza?`,
        `¿Cómo cambia la lectura de la noticia si el titular habla de extrema derecha, de derecha radical o de conservadores?`
      ],
      footerOutlets: `Medios seguidos (18): 3Cat, Ara, El Nacional, La Vanguardia, Nació Digital, VilaWeb; 20minutos, À Punt, Diari Més, Vozpópuli; El País, elDiario.es, RTVE; ABC, El Debate, El Español, El Mundo, Europa Press. Piezas del 7 al 9 de diciembre de 2026.`
    }
  }
];
