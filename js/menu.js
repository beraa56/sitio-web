/* Menú del celular: abre y cierra con el botón de tres rayas */
(function(){
  var h=document.querySelector('header'), b=document.querySelector('.menu-boton');
  if(!h||!b) return;
  function cerrar(){h.classList.remove('menu-abierto');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menú');}
  b.addEventListener('click',function(){
    var abierto=h.classList.toggle('menu-abierto');
    b.setAttribute('aria-expanded',abierto?'true':'false');
    b.setAttribute('aria-label',abierto?'Cerrar menú':'Abrir menú');
  });
  h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',cerrar);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar();});
})();

/* Celular: esconder la barra "Reservar por WhatsApp" mientras se ve la portada */
(function(){
  var heroe=document.querySelector('.heroe'), f=document.querySelector('.flotante');
  if(!heroe||!f||!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function(e){ f.classList.toggle('oculto', e[0].isIntersecting && e[0].intersectionRatio>0.35); },{threshold:[0,0.35,1]}).observe(heroe);
})();
