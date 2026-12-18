
(function(){
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header: transparan di beranda, solid setelah scroll */
  var hdr = document.querySelector('header.site');
  function onScroll(){ if(hdr && hdr.classList.contains('over-hero')){ hdr.classList.toggle('scrolled', window.scrollY > 60); } }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* hero slider: crossfade otomatis, tanpa tombol navigasi */
  var slides = document.querySelectorAll('.slide');
  var bars = document.querySelectorAll('.progress span');
  if(slides.length){
    var idx = 0;
    var show = function(k){
      slides.forEach(function(s,j){ s.classList.toggle('is-active', j===k); s.setAttribute('aria-hidden', j!==k ? 'true' : 'false'); });
      bars.forEach(function(b,j){ b.classList.toggle('is-on', j===k); });
    };
    show(0);
    if(!reduce){
      /* restart progress bar animation setiap pergantian */
      setInterval(function(){ idx = (idx+1) % slides.length; show(idx); }, 6000);
    }
  }

  /* reveal saat masuk viewport (satu kali) */
  var rv = document.querySelectorAll('.reveal');
  if(reduce || !('IntersectionObserver' in window)){
    rv.forEach(function(e){ e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});
    rv.forEach(function(e){ io.observe(e); });
  }

  /* menu mobile */
  var t = document.querySelector('.menu-btn'), n = document.getElementById('nav');
  if(t && n){
    t.addEventListener('click', function(){
      var open = n.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* lightbox: klik, tombol, panah keyboard, Escape (native dialog) */
  var lb = document.getElementById('lb');
  if(lb){
    var big = lb.querySelector('img'), cnt = lb.querySelector('.lb-count');
    var items = [], k = 0, lastFocus = null;
    var render = function(){
      var el = items[k];
      big.src = el.getAttribute('data-lb');
      big.alt = el.getAttribute('data-alt') || '';
      cnt.textContent = (k+1) + ' / ' + items.length;
    };
    var step = function(d){ k = (k + d + items.length) % items.length; render(); };
    document.querySelectorAll('[data-lb]').forEach(function(b){
      b.addEventListener('click', function(){
        lastFocus = b;
        var group = b.closest('[data-group]');
        items = Array.prototype.slice.call(group ? group.querySelectorAll('[data-lb]') : [b]);
        k = items.indexOf(b);
        render();
        lb.showModal();
      });
    });
    lb.querySelector('.lb-close').addEventListener('click', function(){ lb.close(); });
    lb.querySelector('.lb-prev').addEventListener('click', function(){ step(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function(){ step(1); });
    lb.addEventListener('click', function(e){ if(e.target === lb){ lb.close(); } });
    lb.addEventListener('keydown', function(e){
      if(e.key === 'ArrowLeft'){ step(-1); }
      if(e.key === 'ArrowRight'){ step(1); }
    });
    lb.addEventListener('close', function(){ if(lastFocus){ lastFocus.focus(); } });
  }

  /* formulir kontak: buka WhatsApp dengan pesan terisi */
  var f = document.getElementById('kontak-form');
  if(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var d = new FormData(f);
      var msg = 'Halo Neri Organizer, saya ' + d.get('nama') + '. Jenis acara: ' + d.get('jenis') +
                '. Perkiraan tanggal: ' + (d.get('tanggal') || 'belum ditentukan') + '. ' + (d.get('pesan') || '');
      window.open('https://wa.me/6287853854025?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }
})();
