/* =========================================================
   EFECTOS
   1. Visor: al tocar una foto de galería se abre en grande.
   2. Aparición suave de las fotos de galería al bajar por la página
      (el texto se ve siempre: solo las fotos aparecen).
   Si la persona tiene activado "reducir movimiento", no hay animaciones.
   ========================================================= */
(function(){
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. VISOR DE FOTOS ---------- */
  var fotos = Array.prototype.slice.call(document.querySelectorAll('.mosaico img, .mosaico-fotos img, .grilla img'));
  if (fotos.length) {
    var visor = document.createElement('div');
    visor.className = 'visor';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', 'Foto ampliada');
    visor.innerHTML =
      '<button class="visor-cerrar" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button class="visor-flecha visor-ant" type="button" aria-label="Foto anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="visor-flecha visor-sig" type="button" aria-label="Foto siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
    document.body.appendChild(visor);
    var img = visor.querySelector('img'), pie = visor.querySelector('figcaption');
    var actual = 0, antesFoco = null;
    /* mientras el visor está abierto, el resto de la página no recibe el foco */
    function fondo(bloq) {
      document.querySelectorAll('body > header, body > main, body > footer, body > .flotante').forEach(function (el) {
        if (bloq) el.setAttribute('inert', ''); else el.removeAttribute('inert');
      });
    }

    function mostrar(i) {
      actual = (i + fotos.length) % fotos.length;
      var f = fotos[actual];
      img.src = f.currentSrc || f.src;
      img.alt = f.alt || '';
      pie.textContent = (actual + 1) + ' / ' + fotos.length;
    }
    function abrir(i) {
      antesFoco = document.activeElement;
      mostrar(i);
      visor.classList.add('abierto');
      document.body.classList.add('visor-abierto');
      document.documentElement.style.overflow = 'hidden';
      fondo(true);
      visor.querySelector('.visor-cerrar').focus();
    }
    function cerrar() {
      visor.classList.remove('abierto');
      document.body.classList.remove('visor-abierto');
      document.documentElement.style.overflow = '';
      fondo(false);
      if (antesFoco) antesFoco.focus();
    }

    fotos.forEach(function (f, i) {
      f.classList.add('ampliable');
      f.setAttribute('tabindex', '0');
      f.setAttribute('role', 'button');
      f.addEventListener('click', function () { abrir(i); });
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(i); } });
    });
    visor.querySelector('.visor-cerrar').addEventListener('click', cerrar);
    visor.querySelector('.visor-ant').addEventListener('click', function () { mostrar(actual - 1); });
    visor.querySelector('.visor-sig').addEventListener('click', function () { mostrar(actual + 1); });
    visor.addEventListener('click', function (e) { if (e.target === visor || e.target.tagName === 'FIGURE') cerrar(); });
    document.addEventListener('keydown', function (e) {
      if (!visor.classList.contains('abierto')) return;
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowLeft') mostrar(actual - 1);
      if (e.key === 'ArrowRight') mostrar(actual + 1);
    });
    /* deslizar con el dedo en el celular */
    var x0 = null;
    visor.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) mostrar(actual + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- 2. APARICIÓN SUAVE AL BAJAR ---------- */
  if (quieto || !('IntersectionObserver' in window)) return;
  var piezas = document.querySelectorAll(
    '.mosaico .fila, .mosaico > img, .grilla > img'
  );
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  piezas.forEach(function (p, i) {
    /* lo que ya está en pantalla al cargar no se anima */
    if (p.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    p.classList.add('aparece');
    if (p.parentNode.classList.contains('grilla')) p.style.transitionDelay = (Array.prototype.indexOf.call(p.parentNode.children, p) * 80) + 'ms';
    obs.observe(p);
  });
})();
