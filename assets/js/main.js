(function(){
  var f=document.getElementById('bookForm');
  if(!f) return;
  // tapping a selected chip again clears it (optional choices)
  f.querySelectorAll('.chip input[type=radio]').forEach(function(r){
    r.addEventListener('click',function(){
      if(r.dataset.was==='1'){r.checked=false;r.dataset.was='0';}
      f.querySelectorAll('input[name="'+r.name+'"]').forEach(function(o){o.dataset.was=o.checked?'1':'0';});
    });
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(n){var el=f.elements[n];return el&&el.value?String(el.value).trim():'';};
    var pick=function(n){var c=f.querySelector('input[name="'+n+'"]:checked');return c?c.value:'';};
    var err=document.getElementById('formErr');
    if(!pick('service')||!v('vehicle')||!v('name')||!v('phone')){err.hidden=false;return;}
    err.hidden=true;
    var lines=['Appointment request - Elegant Customs','','Name: '+v('name'),'Phone: '+v('phone'),'Vehicle: '+v('vehicle'),'Service: '+pick('service')];
    if(pick('coverage')) lines.push('Tint coverage: '+pick('coverage'));
    if(pick('shade')) lines.push('Shade: '+pick('shade'));
    var when=[v('day'),pick('time')].filter(Boolean).join(', ');
    if(when) lines.push('Preferred: '+when);
    if(v('notes')) lines.push('Notes: '+v('notes'));
    var isiOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    window.location.href='sms:+15028277066'+(isiOS?'&':'?')+'body='+encodeURIComponent(lines.join('\n'));
  });
})();
