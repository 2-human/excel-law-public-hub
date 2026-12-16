/* Layout only: every word lives in data/content.js (HUB_DATA). */
(function () {
  var H = Hub, esc = H.esc;
  function D() { return window.HUB_DATA; }
  /* page copy is trusted HTML authored in content.js */
  function page(p) {
    return '<div class="xl-page">' + (p.eyebrow ? '<p class="xl-eyebrow">' + esc(p.eyebrow) + '</p>' : '') + '<h1>' + p.title + '</h1>' +
      (p.lede ? '<p class="lead">' + p.lede + '</p>' : '') + (p.body || '') + next(p.next) + '</div>';
  }
  function next(list) {
    if (!list || !list.length) return '';
    return '<div class="xl-next">' + list.map(function (n, i) { return '<a class="' + (i ? '' : 'xl-primary') + '" href="#' + esc(n[0]) + '">' + esc(n[1]) + ' →</a>'; }).join('') + '</div>';
  }
  function shot(name, alt) {
    var s = D().shots[name] || {}, src = 'assets/shots/' + name + '.jpg';
    return '<a class="xl-shot' + (s.phone ? ' xl-shot--phone' : '') + '" href="' + src + '" target="_blank" rel="noopener" title="Open full size"><img loading="lazy" src="' + src + '" alt="' + esc(alt || '') + '"></a>';
  }
  function ad(a) {
    return '<div class="xl-ad"><div class="xl-ad__sp"><b>' + esc(a.label) + '</b></div><div class="xl-ad__url">' + esc(a.url) + '</div><div class="xl-ad__h">' + esc(a.headline) + '</div><div class="xl-ad__d">' + esc(a.desc) + '</div></div>';
  }
  function journey(j) {
    var steps = j.steps.map(function (s, i) {
      return '<section class="xl-step" id="step-' + (i + 1) + '"><div class="xl-step__n">' + (i + 1) + '</div><div><h2>' + esc(s.title) + '</h2><p>' + s.text + '</p>' +
        (s.where ? '<div class="xl-where"><b>Where:</b> ' + esc(s.where) + '</div>' : '') + '</div>' + (s.ad ? ad(s.ad) : '') + (s.shot ? shot(s.shot, s.title) : '') + '</section>';
    }).join('');
    var p = j.persona;
    return '<div class="xl-page"><p class="xl-eyebrow">' + esc(j.eyebrow) + '</p><h1>' + j.title + '</h1><p class="lead">' + j.lede + '</p>' +
      '<div class="xl-persona"><div class="xl-persona__av">' + esc(p.initials) + '</div><div><b>' + esc(p.name) + '</b><p>' + esc(p.about) + '</p><p>' + esc(p.goal) + '</p></div></div>' +
      '<div class="xl-steps">' + steps + '</div>' + next(j.next) + '</div>';
  }
  H.ready(function (data) {
    Object.keys(data.pages).forEach(function (route) { H.route(route, function () { return page(data.pages[route]); }); });
    Object.keys(data.journeys).forEach(function (route) { H.route(route, function () { return journey(data.journeys[route]); }); });
  });
})();
