(function () {
  var app = document.getElementById("app");
  var stories = window.STORIES;

  // Group colours: PP blue (Spanish conservative), PSOE red (Spanish progressive),
  // yellow for Catalan outlets (shown as one group), gray for no clear group.
  var GROUP_CLASS = {
    "Catalans": "g-cat",
    "Progressistes estatals": "g-prog",
    "Conservadors estatals": "g-cons",
    "Sense adscripció clara": "g-none",
    "Demócrata": "g-none"
  };

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content;
  }

  function firstSentence(s) {
    var j = s.indexOf(". ");
    return j > 0 ? s.slice(0, j + 1) : s;
  }

  function blocks(items, cls) {
    return items.map(function (h) { return '<p class="' + (cls || "block") + '">' + h + "</p>"; }).join("");
  }

  function home() {
    document.title = "quèdiuqui";
    var cards = stories.map(function (s) {
      return (
        '<a class="card" href="#/' + s.id + '">' +
          '<div class="meta"><span class="badge">' + s.status + "</span>" +
          s.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" +
          "<h2>" + s.headline + "</h2>" +
          '<p class="lead-short">' + firstSentence(s.lead) + "</p>" +
          '<p class="foot">' + s.outlets + " mitjans · " + s.period + "</p>" +
        "</a>"
      );
    }).join("");
    app.innerHTML =
      '<section class="home"><h1 class="home-title">Una mateixa notícia, moltes lectures</h1>' +
      '<p class="home-sub">Comparem com la cobreixen els mitjans catalans i espanyols, sense dir-te què has de pensar.</p>' +
      '<div class="cards">' + cards + "</div></section>";
    window.scrollTo(0, 0);
  }

  function framingBar(f) {
    var total = f.segments.reduce(function (a, s) { return a + s.n; }, 0);
    var bar = f.segments.map(function (s) {
      return '<div class="seg ' + s.cls + '" style="flex:' + s.n + '" title="' + s.outlets + '">' + s.n + "</div>";
    }).join("");
    var legend = f.segments.map(function (s) {
      return '<li><span class="dot ' + s.cls + '"></span><b>' + s.label + "</b> (" + s.n + " de " + total + "): " + s.outlets + "</li>";
    }).join("");
    return (
      '<section class="module"><h3>' + f.title + "</h3>" +
      '<div class="bar">' + bar + "</div>" +
      '<ul class="legend">' + legend + "</ul>" +
      '<p class="note">' + f.note + "</p></section>"
    );
  }

  function story(id) {
    var s = stories.filter(function (x) { return x.id === id; })[0];
    if (!s) { home(); return; }
    document.title = s.headline + " · quèdiuqui";

    var quediu = s.quediu.map(function (q) {
      return '<div class="who ' + (GROUP_CLASS[q.group] || "g-none") + '"><div class="who-label">' + q.group + "</div><p>" + q.html + "</p></div>";
    }).join("");

    var html =
      '<article class="story">' +
        '<a class="back" href="#/">← Totes les notícies</a>' +
        '<div class="meta"><span class="badge">' + s.status + "</span>" +
          s.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" +
        "<h1>" + s.headline + "</h1>" +
        '<p class="foot">' + s.outlets + " mitjans seguits · " + s.period + "</p>" +
        '<p class="lead">' + s.lead + "</p>" +
        (s.framingBar ? framingBar(s.framingBar) : "") +
        '<section class="module"><h3>Què diu qui</h3><div class="who-grid">' + quediu + "</div></section>" +
        '<section class="module punt-cec"><h3>Què no es diu</h3><p class="block">' + s.puntCec + "</p></section>" +
        '<section class="module"><h3>Què no quadra</h3>' + blocks(s.noQuadra) + "</section>" +
        '<section class="module"><h3>En què coincideixen</h3>' + blocks(s.coincideixen) + "</section>" +
        '<section class="module"><h3>Què destaca cada costat</h3><ul class="chips">' +
          s.destaca.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul></section>" +
        '<section class="module"><h3>Què preguntar-se</h3><ul class="questions">' +
          s.preguntes.map(function (q) { return "<li>" + q + "</li>"; }).join("") + "</ul></section>" +
      "</article>";
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    if (h) story(h); else home();
  }

  window.addEventListener("hashchange", route);
  route();
})();
