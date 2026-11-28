// Hardcoded content from the Newsroom sheet, Article tab (rev 134), 28 Nov 2026.
// Three stories, Catalan only. Status of all three: draft.
window.STORIES = [
  {
    id: "S00",
    status: "Esborrany",
    tags: ["Treball i vagues", "Habitatge", "Eleccions 29N"],
    outlets: 10,
    period: "11–13 nov 2026",
    headline: `Vaga general per l'habitatge: seguiment discutit i aldarulls a Barcelona`,
    lead: `CCOO i UGT van convocar l'11 de novembre la primera vaga general en 14 anys, per l'habitatge i els salaris: carreteres tallades, vols cancel·lats, grans marxes i aldarulls amb detinguts a Barcelona. El veredicte divideix: els tres mitjans conservadors estatals hi veuen fracàs o violència; la resta, entre l'èxit sindical i un seguiment desigual.`,
    framingBar: {
      title: "Veredicte sobre la vaga, per mitjà",
      segments: [
        { label: "Èxit", n: 3, outlets: "Catalan News, elDiario.es, Nació Digital", cls: "seg-a" },
        { label: "Seguiment discutit", n: 3, outlets: "Ara, VilaWeb, Demócrata", cls: "seg-b" },
        { label: "Fracàs o violència", n: 3, outlets: "The Objective, Libertad Digital, VOZ", cls: "seg-c" }
      ],
      note: "Segons la majoria dels retalls de cada mitjà. El Nacional no en té cap sobre el resultat."
    },
    quediu: [
      { group: "Catalans", html: `<b>Dividits entre l'èxit sindical i un seguiment desigual.</b> Catalan News destaca la indústria i el transport aturats i Nació Digital hi veu un canvi de cicle per l'habitatge; Ara contraposa el 84% sindical al 6,7-8% de les patronals i VilaWeb, un dia no normal que «queda lluny de ser massiva».` },
      { group: "Demócrata", html: `<b>Cap xifra estatal fiable.</b> Hi veu aturades desiguals, cap xifra de participació verificada a mitja tarda i avisa que la caiguda del consum elèctric no demostra una aturada general.` },
      { group: "Progressistes estatals", html: `<b>Una mobilització massiva per l'habitatge.</b> Només en seguim un, elDiario.es: titula «moviliza a millones», dona l'habitatge i els salaris com a motiu i posa les xifres sindicals i patronals de costat. Dedica espai als atacs del PP i Vox als sindicats i a les càrregues de Madrid.` },
      { group: "Conservadors estatals", html: `<b>Fracàs, ordre públic i lectura electoral.</b> Libertad Digital parla de «Fracaso histórico» i de vaga política abans del 29N; VOZ, d'una vaga de l'esquerra fallida, amb la xifra de la CEOE; The Objective, detinguts i molèsties, i després un sindicat que acusa piquets d'agredir vigilants.` }
    ],
    puntCec: `<b>L'habitatge, un dels motius declarats, gairebé només surt d'un costat.</b> Dels 10 mitjans que seguim, el posen en primer pla elDiario.es, Catalan News i Nació Digital; cap dels tres conservadors estatals, centrats en el fracàs i la violència. L'eix estatal-català també separa: la lectura política, a 18 dies del 29N, surt als quatre estatals i en un dels cinc catalans; les càrregues policials, sobretot a Madrid, en tres estatals i com a molt en un català.`,
    noQuadra: [
      `<b>Seguiment a Catalunya.</b> CCOO i UGT: 84% als torns de nit i de matí, descomptats els serveis mínims. Patronals, sobre les empreses que van donar dades: Pimec 8%, Foment 7%, Cecot 6,7% (Ara). Govern: 12,6% del seu personal i 21,9% dels docents (VilaWeb). Les bases no són les mateixes.`,
      `<b>Seguiment a Espanya.</b> Els sindicats donen entre el 41% (Extremadura i Castella-la Manxa) i el 75% (Andalusia i Aragó); la CEOE i Cepyme, menys del 5% de mitjana (elDiario.es). A mitja tarda no hi havia cap xifra estatal verificada (Demócrata).`,
      `<b>Manifestació de Barcelona.</b> 55.000 persones segons la Guàrdia Urbana; 400.000 segons el Sindicat de Llogateres (Catalan News, elDiario.es, Nació Digital).`,
      `<b>Detinguts a Barcelona.</b> 18 en un balanç dels Mossos i 50 segons l'alcalde, Jaume Collboni (The Objective); 52, sis d'ells menors, al balanç judicial del 13 de novembre (El Nacional, amb dades del TSJC).`,
      `<b>Consum elèctric.</b> Per sota de la previsió o d'un dia normal: al voltant d'un 9% a primera hora i un 4,87% a les 18 h (Red Eléctrica, via elDiario.es), un 7,46% fins a les 11 h (Red Eléctrica, via Demócrata) i un 2,5% (Libertad Digital, sense font). Canvien l'hora i la referència.`,
      `<b>Manifestació de Madrid.</b> La Delegació del Govern en compta 120.000. El Sindicato de Inquilinas en dona 400.000 segons elDiario.es i 600.000 segons The Objective.`,
      `<b>Detinguts a tot Espanya.</b> Interior: més de 40 (Libertad Digital) i més de 50 sense comptar Mossos ni Ertzaintza (The Objective). Més de 70 al vespre, amb les dues policies (elDiario.es). Més de 100, provisional (Libertad Digital, l'endemà).`
    ],
    coincideixen: [
      `<b>Primera vaga general en 14 anys.</b> Convocada per CCOO i UGT per l'habitatge i els salaris, a 18 dies de les eleccions del 29N (Catalan News, elDiario.es, The Objective, VOZ).`,
      `<b>Transport i carreteres.</b> Unes 50 carreteres tallades i metro i Rodalies sense servei de 9:30 a 16:30, segons els serveis mínims (Catalan News); entre 263 i 332 vols cancel·lats segons l'hora del recompte d'Aena (Libertad Digital, elDiario.es, The Objective).`,
      `<b>Marxes i aldarulls.</b> Grans manifestacions al vespre i, a Barcelona, aldarulls després de la marxa, amb saquejos i detinguts (Catalan News, elDiario.es, El Nacional, The Objective).`,
      `<b>Cap xifra neutral.</b> Totes les xifres de seguiment les donen sindicats, patronals, empreses o governs; elDiario.es i Ara les posen de costat sense validar-ne cap.`
    ],
    destaca: ["Seguiment", "Habitatge com a causa", "Assistència a les manifestacions", "Aldarulls", "Càrregues policials", "Transport", "Serveis mínims", "Lectura política (29N)"],
    preguntes: [
      `Els sindicats compten treballadors de torn i les patronals, les empreses que van donar dades. Parlen de la mateixa vaga?`,
      `Per què el mateix sindicat apareix amb 400.000 o 600.000 persones a Madrid segons el mitjà que el cita?`,
      `Què et convenceria que una vaga ha funcionat: el seguiment, el consum elèctric o la gent al carrer?`
    ]
  },

  {
    id: "S01",
    status: "Esborrany",
    tags: ["Eleccions 29N"],
    outlets: 11,
    period: "12–26 nov 2026",
    headline: `Enquestes del 29N: el CIS va a la contra i la premsa conservadora en dubta`,
    lead: `Gairebé totes les enquestes publicades fins al 23 de novembre, l'últim dia permès, donen el PP primer i una majoria de PP i Vox; el CIS, en canvi, posa el PSOE gairebé deu punts per davant. La diferència és què se'n fa: tres dels cinc mitjans conservadors estatals en qüestionen la fiabilitat; la resta, sobretot, el presenta com l'excepció.`,
    quediu: [
      { group: "Catalans", html: `<b>El CIS com a excepció, amb dubtes de mètode.</b> Ara el posa al costat de 40dB i del seu model (PP i Vox per sobre de 176 en el 94% de simulacions) i recorda que el 2023 ja va anar sol i que el vot recordat sembla inflat. El Nacional només explica la veda d'enquestes.` },
      { group: "Sense adscripció clara", html: `<b>Només el CIS veu guanyar el PSOE.</b> Demócrata contraposa el CIS, l'únic amb un avantatge còmode del PSOE (9,7 punts), a Celeste-Tel, Invymark i la seva pròpia mitjana, que posen el PP primer. Vozpópuli diu que gairebé tots els sondejos donen la victòria al PP.` },
      { group: "Progressistes estatals", html: `<b>La majoria de PP i Vox, amb el CIS com a excepció.</b> Público recull que quasi totes les enquestes la mantenen i que fonts del PP descarten «el último CIS de Tezanos». elDiario.es hi fa una sola reserva (el treball de camp és anterior al debat), explica la veda i veu el PSOE a l'alça.` },
      { group: "Conservadors estatals", html: `<b>El CIS, sota sospita; la majoria de dretes, segura.</b> El Español parla de «La última estafa del CIS» per un biaix de 17 punts; El Debate i OKDiario recorden la militància socialista de Tezanos; Libertad Digital ni l'analitza i conclou que la dreta governarà; The Objective el veu com un valor atípic.` }
    ],
    puntCec: `<b>Cap punt cec clar.</b> Dels 11 mitjans que seguim, vuit contrasten el CIS amb la resta d'enquestes, i a banda i banda surt la majoria de PP i Vox. La diferència és d'enfocament: tres dels cinc conservadors estatals en qüestionen la fiabilitat i dos citen la militància de Tezanos; Ara i elDiario.es també hi posen reserves de mètode. L'únic buit és menor: la veda l'expliquen elDiario.es i El Nacional, i entre els conservadors només en parla El Debate, per denunciar que un càrrec del PSOE la burla.`,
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
    destaca: ["Xifres del CIS", "Contrast amb altres enquestes", "Majoria PP-Vox", "Escons", "Fiabilitat i mètode del CIS", "Militància de Tezanos", "Veda d'enquestes", "PSOE a l'alça"],
    preguntes: [
      `El CIS ja va anar sol el 2023. Què caldria saber del seu mètode per creure'l o descartar-lo?`,
      `Una enquesta en línia sense mostra aleatòria i una de 45.000 entrevistes valen el mateix?`,
      `Després del 29N, quina enquesta s'haurà acostat més al resultat?`
    ]
  },

  {
    id: "S03",
    status: "Esborrany",
    tags: ["Política catalana", "Justícia", "Eleccions 29N"],
    outlets: 15,
    period: "2–27 nov 2026",
    headline: `Retorn de Puigdemont el 12-D: uns n'expliquen el pla, els conservadors el valoren`,
    lead: `Puigdemont va anunciar el 25 de novembre a Brussel·les que tornarà el dissabte 12 de desembre al migdia i anirà directament al Parlament, dos dies després que el Suprem li apliqués l'amnistia. Els mitjans catalans i progressistes en detallen el pla i les paraules; tres dels quatre conservadors estatals se centren sobretot a valorar-lo.`,
    quediu: [
      { group: "Catalans", html: `<b>El pla del retorn, amb les seves paraules.</b> El vol, el Parlament i la conferència del 17 de desembre; Nació, 3Cat i Ara en destaquen el «sense demanar perdó». VilaWeb l'anomena «president» i El Nacional retreu a Illa la distància i a les portades que rebaixin la notícia.` },
      { group: "Sense adscripció clara", html: `<b>Sense una línia comuna.</b> Vozpópuli parla d'un missatge «triunfalista» i de Junts en risc d'irrellevància; Segre en segueix el relat. Demócrata (12 de novembre) i Diari de Tarragona (2 de novembre) són anteriors a l'anunci: la data probable i el xoc entre Feijóo i Illa per l'amnistia.` },
      { group: "Progressistes estatals", html: `<b>L'anunci i el seu ús polític.</b> Público diu que Puigdemont «se ha colgado la medalla» de l'amnistia, una pulla a ERC. elDiario.es detalla el pla i amb qui es vol reunir, recull la «traición» que hi veu Abascal i, en una columna, veu l'entrevista a El Mundo com un regal a PP i Vox.` },
      { group: "Conservadors estatals", html: `<b>Sobretot, la valoració del retorn.</b> El Español n'explica el pla, però parla d'un Puigdemont «triunfante»; El Debate veu en la rebuda d'Illa una «alfombra institucional»; OKDiario recull Vicente Vallés: «Los delitos se borran»; The Objective dona el cas per tancat.` }
    ],
    puntCec: `<b>Les paraules i els plans de Puigdemont, gairebé només d'un costat.</b> Dels 15 mitjans que seguim, sis dels set catalans i progressistes estatals en citen el «sense demanar perdó» i sis, la conferència del 17 de desembre sobre l'estratègia independentista. Dels quatre conservadors estatals, només El Español recull totes dues coses; els altres tres se centren a valorar el retorn: l'amnistia amortitzada, la rebuda d'Illa o els delictes esborrats.`,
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
    destaca: ["Pla del retorn", "«Sense demanar perdó»", "Amnistia com a victòria", "Rebuda institucional", "Estratègia independentista (17-D)", "Reaccions de partits", "Lectura electoral", "Crítica a l'amnistia"],
    preguntes: [
      `El resultat del 29N pot canviar el pla del retorn, o no hi té res a veure?`,
      `Puigdemont conservarà l'escó? Tres mitjans en donen tres versions diferents.`,
      `Per què un mateix anunci es llegeix com una victòria, com un cas tancat o com uns delictes esborrats?`
    ]
  }
];
