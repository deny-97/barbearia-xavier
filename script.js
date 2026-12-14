(function(){
  var head=document.querySelector('.head'), bar=document.getElementById('bar'), hero=document.querySelector('.hero');
  function onScroll(){
    var y=window.scrollY||0;
    head.classList.toggle('solid', y>40);
    var hh=hero?hero.offsetHeight:600;
    if(bar) bar.classList.toggle('on', y>hh*0.6);
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el)});
  } else { els.forEach(function(el){el.classList.add('in')}); }
  try{
    var d=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'America/Sao_Paulo'}).format(new Date());
    var map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    var row=document.querySelector('.hours tr[data-d="'+map[d]+'"]'); if(row) row.classList.add('today');
  }catch(e){}
})();
