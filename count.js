/* Anonieme bezoekteller voor de installatiepagina en de demo.
   Stuurt alleen een willekeurig bezoekers-id (één keer gemaakt in deze browser, geen naam, geen
   r-nummer, geen IP dat wij bewaren) en welke pagina ("web:installeer" of "web:demo") naar het
   Google Formulier "Toledo Mobile teller". Hoogstens één keer per half uur per pagina. */
(function () {
  try {
    var page = document.currentScript && document.currentScript.getAttribute('data-p');
    if (!page || /^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname) || location.protocol === 'file:') return;
    if (navigator.webdriver) return;
    var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScZnz2fJF-pcGFdCVv62XxfteYcr3z4qYNWW-S8uYggqJ1Vhg/formResponse';
    var id = localStorage.getItem('tmc:id');
    if (!id) {
      var a = new Uint8Array(9); crypto.getRandomValues(a);
      id = 'w' + Array.prototype.map.call(a, function (b) { return b.toString(36); }).join('').slice(0, 13);
      localStorage.setItem('tmc:id', id);
    }
    var key = 'tmc:' + page, last = +localStorage.getItem(key) || 0, now = Date.now();
    if (now - last < 30 * 60 * 1000) return;
    localStorage.setItem(key, String(now));
    var body = new URLSearchParams([['entry.262291636', id], ['entry.1600337097', 'web:' + page]]);
    fetch(FORM, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, body: body }).catch(function () {});
  } catch (e) {}
})();
