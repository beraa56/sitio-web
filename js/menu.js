/* Menú del celular: abre y cierra con el botón de tres rayas */
(function(){
  var h=document.querySelector('header'), b=document.querySelector('.menu-boton');
  if(!h||!b) return;
  function cerrar(){h.classList.remove('menu-abierto');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menú');}
  b.addEventListener('click',function(){
    var abierto=h.classList.toggle('menu-abierto');
    b.setAttribute('aria-expanded',abierto?'true':'false');
    b.setAttribute('aria-label',abierto?'Cerrar menú':'Abrir menú');
    if(abierto){var p=h.querySelector('nav a'); if(p) p.focus({preventScroll:true});}
  });
  /* tocar fuera del menú lo cierra */
  document.addEventListener('click',function(e){if(h.classList.contains('menu-abierto')&&!h.contains(e.target))cerrar();});
  h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',cerrar);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar();});
})();

/* Celular: esconder la barra "Reservar por WhatsApp" mientras se ve la portada */
(function(){
  var heroe=document.querySelector('.heroe'), f=document.querySelector('.flotante');
  if(!heroe||!f||!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function(e){ f.classList.toggle('oculto', e[0].isIntersecting && e[0].intersectionRatio>0.35); },{threshold:[0,0.35,1]}).observe(heroe);
})();
