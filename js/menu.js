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
