(function(){
  var root=document.documentElement,$=function(q){return [].slice.call(document.querySelectorAll(q))};
  var az=matchMedia('(prefers-reduced-motion:reduce)').matches,loops=$('video.loop'),vis=new Set();
  function play(v){if(az||v._dur||document.hidden)return;var s=v.dataset[root.lang];if(v.getAttribute('src')!=s)v.src=s;var p=v.play();if(p)p.catch(function(){})}
  function set(l,save){
    root.lang=l;$('.lang button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l==l)});
    loops.forEach(function(v){v.poster=v.dataset['p'+l];v.setAttribute('aria-label',v.dataset['a'+l]);if(v.getAttribute('src')){v.removeAttribute('src');v.load()}if(vis.has(v))play(v)});
    $('video.film').forEach(function(v){v.pause()});
    if(save)try{localStorage.setItem('zx_lang',l)}catch(e){}
  }
  $('.lang button').forEach(function(x){x.addEventListener('click',function(){set(x.dataset.l,true)})});
  set(root.lang=='tr'?'tr':'en');
  // yalnizca gorunen video oynar; dokununca durur
  var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){vis.add(x.target);play(x.target)}else{vis.delete(x.target);x.target.pause()}})},{threshold:.2});
  loops.forEach(function(v){io.observe(v);
    if(!v.closest('a')&&!v.closest('.sabit')){var b=document.createElement('button');b.type='button';b.className='dur';b.setAttribute('aria-label','Pause / play');
      if(az)v._dur=true,b.classList.add('d');
      b.onclick=function(){v._dur=!v._dur;b.classList.toggle('d',!!v._dur);if(v._dur)v.pause();else{var y=az;az=false;play(v);az=y}};v.parentNode.appendChild(b)}});
  document.addEventListener('visibilitychange',function(){vis.forEach(function(v){document.hidden?v.pause():play(v)})});
  // kaydirinca beliren bolumler
  if(!az){root.classList.add('js');var g=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('geldi');g.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});$('.gel').forEach(function(x){g.observe(x)})}
  // sabit telefon: okunan adima gore oyun goruntusu degisir
  var ad=$('.adim'),kat=$('.sabit video');
  if(ad.length){var a=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){ad.forEach(function(y){y.classList.toggle('on',y==x.target)});kat.forEach(function(v,i){var on=i==x.target.dataset.i;v.classList.toggle('on',on);v._dur=!on;if(on&&vis.has(v)){try{v.currentTime=0}catch(q){}play(v)}else v.pause()})}})},{rootMargin:'-45% 0px -45% 0px'});ad.forEach(function(x){a.observe(x)});kat.forEach(function(v,i){v._dur=i>0;if(i)v.pause()})}
  // tema secici
  var ts=document.querySelector('.tema');
  if(ts)$('.secim button').forEach(function(b){b.addEventListener('click',function(){$('.secim button').forEach(function(x){x.setAttribute('aria-pressed',x==b)});ts.style.setProperty('--t',b.dataset.c);$('.tema .phone img').forEach(function(m,i){m.classList.toggle('on',i==b.dataset.t)})})});
  // fragman secici
  var pr=document.querySelector('.perdeler');
  if(pr)$('.sec button').forEach(function(b){b.addEventListener('click',function(){pr.dataset.k=b.dataset.k;$('.sec button').forEach(function(x){x.setAttribute('aria-pressed',x==b)});$('video.film').forEach(function(v){v.pause()});$('.perde').forEach(function(x){x.classList.toggle('on',x.dataset.k==b.dataset.k)})})});
  // ucusan bloklar ve kaydirdikca buyuyen sayi
  var ust=document.querySelector('.top'),uc=document.querySelector('.uc'),bu=document.querySelector('.buyur'),bek=false,px=0,py=0;
  var N=['2','4','8','16','32','64','128','256','512','1024','2048','4096','8192','16K','32K','65K','131K','262K','524K','1M'],son=0;
  function kare(){bek=false;var y=scrollY;ust.classList.toggle('dolu',y>30);if(uc&&!az){uc.style.setProperty('--sy',Math.min(y,1200)+'px');uc.style.setProperty('--px',px);uc.style.setProperty('--py',py)}
    if(bu){var o=Math.min(1,y/Math.max(1,root.scrollHeight-innerHeight)),i=Math.round(o*(N.length-1));bu.classList.toggle('var',y>300);if(i!=son){son=i;bu.firstChild.textContent=N[i];bu.style.setProperty('--h',(150+i*37)%360);if(!az)bu.animate([{transform:'scale(1.22,.86)'},{transform:'scale(1)'}],{duration:260,easing:'cubic-bezier(.2,1.4,.4,1)'})}}}
  function iste(){if(!bek){bek=true;requestAnimationFrame(kare)}}
  addEventListener('scroll',iste,{passive:true});addEventListener('resize',iste);
  if(uc&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',function(e){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;iste()},{passive:true});
  kare();
})();
