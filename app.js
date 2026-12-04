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

  var COLORS = { pe: "#E30613", cat: "#FFB232", ce: "#1D84CE", sa: "#9C9995" };
  var NOTICE = "Resum generat amb IA a partir de titulars i entradetes, pendent de revisió editorial. Les valoracions són opinió editorial i provisional.";

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function num(n) { return String(n).replace(".", ","); }

  function header() {
    return '<header class="hdr"><a class="logo" href="#/">QUÈDIUQUI</a></header>';
  }

  function bar(groups, cls) {
    var alt = groups.map(function (g) { return g.n + " " + g.name.toLowerCase(); }).join(", ");
    return '<div class="bar ' + cls + '" role="img" aria-label="Cobertura per costat: ' + esc(alt) + '">' +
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
  function home() {
    document.title = "quèdiuqui";
    var allTags = [];
    stories.forEach(function (s) { s.tags.forEach(function (t) { if (allTags.indexOf(t) < 0) allTags.push(t); }); });
    function count(t) { return stories.filter(function (s) { return t === "all" || s.tags.indexOf(t) >= 0; }).length; }

    var chips = ['<button type="button" class="chip" data-topic="all" aria-pressed="' + (topic === "all") + '">Tots <span>' + count("all") + "</span></button>"]
      .concat(allTags.map(function (t) {
        return '<button type="button" class="chip" data-topic="' + esc(t) + '" aria-pressed="' + (topic === t) + '">' + esc(t) + " <span>" + count(t) + "</span></button>";
      })).join("");

    var shown = stories.filter(function (s) { return topic === "all" || s.tags.indexOf(topic) >= 0; });
    var cards = shown.map(function (s) {
      return '<a class="card" href="#/' + s.id + '"><div class="card-in">' +
        '<div class="pills">' + pills(s.tags) + '<span class="pill-date">' + s.date + "</span></div>" +
        '<div class="card-title">' + esc(s.headline) + "</div>" +
        '<div class="card-sum">' + esc(firstSentence(s.lead)) + "</div>" +
        '<div class="card-bar">' + bar(s.groups, "s") + '<div class="cov">' + s.outletsTotal + " mitjans comparats</div></div>" +
        "</div></a>";
    }).join("");

    app.innerHTML = '<div class="wrap home">' + header() +
      '<section class="hero"><h1>Un mateix fet,\nmoltes lectures.</h1>' +
      "<p>Comparem com els mitjans d'Espanya i Catalunya expliquen les mateixes notícies, amb les xifres i les fonts a la vista.</p>" +
      '<div class="ai">' + NOTICE + "</div></section>" +
      '<section class="sec"><h2 class="t">Temes</h2><div class="chips">' + chips + "</div></section>" +
      '<section class="sec"><div class="list-h"><h2 class="t">Titulars</h2><span>' + shown.length + (shown.length === 1 ? " titular" : " titulars") + "</span></div>" + cards + "</section>" +
      '<footer class="ftr"><div>Versió de prova, en esborrany.</div><div>Les etiquetes de marc són orientatives, no valoracions.</div></footer></div>';

    Array.prototype.forEach.call(app.querySelectorAll(".chip"), function (b) {
      b.addEventListener("click", function () { topic = b.getAttribute("data-topic"); home(); });
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Story modules ---------- */
  function secHead(title, tag) {
    return '<div class="sec-h"><h2 class="t">' + title + '</h2><span class="tag-o">' + tag + "</span></div>";
  }
  var OPINION = "La nostra opinió";
  var SOURCED = "Què diuen les fonts · atribuït";

  function whoSection(s) {
    if (!(s.groups && s.groups.length)) return "";
    var rows = s.groups.map(function (g) {
      return '<div class="who"><div class="sq g-' + g.key + '"></div><div><div class="name">' + g.name + " · " + g.n + "</div>" +
        '<div class="outs">' + esc(g.outlets) + "</div>" +
        '<div class="tx"><b>' + g.bold + "</b> " + g.text + "</div></div></div>";
    }).join("");
    return '<section class="sec">' + secHead("QUÈ DIU QUI", OPINION) +
      '<div class="box">' + bar(s.groups, "m") + '<div class="whos">' + rows + "</div>" +
      '<div class="rule-note"><hr><p>Grups orientatius i provisionals; no és una valoració publicada de biaix.</p></div></div></section>';
  }

  function blindSection(s) {
    if (!s.puntCec) return "";
    return '<section class="sec"><div class="blind"><div class="blind-h"><h2>QUÈ NO ES DIU</h2><span class="tag-o">' + OPINION + "</span></div>" +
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
      return '<section class="sec">' + secHead("Què destaca cada costat", OPINION) +
        '<div class="gridbox"><div class="grid" role="table" aria-label="Quina part dels mitjans de cada grup destaca cada aspecte">' +
        '<div class="grow head-r"><div>Aspecte</div><div>Progr. estatals (' + d[0] + ')</div><div>Catalans (' + d[1] + ')</div><div>Conserv. estatals (' + d[2] + ")</div></div>" +
        rows + '</div><div class="rule-note" style="margin-top:12px"><hr><p>' + s.grid.note + "</p></div></div></section>";
    }
    return '<section class="sec">' + secHead("Què destaca cada costat", OPINION) +
      '<div class="box"><ul class="asp">' + s.destaca.map(function (a) { return "<li>" + a + "</li>"; }).join("") + "</ul>" +
      '<div class="rule-note"><hr><p>Aspectes recollits a la cobertura. El recompte per grup encara no està fet.</p></div></div></section>';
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
      : '<div class="box txt">' + s.noQuadra.map(function (t) { return "<div>" + t + "</div>"; }).join("") + "</div>";
    return '<section class="sec">' + secHead("QUÈ NO QUADRA", SOURCED) + body + "</section>";
  }

  function coincideixenSection(s) {
    if (!(s.coincideixen && s.coincideixen.length)) return "";
    return '<section class="sec">' + secHead("En què coincideixen", SOURCED) +
      '<div class="box txt">' + s.coincideixen.map(function (t) { return "<div>" + t + "</div>"; }).join("") + "</div></section>";
  }

  function askSection(s) {
    if (!(s.preguntes && s.preguntes.length)) return "";
    return '<section class="sec"><div class="ask"><h2>QUÈ PREGUNTAR-SE</h2>' +
      s.preguntes.map(function (q, i) { return "<div><strong>" + (i + 1) + ".</strong> " + q + "</div>"; }).join("") + "</div></section>";
  }

  function daysSection(s) {
    if (!s.days) return "";
    var chev = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#57544E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>';
    var arrow = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M8 7h9v9"></path></svg>';
    var days = s.days.map(function (d) {
      var seen = [];
      d.items.forEach(function (it) { if (seen.indexOf(it[0]) < 0) seen.push(it[0]); });
      var dots = seen.map(function (k) { return '<i style="background:' + COLORS[k] + '"></i>'; }).join("");
      var items = d.items.map(function (it) {
        return '<div class="it"><div class="node nd"><i style="background:' + COLORS[it[0]] + '"></i></div><div class="bd">' +
          '<div class="ol"><strong>' + esc(it[1]) + '</strong><a href="' + esc(it[4]) + '" target="_blank" rel="noopener">Article ' + arrow + "</a></div>" +
          '<span class="fr" lang="' + it[3] + '">' + esc(it[2]) + "</span></div></div>";
      }).join("");
      return '<details class="day" open><summary><span class="node"><i></i></span><span class="dt">' + d.date + '</span><span class="cn">' +
        d.items.length + (d.items.length === 1 ? " article" : " articles") + '</span><span class="dots" aria-hidden="true">' + dots + "</span>" + chev +
        '</summary><div class="items">' + items + "</div></details>";
    }).join("");
    return '<section class="sec"><h2 class="t">Cobertura dia a dia</h2><div class="tl"><div class="spine" aria-hidden="true"></div>' + days + "</div></section>";
  }

  /* ---------- Story ---------- */
  function story(id) {
    var s = stories.filter(function (x) { return x.id === id; })[0];
    if (!s) { home(); return; }
    document.title = s.headline + " · quèdiuqui";

    app.innerHTML = '<div class="wrap">' + header() +
      '<div class="notice">' + NOTICE + "</div>" +
      '<section class="head"><a class="back" href="#/">← Tots els titulars</a>' +
      '<div class="meta"><span class="d">' + s.dateLong + " · " + s.outletsTotal + ' mitjans</span></div>' +
      "<h1>" + esc(s.headline) + '</h1><div class="pills">' + pills(s.tags) + "</div>" +
      '<p class="lead">' + esc(s.lead) + "</p></section>" +
      whoSection(s) + blindSection(s) + gridSection(s) + noQuadraSection(s) + coincideixenSection(s) + askSection(s) + daysSection(s) +
      '<footer class="ftr"><div>' + esc(s.footerOutlets) + "</div>" +
      "<div>Titulars parafrasejats tret que vagin entre cometes. Grups i etiquetes orientatius i provisionals, no valoracions de biaix.</div></footer></div>";
    window.scrollTo(0, 0);
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    if (h) story(h); else home();
  }

  window.addEventListener("hashchange", route);
  route();
})();
