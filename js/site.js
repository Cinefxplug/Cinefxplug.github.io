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

  // Hero reel: cycles looks, tabs jump to one.
  var reel = document.getElementById('reel');
  if (reel) {
    var imgs = reel.querySelectorAll('img');
    var tabs = document.querySelectorAll('.reel-tabs button');
    var nameEl = document.getElementById('reel-name');
    var tcEl = document.getElementById('reel-tc');
    var cur = 0, timer = null, start = Date.now();
    function show(i) {
      imgs[cur].classList.remove('on');
      tabs[cur].setAttribute('aria-pressed', 'false');
      cur = i;
      imgs[cur].classList.add('on');
      tabs[cur].setAttribute('aria-pressed', 'true');
      nameEl.textContent = imgs[cur].dataset.name;
    }
    function play() {
      clearInterval(timer);
      if (!reduce) timer = setInterval(function () { show((cur + 1) % imgs.length); }, 2600);
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { show(+t.dataset.i); play(); });
    });
    play();
    if (!reduce) {
      setInterval(function () {
        var f = Math.floor((Date.now() - start) / (1000 / 24));
        var s = Math.floor(f / 24), p = function (n) { return (n < 10 ? '0' : '') + n; };
        tcEl.textContent = '00:' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) + ':' + p(f % 24);
      }, 1000 / 24);
    }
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
