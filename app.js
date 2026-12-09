(function () {
  var app = document.getElementById("app");
  /* Newest first: by the last day of coverage ("3–4 des"), then by ID. */
  var MONTHS = ["gen", "febr", "març", "abr", "maig", "juny", "jul", "ag", "set", "oct", "nov", "des"];
  function lastDay(s) {
    var end = s.date.match(/(\d+) ([a-zç]+)$/);
    var year = +s.dateLong.slice(-4), month = MONTHS.indexOf(end[2]);
    var first = s.dateLong.match(/[a-zç]+(?= \d{4}$)/)[0];
    if (month < MONTHS.indexOf(first)) year++; /* coverage that crosses New Year */
    return year * 10000 + month * 100 + +end[1];
  }
  var stories = window.STORIES.slice().sort(function (a, b) {
    return lastDay(b) - lastDay(a) || b.id.localeCompare(a.id);
  });
  var topic = "all";

  /* ---------- Language (CA default, ES optional) ----------
     Story content comes from data.js: when ES is active and the story has an `es` block, its fields are shown;
     otherwise the Catalan text stays. The page chrome below has no Spanish source anywhere in the repo, so the
     "es" column is a DRAFT translation that still needs a native review. */
  var CHROME = {
    ca: {
      pageTitle: "Qui diu què",
      langLabel: "Idioma", langNote: "",
      notice: "Resum generat amb IA a partir de titulars i entradetes, pendent de revisió editorial. Les valoracions són opinió editorial i provisional.",
      heroTitle: "Un mateix fet, <br class=\"br-m\">moltes lectures.",
      heroLead: "Comparem com els mitjans d'Espanya i Catalunya expliquen les mateixes notícies, amb les xifres i les fonts a la vista.",
      topics: "Temes", all: "Tots", headlines: "Titulars", headlineOne: "titular", headlineMany: "titulars",
      outletsCompared: "mitjans comparats", outlets: "mitjans", back: "← Tots els titulars",
      homeFoot1: "Versió de prova, en esborrany.", homeFoot2: "Les etiquetes de marc són orientatives, no valoracions.",
      storyFoot: "Titulars parafrasejats tret que vagin entre cometes. Grups i etiquetes orientatius i provisionals, no valoracions de biaix.",
      opinion: "La nostra opinió", sourced: "Què diuen les fonts · atribuït",
      who: "QUÈ DIU QUI", blind: "QUÈ NO ES DIU", matching: "En què coincideixen", notMatching: "QUÈ NO QUADRA",
      grid: "Què destaca cada costat", ask: "QUÈ PREGUNTAR-SE", days: "Cobertura dia a dia",
      groupsNote: "Grups orientatius i provisionals; no és una valoració publicada de biaix.",
      aspectsNote: "Aspectes recollits a la cobertura. El recompte per grup encara no està fet.",
      gridLabel: "Quina part dels mitjans de cada grup destaca cada aspecte",
      aspect: "Aspecte", pe: "Progr. estatals", cat: "Catalans", ce: "Conserv. estatals",
      article: "Article", articleOne: "article", articleMany: "articles",
      barLabel: "Cobertura per costat: ", groupBarLabel: " de "
    },
    es: {
      pageTitle: "Qui diu què",
      langLabel: "Idioma",
      langNote: "Esta noticia todavía no está disponible en castellano; se muestra en catalán.",
      notice: "Resumen generado con IA a partir de titulares y entradillas, pendiente de revisión editorial. Las valoraciones son opinión editorial y provisional.",
      heroTitle: "Un mismo hecho, <br class=\"br-m\">muchas lecturas.",
      heroLead: "Comparamos cómo los medios de España y Cataluña cuentan las mismas noticias, con las cifras y las fuentes a la vista.",
      topics: "Temas", all: "Todos", headlines: "Titulares", headlineOne: "titular", headlineMany: "titulares",
      outletsCompared: "medios comparados", outlets: "medios", back: "← Todos los titulares",
      homeFoot1: "Versión de prueba, en borrador.", homeFoot2: "Las etiquetas de marco son orientativas, no valoraciones.",
      storyFoot: "Titulares parafraseados salvo que vayan entre comillas. Grupos y etiquetas orientativos y provisionales, no valoraciones de sesgo.",
      opinion: "Nuestra opinión", sourced: "Qué dicen las fuentes · atribuido",
      who: "QUÉ DICE QUIÉN", blind: "QUÉ NO SE DICE", matching: "En qué coinciden", notMatching: "QUÉ NO CUADRA",
      grid: "Qué destaca cada lado", ask: "QUÉ PREGUNTARSE", days: "Cobertura día a día",
      groupsNote: "Grupos orientativos y provisionales; no es una valoración publicada de sesgo.",
      aspectsNote: "Aspectos recogidos en la cobertura. El recuento por grupo todavía no está hecho.",
      gridLabel: "Qué parte de los medios de cada grupo destaca cada aspecto",
      aspect: "Aspecto", pe: "Progr. estatales", cat: "Catalanes", ce: "Conserv. estatales",
      article: "Artículo", articleOne: "artículo", articleMany: "artículos",
      barLabel: "Cobertura por lado: ", groupBarLabel: " de "
    }
  };
  var lang = "ca";
  try {
    var qs = location.search.match(/[?&]lang=(ca|es)\b/);
    var saved = null;
    try { saved = localStorage.getItem("qdq-lang"); } catch (e) { /* storage blocked */ }
    lang = qs ? qs[1] : (saved === "es" ? "es" : "ca");
  } catch (e) { lang = "ca"; }
  function t(k) { return CHROME[lang][k]; }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("qdq-lang", l); } catch (e) { /* storage blocked */ }
  }

  /* The story as shown in the current language. Spanish fields replace the Catalan ones one by one;
     whatever has no Spanish version (grid, rich visuals, timeline, group n and outlets) stays Catalan. */
  function view(s) {
    if (lang !== "es" || !s.es) return s;
    var v = {};
    Object.keys(s).forEach(function (k) { v[k] = s[k]; });
    ["date", "dateLong", "headline", "lead", "puntCec", "noQuadra", "coincideixen", "preguntes", "footerOutlets"].forEach(function (k) {
      if (s.es[k] !== undefined) v[k] = s.es[k];
    });
    if (s.es.groups) {
      v.groups = s.groups.map(function (g) {
        var e = s.es.groups.filter(function (x) { return x.key === g.key; })[0];
        if (!e) return g;
        var m = {};
        Object.keys(g).forEach(function (k) { m[k] = g[k]; });
        ["name", "bold", "text", "outlets"].forEach(function (k) { if (e[k] !== undefined) m[k] = e[k]; });
        return m;
      });
    }
    return v;
  }

  var COLORS = { pe: "#E30613", cat: "#FFB232", ce: "#1D84CE", sa: "#9C9995" };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function num(n) { return String(n).replace(".", ","); }

  function header() {
    var globe = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"></circle><path d="M2.5 12h19"></path><path d="M12 2.5c2.6 2.7 4 6 4 9.5s-1.4 6.8-4 9.5c-2.6-2.7-4-6-4-9.5s1.4-6.8 4-9.5z"></path></svg>';
    var caret = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>';
    function opt(code, name) {
      return '<li role="none"><button type="button" role="menuitemradio" class="lang-opt" data-lang="' + code + '" lang="' + code + '" aria-label="' + name + '" aria-checked="' + (lang === code) + '">' + code.toUpperCase() + "</button></li>";
    }
    return '<header class="hdr"><a class="logo" href="#/">Qui·diu·què</a>' +
      '<div class="lang-wrap"><button type="button" class="lang" aria-haspopup="menu" aria-expanded="false" aria-label="' + esc(t("langLabel") + ": " + (lang === "es" ? "Español" : "Català")) + '">' +
      globe + '<span class="lang-code" aria-hidden="true">' + lang.toUpperCase() + "</span>" + caret + "</button>" +
      '<ul class="lang-menu" role="menu" hidden>' + opt("ca", "Català") + opt("es", "Español") + "</ul></div></header>";
  }

  function bar(groups, cls) {
    var alt = groups.map(function (g) { return g.n + " " + g.name.toLowerCase(); }).join(", ");
    return '<div class="bar ' + cls + '" role="img" aria-label="' + esc(t("barLabel") + alt) + '">' +
      groups.map(function (g) { return '<div class="g-' + g.key + '" style="flex:' + g.n + '"></div>'; }).join("") + "</div>";
  }

  function pills(tags) {
    return tags.map(function (t) { return '<span class="pill">' + esc(t) + "</span>"; }).join("");
  }

  function firstSentence(s) {
    var j = s.indexOf(". ");
    return j > 0 ? s.slice(0, j + 1) : s;
  }

  /* ---------- Home ---------- */
  var ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"></path><path d="M14 6l6 6-6 6"></path></svg>';

  function home() {
    document.title = t("pageTitle");
    var allTags = [];
    stories.forEach(function (s) { s.tags.forEach(function (t) { if (allTags.indexOf(t) < 0) allTags.push(t); }); });
    function count(tp) { return stories.filter(function (s) { return tp === "all" || s.tags.indexOf(tp) >= 0; }).length; }

    var chips = ['<button type="button" class="chip" data-topic="all" aria-pressed="' + (topic === "all") + '">' + t("all") + " <span>" + count("all") + "</span></button>"]
      .concat(allTags.map(function (tg) {
        return '<button type="button" class="chip" data-topic="' + esc(tg) + '" aria-pressed="' + (topic === tg) + '">' + esc(tg) + " <span>" + count(tg) + "</span></button>";
      })).join("");

    var shown = stories.filter(function (s) { return topic === "all" || s.tags.indexOf(topic) >= 0; });
    var cards = shown.map(function (s0) {
      var s = view(s0);
      return '<a class="card" href="#/' + s.id + '"><div class="card-in">' +
        '<div class="cov-row"><div class="info"><span>' + s.outletsTotal + " " + t("outletsCompared") + "</span><span>" + s.date + "</span></div>" + bar(s.groups, "s") + "</div>" +
        '<div class="card-txt"><div class="card-title">' + esc(s.headline) + "</div>" +
        '<div class="card-sum">' + esc(firstSentence(s.lead)) + "</div></div>" +
        '<div class="card-foot"><div class="pills">' + pills(s.tags) + "</div>" + ARROW + "</div>" +
        "</div></a>";
    }).join("");

    app.innerHTML = '<div class="wrap home">' + header() +
      '<section class="hero"><h1>' + t("heroTitle") + "</h1>" +
      "<p>" + t("heroLead") + "</p>" +
      '<div class="ai">' + t("notice") + "</div></section>" +
      '<section class="sec"><h2 class="t">' + t("topics") + '</h2><div class="chips">' + chips + "</div></section>" +
      '<section class="sec"><div class="list-h"><h2 class="t">' + t("headlines") + "</h2><span>" + shown.length + " " + (shown.length === 1 ? t("headlineOne") : t("headlineMany")) + '</span></div><div class="cards">' + cards + "</div></section>" +
      '<footer class="ftr"><div>' + t("homeFoot1") + "</div><div>" + t("homeFoot2") + "</div></footer></div>";

    Array.prototype.forEach.call(app.querySelectorAll(".chip"), function (b) {
      b.addEventListener("click", function () { topic = b.getAttribute("data-topic"); home(); });
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Story modules ---------- */
  function secHead(title, tag) {
    return '<div class="sec-h"><h2 class="t">' + title + '</h2><span class="tag-o">' + tag + "</span></div>";
  }

  function whoSection(s) {
    if (!(s.groups && s.groups.length)) return "";
    var rows = s.groups.map(function (g) {
      var label = g.n + t("groupBarLabel") + s.outletsTotal + " " + t("outlets");
      return '<div class="position-angle"><div class="name">' + g.name + " <span>· " + g.n + "</span></div>" +
        '<div class="gbar" role="img" aria-label="' + esc(label) + '"><div class="g-' + g.key + '" style="width:' + (100 * g.n / s.outletsTotal) + '%"></div></div>' +
        '<div class="outs">' + esc(g.outlets) + "</div>" +
        '<div class="tx"><b>' + g.bold + "</b> " + g.text + "</div></div>";
    }).join("");
    return '<section class="sec">' + secHead(t("who"), t("opinion")) +
      '<div class="box"><div class="whos">' + rows + "</div>" +
      '<div class="rule-note"><hr><p>' + t("groupsNote") + "</p></div></div></section>";
  }

  function blindSection(s) {
    if (!s.puntCec) return "";
    return '<section class="sec"><div class="blind"><div class="blind-h"><h2>' + t("blind") + '</h2><span class="tag-o">' + t("opinion") + "</span></div>" +
      blindBody(s.puntCec) + "</div></section>";
  }

  /* One blind spot is {bold, text}; several are {items: [{bold, text}, ...]}. */
  function blindBody(p) {
    function one(i) { return '<div class="b">' + i.bold + '</div><div class="p">' + i.text + "</div>"; }
    if (!p.items) return one(p);
    return "<ul>" + p.items.map(function (i) { return "<li>" + one(i) + "</li>"; }).join("") + "</ul>";
  }

  function gridSection(s) {
    if (!s.grid && !(s.destaca && s.destaca.length)) return "";
    if (s.grid) {
      var d = s.grid.denoms, keys = ["pe", "cat", "ce"];
      var cell = function (n, den, key) {
        var share = den ? n / den : 0;
        var size = Math.round(8 + 14 * share);
        var dot = n === 0 ? '<i class="zero"></i>' : '<i style="width:' + size + "px;height:" + size + "px;background:" + COLORS[key] + '"></i>';
        return '<div class="c">' + dot + "<span>" + n + "/" + den + "</span></div>";
      };
      var rows = s.grid.rows.map(function (r) {
        return '<div class="grow"><div class="l">' + r[0] + "</div>" + cell(r[1], d[0], keys[0]) + cell(r[2], d[1], keys[1]) + cell(r[3], d[2], keys[2]) + "</div>";
      }).join("");
      return '<section class="sec">' + secHead(t("grid"), t("opinion")) +
        '<div class="gridbox"><div class="grid" role="table" aria-label="' + t("gridLabel") + '">' +
        '<div class="grow head-r"><div>' + t("aspect") + "</div><div>" + t("pe") + " (" + d[0] + ")</div><div>" + t("cat") + " (" + d[1] + ")</div><div>" + t("ce") + " (" + d[2] + ")</div></div>" +
        rows + '</div><div class="rule-note" style="margin-top:12px"><hr><p>' + s.grid.note + "</p></div></div></section>";
    }
    return '<section class="sec">' + secHead(t("grid"), t("opinion")) +
      '<div class="box"><ul class="asp">' + s.destaca.map(function (a) { return "<li>" + a + "</li>"; }).join("") + "</ul>" +
      '<div class="rule-note"><hr><p>' + t("aspectsNote") + "</p></div></div></section>";
  }

  function barRow(label, val, w, cls, note) {
    return '<div class="row"><div class="top"><span>' + label + "</span><strong>" + val + '</strong></div><div class="track"><div class="fill f-' + cls + '" style="width:' + w + '%"></div></div><div class="n">' + note + "</div></div>";
  }

  function richNoQuadra(r) {
    var cat = '<div class="box"><div class="vt">' + r.catTitle + "</div>" +
      r.catBars.map(function (b) { return barRow(b[0], b[1], b[2], b[3], b[4]); }).join("") +
      '<div class="foot-note">' + r.catNote + "</div></div>";

    var e = r.espanya;
    var esp = '<div class="box"><div class="vt">' + r.espTitle + "</div>" +
      '<div class="row"><div class="top"><span>' + e.range.label + "</span><strong>" + e.range.val + '</strong></div><div class="track"><div class="fill abs f-teal" style="left:' + e.range.from + "%;width:" + e.range.width + '%"></div></div><div class="n">' + e.range.note + "</div></div>" +
      barRow(e.ceoe.label, e.ceoe.val, e.ceoe.width, "orange", e.ceoe.note) + "</div>";

    var cards = '<div class="two"><div class="stat"><div class="k">' + r.bcn.label + "</div>" +
      "<div><strong>" + r.bcn.a[0] + '</strong><div class="s">' + r.bcn.a[1] + "</div></div>" +
      "<div><strong>" + r.bcn.b[0] + '</strong><div class="s">' + r.bcn.b[1] + "</div></div>" +
      '<div class="src">' + r.bcn.src + "</div></div>" +
      '<div class="stat"><div class="k">' + r.arrests.label + '</div><div class="seq">' +
      r.arrests.seq.map(function (v) { return "<strong>" + v + "</strong>"; }).join('<span aria-hidden="true">→</span>') +
      '</div><div class="s">' + r.arrests.note + "</div></div></div>";

    var dots = r.elec.map(function (x) {
      return '<i style="left:calc(' + (x[1] * 10) + '% - 8px);background:' + (x[2] === "teal" ? "#0B5D5B" : "#C2701A") + '"></i>';
    }).join("");
    var elec = '<div class="box"><div class="vt">' + r.elecTitle + '</div><div class="scale"><div class="ln"></div>' + dots + "</div>" +
      '<div class="scale-l"><span>0%</span><span>5%</span><span>10%</span></div>' +
      '<div class="elec-l">' + r.elec.map(function (x) { return "<div><strong>" + x[0] + "</strong><span>" + x[3] + "</span></div>"; }).join("") + "</div>" +
      '<div class="foot-note">' + r.elecNote + "</div></div>";

    var texts = '<div class="box txt">' + r.texts.map(function (t) { return "<div>" + t + "</div>"; }).join("") + "</div>";
    return cat + esp + cards + elec + texts;
  }

  function noQuadraSection(s) {
    if (!s.rich && !(s.noQuadra && s.noQuadra.length)) return "";
    var body = s.rich ? richNoQuadra(s.rich)
      : '<div class="box txt">' + s.noQuadra.map(function (x) { return "<div>" + x + "</div>"; }).join("") + "</div>";
    return '<section class="sec">' + secHead(t("notMatching"), t("sourced")) + body + "</section>";
  }

  function coincideixenSection(s) {
    if (!(s.coincideixen && s.coincideixen.length)) return "";
    return '<section class="sec">' + secHead(t("matching"), t("sourced")) +
      '<div class="box txt">' + s.coincideixen.map(function (x) { return "<div>" + x + "</div>"; }).join("") + "</div></section>";
  }

  function askSection(s) {
    if (!(s.preguntes && s.preguntes.length)) return "";
    return '<section class="sec"><div class="ask"><h2>' + t("ask") + '</h2>' +
      s.preguntes.map(function (q, i) { return "<div><strong>" + (i + 1) + ".</strong> " + q + "</div>"; }).join("") + "</div></section>";
  }

  function daysSection(s) {
    if (!s.days) return "";
    var chev = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>';
    var arrow = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M8 7h9v9"></path></svg>';
    var days = s.days.map(function (d) {
      var seen = [];
      d.items.forEach(function (it) { if (seen.indexOf(it[0]) < 0) seen.push(it[0]); });
      var dots = seen.map(function (k) { return '<i style="background:' + COLORS[k] + '"></i>'; }).join("");
      var items = d.items.map(function (it) {
        return '<div class="it"><div class="node nd"><i style="background:' + COLORS[it[0]] + '"></i></div><div class="bd">' +
          '<div class="ol"><strong>' + esc(it[1]) + '</strong><a href="' + esc(it[4]) + '" target="_blank" rel="noopener">' + t("article") + " " + arrow + "</a></div>" +
          '<span class="fr" lang="' + it[3] + '">' + esc(it[2]) + "</span></div></div>";
      }).join("");
      return '<details class="day"><summary><span class="node"><i></i></span><span class="dt">' + d.date + '</span><span class="cn">' +
        d.items.length + " " + (d.items.length === 1 ? t("articleOne") : t("articleMany")) + '</span><span class="dots" aria-hidden="true">' + dots + "</span>" + chev +
        '</summary><div class="items">' + items + "</div></details>";
    }).join("");
    return '<section class="sec"><h2 class="t">' + t("days") + '</h2><div class="tl"><div class="spine" aria-hidden="true"></div>' + days + "</div></section>";
  }

  /* ---------- Story ---------- */
  function story(id) {
    var s0 = stories.filter(function (x) { return x.id === id; })[0];
    if (!s0) { home(); return; }
    var s = view(s0);
    var fallback = lang === "es" && !s0.es;
    document.title = s.headline + " · Qui diu què";

    app.innerHTML = '<div class="wrap">' + header() +
      '<div class="notice">' + t("notice") + (fallback ? " " + t("langNote") : "") + "</div>" +
      '<section class="head"><a class="back" href="#/">' + t("back") + "</a>" +
      '<div class="cov-row"><div class="info"><span>' + s.outletsTotal + " " + t("outlets") + "</span><span>" + s.dateLong + "</span></div>" + bar(s.groups, "m") + "</div>" +
      "<h1>" + esc(s.headline) + '</h1><div class="pills">' + pills(s.tags) + "</div>" +
      '<p class="lead">' + esc(s.lead) + "</p></section>" +
      whoSection(s) + blindSection(s) + coincideixenSection(s) + noQuadraSection(s) + gridSection(s) + askSection(s) + daysSection(s) +
      '<footer class="ftr"><div>' + esc(s.footerOutlets) + "</div>" +
      "<div>" + t("storyFoot") + "</div></footer></div>";
    window.scrollTo(0, 0);
  }

  function route() {
    document.documentElement.lang = lang;
    var h = location.hash.replace(/^#\/?/, "");
    if (h) story(h); else home();
  }

  /* Language dropdown: delegated listeners; re-render keeps scroll and returns focus to the button. */
  function closeLang() {
    var m = app.querySelector(".lang-menu"), b = app.querySelector(".lang");
    if (m) m.hidden = true;
    if (b) b.setAttribute("aria-expanded", "false");
  }
  app.addEventListener("click", function (e) {
    var opt = e.target.closest ? e.target.closest(".lang-opt") : null;
    if (opt) {
      var y = window.pageYOffset;
      setLang(opt.getAttribute("data-lang"));
      route();
      window.scrollTo(0, y);
      app.querySelector(".lang").focus();
      return;
    }
    var b = e.target.closest ? e.target.closest(".lang") : null;
    if (b) {
      var m = app.querySelector(".lang-menu"), open = m.hidden;
      m.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
      if (open) m.querySelector('[aria-checked="true"]').focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (!(e.target.closest && e.target.closest(".lang-wrap"))) closeLang();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && app.querySelector(".lang-menu") && !app.querySelector(".lang-menu").hidden) {
      closeLang();
      app.querySelector(".lang").focus();
    }
  });

  window.addEventListener("hashchange", route);
  route();
})();
