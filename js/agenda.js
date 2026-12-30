/* =========================================================
   AGENDA: muestra las próximas fechas libres.
   Lee las fechas desde la planilla de Google "Fechas disponibles · sitio web".
   Si la planilla no se puede leer, usa las fechas de js/fechas.js.
   ========================================================= */
(function(){
  var PLANILLA='https://docs.google.com/spreadsheets/d/1wrJBY4mCTX7fvqty3mZZ4tx37go0elq8vZ8fM-wUTow/gviz/tq?tqx=out:csv';
  var dias=['dom','lun','mar','mié','jue','vie','sáb'];
  var meses=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var contenedores=document.querySelectorAll('.agenda-fechas');
  if(!contenedores.length) return;

  function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

  /* Acepta 2027-01-08, 08-01-2027 o 8/1/2027 (día/mes/año) */
  function leerFecha(t){
    t=String(t||'').trim(); var p=t.split(/[-\/.]/).map(function(n){return parseInt(n,10);});
    if(p.length!==3||p.some(isNaN)) return null;
    var d=p[0]>31?new Date(p[0],p[1]-1,p[2]):new Date(p[2]<100?2000+p[2]:p[2],p[1]-1,p[0]);
    return isNaN(d)?null:d;
  }

  function leerCSV(txt){
    var filas=[],fila=[],campo='',comillas=false;
    for(var i=0;i<txt.length;i++){
      var c=txt[i];
      if(comillas){ if(c==='"'){ if(txt[i+1]==='"'){campo+='"';i++;} else comillas=false; } else campo+=c; }
      else if(c==='"') comillas=true;
      else if(c===','){ fila.push(campo); campo=''; }
      else if(c==='\n'||c==='\r'){ if(c==='\r'&&txt[i+1]==='\n') i++; fila.push(campo); filas.push(fila); fila=[]; campo=''; }
      else campo+=c;
    }
    if(campo||fila.length){ fila.push(campo); filas.push(fila); }
    return filas;
  }

  function dibujar(datos){
    var hoy=new Date(); hoy.setHours(0,0,0,0);
    var todas=datos.filter(function(x){return x.d&&x.d>=hoy;}).sort(function(a,b){return a.d-b.d;});
    contenedores.forEach(function(cont){
      var solo=cont.getAttribute('data-lugar');
      var lista=solo?todas.filter(function(x){return x.lugar===solo;}):todas.filter(function(x){return x.lugar!=='Caballos';});
      var libres=lista.filter(function(x){return !x.ocupada;}).length;
      if(!lista.length){
        cont.innerHTML='<p class="agenda-vacia">Escríbeme y te cuento las fechas libres de este mes.</p>';
        var t=cont.closest('.agenda'); if(t){var q=t.querySelector('.agenda-txt p'); if(q) q.textContent='Trabajo con pocas familias al mes, así que conviene reservar con tiempo.';}
        return;
      }
      var aviso=libres?'':'<p class="agenda-vacia">Estas fechas ya están reservadas. Escríbeme y te cuento las próximas.</p>';
      var grupos={},orden=[];
      lista.forEach(function(x){ if(!grupos[x.lugar]){grupos[x.lugar]=[];orden.push(x.lugar);} grupos[x.lugar].push(x); });
      orden.sort(function(a,b){return (a==='Santiago'?-1:0)-(b==='Santiago'?-1:0);});
      cont.innerHTML=aviso+orden.map(function(l){
        var chips=grupos[l].map(function(x){
          return '<span class="fecha'+(x.ocupada?' ocupada':'')+'"'+(x.ocupada?' title="Reservada"':'')+'><small>'+dias[x.d.getDay()]+'</small><b>'+x.d.getDate()+'</b><small>'+meses[x.d.getMonth()]+(x.d.getFullYear()!==hoy.getFullYear()?' '+x.d.getFullYear():'')+'</small>'+(x.ocupada?'<em>Reservada</em>':(x.hora?'<em>'+esc(x.hora)+'</em>':''))+'</span>';
        }).join('');
        var titulo=solo?'':'<p class="lugar">'+esc(l)+(l==='Santiago'?'':' <span class="lugar-nota">· fuera de Santiago</span>')+'</p>';
        return '<div class="agenda-grupo">'+titulo+'<div class="agenda-chips">'+chips+'</div></div>';
      }).join('');
    });
  }

  function respaldo(){
    dibujar((window.FECHAS_DISPONIBLES||[]).map(function(x){
      if(typeof x==='string') x={fecha:x};
      return {d:leerFecha(x.fecha),hora:x.hora||'',lugar:x.lugar||'Santiago',ocupada:!!x.ocupada};
    }));
  }

  /* Primero se muestran las fechas de respaldo; si la planilla responde, se reemplazan */
  respaldo();
  if(!window.fetch) return;
  var ctrl=window.AbortController?new AbortController():null;
  if(ctrl) setTimeout(function(){ctrl.abort();},6000);
  fetch(PLANILLA,{cache:'no-store',signal:ctrl?ctrl.signal:undefined})
    .then(function(r){ if(!r.ok) throw 0; return r.text(); })
    .then(function(txt){
      if(/^\s*</.test(txt)) throw 0;               /* respuesta HTML = planilla no publicada */
      var filas=leerCSV(txt); if(filas.length<2) throw 0;
      var cab=filas[0].map(function(h){return h.trim().toLowerCase();});
      var iF=cab.indexOf('fecha'),iH=cab.indexOf('hora'),iL=cab.indexOf('lugar'),iE=cab.indexOf('estado');
      if(iF<0) throw 0;
      var datos=filas.slice(1).map(function(f){
        return {d:leerFecha(f[iF]),hora:iH>=0?(f[iH]||'').trim():'',lugar:iL>=0&&(f[iL]||'').trim()?f[iL].trim():'Santiago',ocupada:iE>=0&&/ocupad|reservad/i.test(f[iE]||'')};
      }).filter(function(x){return x.d;});
      dibujar(datos);
    })
    .catch(function(){ /* se quedan las fechas de respaldo */ });
})();
