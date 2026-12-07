(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* four-step visit walker: click or arrow keys, no autoplay */
  var steps=$$('.step'), cards=$$('.card'), prev=$('#prev'), next=$('#next'), counter=$('#counter');
  var ar=['١','٢','٣','٤'];
  var i=0;
  function show(n,focus){
    n=Math.max(0,Math.min(steps.length-1,n));
    i=n;
    steps.forEach(function(s,j){
      s.classList.toggle('is-on',j===n);
      s.setAttribute('aria-selected',j===n?'true':'false');
      s.tabIndex=j===n?0:-1;
    });
    cards.forEach(function(c,j){ c.classList.toggle('is-on',j===n); });
    counter.textContent='الخطوة '+ar[n]+' من '+ar[steps.length-1];
    prev.disabled = n===0;
    next.disabled = n===steps.length-1;
    if(focus) steps[n].focus();
  }
  steps.forEach(function(s,j){
    s.tabIndex=j===0?0:-1;
    s.addEventListener('click',function(){show(j,false)});
    s.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowLeft'||e.key==='ArrowDown')n=(j+1)%steps.length;
      else if(e.key==='ArrowRight'||e.key==='ArrowUp')n=(j-1+steps.length)%steps.length;
      else if(e.key==='Home')n=0; else if(e.key==='End')n=steps.length-1;
      if(n!==null){e.preventDefault();show(n,true)}
    });
  });
  prev.addEventListener('click',function(){show(i-1,false)});
  next.addEventListener('click',function(){show(i+1,false)});
  show(0,false);

  /* soft reveals */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.tile,.cl__c,.head,.strip__in,.hero__fig').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
