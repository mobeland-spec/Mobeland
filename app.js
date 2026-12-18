
var v=document.getElementById('v'),intro=document.getElementById('intro'),tap=document.getElementById('tap'),skip=document.getElementById('skip');
function end(){intro.classList.add('off');try{sessionStorage.setItem('seen','1')}catch(e){}}
function play(){tap.hidden=true;skip.hidden=false;v.muted=false;v.play().catch(function(){v.muted=true;v.play().catch(end)})}
var tabs=document.querySelectorAll('#nav a');tabs.forEach(function(a){a.onclick=function(){tabs.forEach(function(x){x.classList.remove('on')});a.classList.add('on')}});tap.onclick=play;var T={fr:['🇫🇷','Rechercher un produit…','Filtres','Catégories','Contact','Panier'],en:['🇬🇧','Search a product…','Filters','Categories','Contact','Cart'],nl:['🇳🇱','Zoek een product…','Filters','Categorieën','Contact','Winkelmand'],es:['🇪🇸','Buscar un producto…','Filtros','Categorías','Contacto','Carrito'],de:['🇩🇪','Produkt suchen…','Filter','Kategorien','Kontakt','Warenkorb']};var lb=document.getElementById('lb'),ll=document.getElementById('ll');lb.onclick=function(){ll.hidden=!ll.hidden};ll.querySelectorAll('li').forEach(function(li){li.onclick=function(){var t=T[li.dataset.l];lb.innerHTML='<i class="fl '+li.dataset.l+'"></i>▾';document.getElementById('q').placeholder=t[1];['f','c','t','p'].forEach(function(k,i){document.querySelector('[data-k='+k+']').textContent=t[i+2]});document.documentElement.lang=li.dataset.l;ll.hidden=true}});skip.onclick=end;
var cart={},cur=0,mode='p',sheet=document.getElementById('sheet'),back=document.getElementById('back'),grid=document.getElementById('grid');
var bd=document.createElement('em');bd.id='bdg';bd.hidden=true;tabs[3].appendChild(bd);
var q='',cat='all',sort=0;
function render(){var L=P.map(function(p,i){return {p:p,i:i}}).filter(function(x){return (cat=='all'||x.p.cat==cat)&&x.p.nom.toLowerCase().indexOf(q)>-1});if(sort)L.sort(function(a,b){return sort*(a.p.opts[0][1]-b.p.opts[0][1])});grid.innerHTML=L.length?L.map(function(x){var p=x.p,i=x.i;return '<div class="card" data-i="'+i+'"><div class="pic" style="--c:'+p.c+'"'+(p.vid?' data-v="'+p.vid+'"':'')+'>'+'<span>Image à venir</span>'+(p.img?'<img alt="" src="'+p.img+'" onerror="this.remove()">':'')+(p.vid?'<i class="pb">▶</i>':'')+'</div><b>'+p.nom+'</b><div class="pl">'+p.opts.map(function(o){return '<span>'+o[0]+'</span><em>'+o[1]+'€</em>'}).join('')+'</div></div>'}).join(''):'<p class="vide" style="grid-column:1/-1">Aucun produit.</p>'}
render();document.getElementById('q').oninput=function(){q=this.value.toLowerCase().trim();render()};
function cpy(t){try{navigator.clipboard.writeText(t).catch(function(){cpy2(t)})}catch(e){cpy2(t)}}
function cpy2(t){try{var x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();document.execCommand('copy');x.remove()}catch(e){}}
function order(){var t=0,L=[];for(var key in cart){if(!cart[key])continue;var a=key.split('|'),p=P.filter(function(x){return x.id==a[0]})[0],o=p.opts[a[1]];t+=o[1]*cart[key];L.push(cart[key]+' x '+p.nom+' – '+o[0]+' ('+o[1]*cart[key]+'€)')}var m='Bonjour, je souhaite commander :\n'+L.join('\n')+'\nTotal : '+t+'€';if(CONTACT.telegram){window.lastMsg=m;cpy(m);var u='https://t.me/'+CONTACT.telegram+'?text='+encodeURIComponent(m);sheet.innerHTML='<h2>Commande</h2><div class="msg">'+m+'</div><p class="vide">Telegram va s\'ouvrir avec ton message déjà écrit : appuie sur Envoyer. S\'il est vide, colle le message (il est copié).</p><a class="cta" href="'+u+'" target="_blank" rel="noopener">Ouvrir Telegram</a><button class="cta" id="cp">Copier le message</button><button class="cta" id="cl">Fermer</button>';try{window.open(u,'_blank')}catch(e){}return}if(CONTACT.whatsapp){window.open('https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(m),'_blank');return}try{navigator.clipboard.writeText(m)}catch(e){}sheet.innerHTML='<h2>Commande</h2><div class="msg">'+m+'</div><p class="vide">Message copié. Envoie-le pour passer commande.</p><button class="cta" id="cl">Fermer</button>'}
grid.onclick=function(e){var c=e.target.closest('.card');if(!c)return;var pc=e.target.closest('.pic');if(pc&&pc.dataset.v){openVid(pc.dataset.v,P[+c.dataset.i].nom);return}cur=+c.dataset.i;mode='p';draw()};
function nb(){var n=0;for(var k in cart)n+=cart[k];return n}
function row(l,pr,key){return '<div class="row"><span class="l">'+l+'</span><b>'+pr+'€</b><div class="st"><button data-a="-1" data-k="'+key+'">−</button><span>'+(cart[key]||0)+'</span><button data-a="1" data-k="'+key+'">+</button></div></div>'}
function draw(){var h='';
if(mode=='f'){h='<h2>Filtres</h2><p class="vide">Trier par prix</p><div class="chips">'+[['Par défaut',0],['Prix croissant',1],['Prix décroissant',-1]].map(function(s){return '<button class="chip'+(sort==s[1]?' on':'')+'" data-s="'+s[1]+'">'+s[0]+'</button>'}).join('')+'</div><button class="cta" id="cl">Fermer</button>'}
else if(mode=='k'){h='<h2>Catégories</h2><div class="chips">'+[['Tous','all'],['Packs','packs'],['Petits packs','petits']].map(function(s){return '<button class="chip'+(cat==s[1]?' on':'')+'" data-ct="'+s[1]+'">'+s[0]+'</button>'}).join('')+'</div>'}
else if(mode=='t'){h='<h2>Contact</h2>'+(CONTACT.whatsapp?'<a class="cta" href="https://wa.me/'+CONTACT.whatsapp+'" target="_blank">WhatsApp</a>':'')+(CONTACT.telegram?'<a class="cta" href="https://t.me/'+CONTACT.telegram+'" target="_blank">Telegram</a>':'')+(CONTACT.whatsapp||CONTACT.telegram?'':'<p class="vide">Contact bientôt disponible.</p>')+'<button class="cta" id="cl">Fermer</button>'}
else if(mode=='p'){var p=P[cur];h='<h2>'+p.nom+'</h2>'+p.opts.map(function(o,k){return row(o[0],o[1],p.id+'|'+k)}).join('')+'<button class="cta" id="cl">Fermer</button>'}
else{var t=0;for(var key in cart){if(!cart[key])continue;var a=key.split('|'),p2=P.filter(function(x){return x.id==a[0]})[0],o=p2.opts[a[1]];t+=o[1]*cart[key];h+=row(p2.nom+' – '+o[0],o[1]*cart[key],key)}
h='<h2>Panier</h2>'+(t?h+'<div class="tot"><span>Total</span><b>'+t+'€</b></div><button class="cta" id="ord">Commander</button>':'<p class="vide">Ton panier est vide.</p>')+'<button class="cta" id="cl">Fermer</button>'}
sheet.innerHTML=h;sheet.hidden=back.hidden=false;bd.textContent=nb()||'';bd.hidden=!nb()}
function closeSheet(){sheet.hidden=back.hidden=true}
sheet.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.id=='cl'){closeSheet();return}if(b.dataset.s!==undefined){sort=+b.dataset.s;render();draw();return}if(b.dataset.ct){cat=b.dataset.ct;render();closeSheet();return}if(b.id=='ord'){order();return}if(b.id=='cp'){cpy(window.lastMsg||'');b.textContent='Copié ✓';return}var k=b.dataset.k;cart[k]=Math.max(0,(cart[k]||0)+ +b.dataset.a);draw()};
back.onclick=closeSheet;
tabs.forEach(function(a,i){a.addEventListener('click',function(){mode=['f','k','t','c'][i];draw()})});
v.onended=end;v.onerror=end;

/* ===== Lecteur vidéo produit ===== */
var vm=document.createElement('div');vm.id='vm';vm.hidden=true;vm.innerHTML='<button id="vx" aria-label="Fermer">✕</button><div id="vt"></div><video id="vp" controls playsinline></video><p id="ve" hidden>Vidéo bientôt disponible.</p>';document.body.appendChild(vm);
var vp=document.getElementById('vp'),ve=document.getElementById('ve'),vt=document.getElementById('vt'),vHeld=false;
function openVid(src,title){vt.textContent=title||'';ve.hidden=true;vp.hidden=false;vm.hidden=false;
var m=window.menezMusic;if(m&&!m.paused){m.pause();vHeld=true;window.menezHold=true}
vp.src=src;vp.muted=false;var r=vp.play();if(r&&r.catch)r.catch(function(){})}
function closeVid(){vp.pause();vp.removeAttribute('src');vp.load();vm.hidden=true;window.menezHold=false;
if(vHeld){vHeld=false;var m=window.menezMusic;if(m)m.play().catch(function(){})}}
vp.onerror=function(){if(vp.getAttribute('src')){vp.hidden=true;ve.hidden=false}};
document.getElementById('vx').onclick=closeVid;
vm.onclick=function(e){if(e.target===vm)closeVid()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!vm.hidden)closeVid()});
