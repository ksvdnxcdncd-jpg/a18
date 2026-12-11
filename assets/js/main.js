(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var H=[['Basil',['Tomato','Mozzarella','Pasta','Peach','Courgette','Strawberry'],'Add at the end or raw','Tear over sliced tomatoes with olive oil and flaky salt.','#4E8A46'],['Parsley',['Fish','Potatoes','Garlic','Lemon','Beans','Eggs'],'Raw or at the end','Chop with lemon zest and garlic for a quick gremolata.','#6DA44E'],['Mint',['Peas','Lamb','Yoghurt','Watermelon','Cucumber','Chocolate'],'Raw','Stir into Greek yoghurt with cucumber for a cool dip.','#7BC47F'],['Coriander',['Lime','Chilli','Avocado','Rice','Coconut','Prawns'],'Raw, at the very end','Fold through rice with lime juice and spring onion.','#5E9A48'],['Rosemary',['Lamb','Potatoes','Garlic','Bread','Chicken','Lemon'],'Early, long cooking','Roast potatoes with whole sprigs and garlic cloves.','#3E6B45'],['Thyme',['Mushrooms','Chicken','Onions','Tomatoes','Beef','Honey'],'Early to midway','Strip leaves into mushrooms sizzling in butter.','#7A8F55'],['Dill',['Salmon','Cucumber','Eggs','Potatoes','Yoghurt','Beetroot'],'Raw or at the end','Mix into a creamy potato salad with mustard.','#8FBF6A'],['Oregano',['Tomato','Feta','Lamb','Olives','Peppers','Pizza'],'Dried early, fresh late','Scatter over feta and olives with lemon.','#6B8A3E']];var cur=0,rot=0;
function pw(){var h=H[cur],g='',n=h[1].length;for(var i=0;i<n;i++){var a0=i/n*2*Math.PI-Math.PI/2,a1=(i+1)/n*2*Math.PI-Math.PI/2,x0=150+140*Math.cos(a0),y0=150+140*Math.sin(a0),x1=150+140*Math.cos(a1),y1=150+140*Math.sin(a1),am=(a0+a1)/2;
 g+='<path d="M150 150L'+x0.toFixed(1)+' '+y0.toFixed(1)+'A140 140 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+'z" fill="'+(i%2?h[4]:'#F7F4EA')+'" stroke="#2E5B34" stroke-width="2"/><text x="'+(150+95*Math.cos(am)).toFixed(1)+'" y="'+(150+95*Math.sin(am)+5).toFixed(1)+'" text-anchor="middle" font-size="14" font-family="sans-serif" font-weight="700" fill="'+(i%2?'#fff':'#2E5B34')+'">'+h[1][i]+'</text>';}
 $('pw-svg').innerHTML=g;rot+=360;$('pw-svg').style.transform='rotate('+rot+'deg)';$('pw-c').textContent=h[0];$('pw-w').textContent=h[2];$('pw-t').textContent='Try tonight: '+h[3];}
[].slice.call(document.querySelectorAll('#pw-h button')).forEach(function(b){b.addEventListener('click',function(){cur=+b.dataset.v;[].slice.call(document.querySelectorAll('#pw-h button')).forEach(function(x){x.classList.toggle('on',x===b);});pw();});});if($('pw-svg')){rot=-360;pw();}
var SC=[{it:[['basil leaves',15,'g'],['pine nuts',8,'g'],['hard grating cheese',12,'g'],['garlic',.25,'clove'],['olive oil',25,'ml']],col:'#4E8A46',tip:'Pulse the nuts and garlic first, then the leaves; stream in oil and stir in the cheese by hand.'},{it:[['parsley',10,'g'],['mint and basil',5,'g'],['capers',1,'tsp'],['mustard',.5,'tsp'],['olive oil',25,'ml'],['lemon juice',1,'tsp']],col:'#5E9A48',tip:'Chop by hand for texture; add the oil last and season boldly.'},{it:[['parsley',10,'g'],['oregano',1,'tsp'],['garlic',.5,'clove'],['lemon juice',1,'tbsp'],['olive oil',25,'ml'],['chilli flakes',.25,'tsp']],col:'#6B8A3E',tip:'Let it sit for 20 minutes so the garlic and herbs mellow together.'},{it:[['parsley',6,'g'],['lemon zest',.5,'lemon'],['garlic',.25,'clove']],col:'#8FBF6A',tip:'Chop everything together finely and scatter over braises just before serving.'},{it:[['Greek yoghurt',60,'g'],['mint or dill',4,'g'],['cucumber',30,'g'],['lemon juice',.5,'tsp']],col:'#C9E2B0',tip:'Grate and squeeze the cucumber dry so the sauce stays thick.'}];
var S=0;function fm(x){return x>=10?Math.round(x):Math.round(x*4)/4;}
function sc(){var n=+$('sc-n').value,s=SC[S];$('sc-nv').textContent=n;$('sc-l').innerHTML=s.it.map(function(x,i){var q=fm(x[1]*n);return '<li style="animation-delay:'+(i*50)+'ms"><b>'+q+' '+x[2]+(x[2]==='clove'&&q>1?'s':'')+'</b> '+x[0]+'</li>';}).join('');
 $('sc-j').style.height=Math.min(92,24+n*6)+'%';$('sc-j').style.background='linear-gradient('+s.col+',#2E5B34)';$('sc-x').textContent=s.tip+(n>6?' For a big batch, blend in two rounds.':'');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('sc-n')){$('sc-n').addEventListener('input',sc);grp('sc-s',function(v){S=+v;},sc);sc();}
})();
