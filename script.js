
let panier=[],sel={};
document.querySelectorAll('.card').forEach(card=>{
  card.querySelectorAll('.packs button').forEach(b=>b.onclick=()=>{card.querySelectorAll('.packs button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel[card.dataset.nom]={txt:b.dataset.p,prix:+b.dataset.prix};});
  card.querySelector('.add').onclick=()=>{let s=sel[card.dataset.nom]||{txt:card.querySelector('.packs button').dataset.p,prix:+card.querySelector('.packs button').dataset.prix};panier.push({nom:card.dataset.nom,txt:s.txt,prix:s.prix});maj();alert('Ajouté : '+card.dataset.nom+' - '+s.txt);};
});
function maj(){document.getElementById('count').textContent=panier.length;let t=panier.reduce((a,b)=>a+b.prix,0);document.getElementById('total').textContent=t+'€';document.getElementById('lignes').innerHTML=panier.map((l,i)=>'<div>'+l.nom+' - '+l.txt+' <button onclick="supp('+i+')">❌</button></div>').join('')||'Panier vide';}
function supp(i){panier.splice(i,1);maj();}window.supp=supp;
document.getElementById('voirCmd').onclick=()=>document.getElementById('panier').classList.remove('hidden');
document.getElementById('fermerBtn').onclick=()=>document.getElementById('panier').classList.add('hidden');
document.getElementById('viderBtn').onclick=()=>{panier=[];maj();};
document.getElementById('copierBtn').onclick=()=>{navigator.clipboard.writeText(devis());alert('Devis copié');};
function devis(){let t='MENEZ PARIS - COMMANDE\n';panier.forEach(l=>t+='- '+l.nom+' : '+l.txt+'\n');t+='Total : '+document.getElementById('total').textContent+'\nPrénom : '+document.getElementById('prenom').value+'\nQuartier : '+document.getElementById('quartier').value;return t;}
document.getElementById('signalBtn').onclick=()=>{let txt=encodeURIComponent(devis());navigator.clipboard.writeText(devis());window.open('https://signal.me/#p/','_blank');alert('Devis copié, colle-le sur Signal');};
document.getElementById('recherche').oninput=e=>{let q=e.target.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>c.style.display=c.dataset.nom.toLowerCase().includes(q)?'':'none');};
// VIDEO
let vb=document.getElementById('videoBox'),v=document.getElementById('video');
function fermerVideo(){vb.style.display='none';v.pause();}
document.getElementById('passerBtn').onclick=fermerVideo;
document.getElementById('sonBtn').onclick=()=>{v.muted=false;v.play();fermerVideo();};
document.getElementById('sonCoin').onclick=()=>{v.muted=!v.muted;if(!v.muted)v.play();};
v.onended=fermerVideo;setTimeout(fermerVideo,12000);
