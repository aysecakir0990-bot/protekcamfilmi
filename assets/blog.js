{
const $=i=>document.getElementById(i);
const T={0:['Filmsiz',0,100,'Bugünkü camınız: bütün ışık içeride, güneşin ısısı da.'],35:['Silver 35',64,35,'Oda aydınlık kalır, manzara rahat izlenir. Salon ve vitrin için iyi bir başlangıç.'],20:['Silver 20',75,20,'En dengeli nokta: ısının dörtte üçü kesilir, oda hâlâ gün ışığıyla kullanılır.'],15:['Silver 15',79,15,'Parlama belirgin azalır, oda loşlaşır. Batı cephesi ve yatak odası için uygundur.'],'05':['Silver 05',84,5,'Çok koyu. Gündüz lamba gerekebilir; yalnızca çok sert güneşte düşünün.']};
document.querySelectorAll('.tonlar button').forEach(b=>b.addEventListener('click',()=>{const t=T[b.dataset.t];document.querySelectorAll('.tonlar button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('tonAd').textContent=t[0];$('isiY').textContent=t[1]?'%'+t[1]:'yok';$('isiC').style.width=t[1]+'%';$('isikY').textContent='%'+t[2];$('isikC').style.width=t[2]+'%';$('tonYorum').textContent=t[3];const k=1-Math.pow(t[2]/100,1/2.2);document.querySelector('.film').style.opacity=k;document.querySelector('.oda').style.opacity=k*.35}));
const S=[['Silver 35, açık ton','Aydınlığı ve manzarayı korur, güneş ısısının %64\'ünü keser.'],['Silver 20, orta ton','Isının dörtte üçünü keserken odayı karanlığa gömmez.'],['Silver 15, koyu ton','Sert güneşi ve parlamayı belirgin azaltır, oda loşlaşır.'],['Silver 05, çok koyu ton','En yüksek ısı ve ışık kesme. Önce mutlaka numunesini görün.']];
const F=$('bulucu');
if(F){
function hesap(){const v=n=>F.querySelector('[name='+n+']:checked').value,o=v('o'),g=+v('g'),i=+v('i');let r;
if(o==='gec')r=['Buzlu cam filmi','Gece gizliliğini koyu ton sağlamaz. Buzlu film ışığı geçirir, görüntüyü iki yönden de kapatır. Manzara kalsın isterseniz aynalı film ile stor kullanın.'];
else if(o==='uv')r=['Açık ton, UV korumalı film','Solma için koyuluk gerekmez. Işığınız kalsın, UV kesilsin.'];
else{let k=i+(g===2&&i===2?1:0)+(o==='gun'&&i===1&&g===2?1:0)-(g===0&&i>0?1:0);k=Math.max(0,Math.min(3,k));r=S[k];if(g===0&&o==='isi')r=[r[0],r[1]+' Odanız az güneş alıyorsa sıcaklığın başka bir nedeni de olabilir, önce onu konuşalım.']}
$('sAd').textContent=r[0];$('sNe').textContent=r[1];$('sCam').textContent={tek:'Tek camda seçenekleriniz geniştir. Camın kenarında çatlak veya kırık varsa önce bildirin.',cift:'Çift camda film seçimi cam yapısına göre yapılmalıdır; camınızın bilgisini veya fotoğrafını gönderin.',bil:'Camın köşesindeki yazının fotoğrafını gönderin, türünü birlikte bulalım.'}[v('c')];
const ad=n=>F.querySelector('[name='+n+']:checked+span').textContent;$('sWa').href='https://wa.me/905377793519?text='+encodeURIComponent('Merhaba, ton bulucudan çıkan öneri: '+r[0]+'. Önceliğim: '+ad('o')+'. Güneş: '+ad('g')+'. Işık: '+ad('i')+'. Cam: '+ad('c')+'. Bilgi alabilir miyim?')}
F.addEventListener('change',hesap);hesap();
}
const L=[...document.querySelectorAll('.liste input')],say=()=>$('nSay').textContent=L.length+' adımdan '+L.filter(x=>x.checked).length+' tanesi tamam';L.forEach(x=>x.addEventListener('change',say));if(L.length)say();
}
