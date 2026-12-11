// CINEFX site: nav state, hero reel, before/after wipe, look and light pickers, reveals.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reduced motion: no autoplaying video; show the poster and let people press play.
  if (reduce) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) {
      v.removeAttribute('autoplay'); v.pause(); v.controls = true;
    });
  }

  // Nav background once the page scrolls.
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hero reel: one video of nine looks; tabs follow playback and seek to a look.
  var reelVid = document.getElementById('reel-video');
  if (reelVid) {
    var tabs = document.querySelectorAll('.reel-tabs button');
    var nameEl = document.getElementById('reel-name');
    var tcEl = document.getElementById('reel-tc');
    var seg = parseFloat(reelVid.dataset.seg) || 2.5, cur = 0;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    function mark(i) {
      if (i === cur) return;
      tabs[cur].setAttribute('aria-pressed', 'false');
      cur = i;
      tabs[cur].setAttribute('aria-pressed', 'true');
      nameEl.textContent = tabs[cur].textContent;
    }
    function tick() {
      var t = reelVid.currentTime;
      mark(Math.min(tabs.length - 1, Math.floor(t / seg)));
      var f = Math.floor(t * 24), s = Math.floor(f / 24);
      tcEl.textContent = '00:00:' + pad(s) + ':' + pad(f % 24);
    }
    reelVid.addEventListener('timeupdate', tick);
    if (!reduce) (function loop() { tick(); requestAnimationFrame(loop); })();
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        reelVid.currentTime = +t.dataset.i * seg + 0.05;
        tick();
        if (!reduce) reelVid.play();
      });
    });
  }

  // Follow camera reel: the HUD names the mode of the shot on screen.
  var fv = document.getElementById('follow-video');
  var fl = document.getElementById('follow-label');
  if (fv && fl) {
    var labels = fv.dataset.labels.split('|'), fseg = parseFloat(fv.dataset.seg) || 4;
    fv.addEventListener('timeupdate', function () {
      var l = labels[Math.min(labels.length - 1, Math.floor(fv.currentTime / fseg))];
      if (fl.textContent !== l) fl.textContent = l;
    });
  }

  // Before/after wipe.
  var wipe = document.getElementById('wipe');
  if (wipe) {
    var range = wipe.querySelector('input');
    var set = function (v) { wipe.style.setProperty('--split', v + '%'); };
    range.addEventListener('input', function () { set(range.value); });
    set(range.value);

    var data = JSON.parse(document.getElementById('looks-data').textContent);
    var after = document.getElementById('wipe-after');
    var btns = document.querySelectorAll('.look-list button');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var d = data[b.dataset.key];
        btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        after.src = 'img/big-' + b.dataset.key + '.jpg';
        after.alt = 'The test scene with the ' + d.name + ' look';
        document.getElementById('stack-name').textContent = d.name;
        document.getElementById('stack-desc').textContent = d.desc;
        document.getElementById('stack-meta').textContent = d.layers.length + ' effects on the stack';
        var ul = document.getElementById('stack-chips');
        ul.textContent = '';
        d.layers.forEach(function (l) { var li = document.createElement('li'); li.textContent = l; ul.appendChild(li); });
      });
    });

    // A short sweep the first time the wipe comes into view, to show it moves.
    if (!reduce && 'IntersectionObserver' in window) {
      var swept = false;
      new IntersectionObserver(function (en, obs) {
        if (!en[0].isIntersecting || swept) return;
        swept = true; obs.disconnect();
        var t0 = performance.now();
        (function step(t) {
          var k = Math.min((t - t0) / 1600, 1);
          var v = 50 + Math.sin(k * Math.PI * 2) * 30 * (1 - k);
          range.value = v; set(v);
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      }, { threshold: 0.6 }).observe(wipe);
    }
  }

  // Lighting picker.
  var portrait = document.getElementById('portrait');
  if (portrait) {
    var lbtns = document.querySelectorAll('.light-list button');
    lbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        lbtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        portrait.querySelectorAll('img').forEach(function (im) { im.classList.toggle('on', im.dataset.key === b.dataset.key); });
      });
    });
  }

  // Section reveals.
  var rev = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduce) {
    rev.forEach(function (r) { r.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    rev.forEach(function (r) { io.observe(r); });
  }
})();
