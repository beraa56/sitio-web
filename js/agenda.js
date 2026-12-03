(function(){
  var hoy=new Date(); hoy.setHours(0,0,0,0);
  var dias=['dom','lun','mar','mié','jue','vie','sáb'];
  var meses=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var todas=(window.FECHAS_DISPONIBLES||[]).map(function(x){
      if(typeof x==='string') x={fecha:x};
      var p=(x.fecha||'').split('-'); return {d:new Date(+p[0],+p[1]-1,+p[2]),hora:x.hora||'',lugar:x.lugar||'Santiago'};
    }).filter(function(x){return !isNaN(x.d)&&x.d>=hoy;}).sort(function(a,b){return a.d-b.d;});
  document.querySelectorAll('.agenda-fechas').forEach(function(cont){
    var solo=cont.getAttribute('data-lugar');
    var lista=solo?todas.filter(function(x){return x.lugar===solo;}):todas.filter(function(x){return x.lugar!=='Caballos';});
    if(!lista.length){
      cont.innerHTML='<p class="agenda-vacia">Escríbeme y te cuento las fechas libres de este mes.</p>';
      var t=cont.closest('.agenda'); if(t){var q=t.querySelector('.agenda-txt p'); if(q) q.textContent='Trabajo con pocas familias al mes, así que conviene reservar con tiempo.';}
      return;
    }
    var grupos={},orden=[];
    lista.forEach(function(x){ if(!grupos[x.lugar]){grupos[x.lugar]=[];orden.push(x.lugar);} grupos[x.lugar].push(x); });
    orden.sort(function(a,b){return (a==='Santiago'?-1:0)-(b==='Santiago'?-1:0);});
    cont.innerHTML=orden.map(function(l){
      var chips=grupos[l].map(function(x){
        return '<span class="fecha"><small>'+dias[x.d.getDay()]+'</small><b>'+x.d.getDate()+'</b><small>'+meses[x.d.getMonth()]+'</small>'+(x.hora?'<em>'+x.hora+'</em>':'')+'</span>';
      }).join('');
      var titulo=solo?'':'<p class="lugar">'+l+(l==='Santiago'?'':' <span class="lugar-nota">· fuera de Santiago</span>')+'</p>';
      return '<div class="agenda-grupo">'+titulo+'<div class="agenda-chips">'+chips+'</div></div>';
    }).join('');
  });
})();
