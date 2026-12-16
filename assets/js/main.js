(function(){
  var f=document.getElementById('bookForm');
  if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(n){var el=f.elements[n];return el?el.value.trim():'';};
    var err=document.getElementById('formErr');
    if(!v('name')||!v('vehicle')||!v('service')||!v('day')){err.hidden=false;return;}
    err.hidden=true;
    var lines=['Booking request for Elegant Customs','Name: '+v('name'),'Vehicle: '+v('vehicle'),'Service: '+v('service'),'Preferred day: '+v('day')];
    var isiOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    window.location.href='sms:+15028277066'+(isiOS?'&':'?')+'body='+encodeURIComponent(lines.join('\n'));
  });
})();
