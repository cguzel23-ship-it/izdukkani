(function(){
var T='https://tempromosyon.com/catalog/stokkart/560x694/';
var V=null,P=[],BY={},WA='905069128380';
var app=document.getElementById('uygulama');
var IC={right:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
wa:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.07c-.24.68-1.42 1.3-1.95 1.35-.5.05-.98.24-3.3-.69-2.79-1.1-4.56-3.97-4.7-4.15-.13-.18-1.12-1.49-1.12-2.85s.71-2.02.97-2.3c.25-.27.55-.34.74-.34l.53.01c.17.01.4-.06.62.48.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.09.18-.14.3-.27.46l-.41.48c-.14.14-.28.29-.12.57.16.27.71 1.18 1.53 1.91 1.05.94 1.94 1.23 2.21 1.37.27.14.43.12.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.46.2.52.32.07.11.07.66-.17 1.34z"/></svg>',
tag:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
box:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10"/></svg>',
gift:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/></svg>',
chat:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg>'};
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function img(u){return u.charAt(0)==='~'?T+u.slice(1):u;}
function fy(f){return f?Number(f).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' ₺':'';}
function wal(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);}
function norm(s){return (s||'').toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFKD').replace(/[̀-ͯ]/g,'');}
function slug(s){return norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function obj(r){return {s:r[0],n:r[1],k:r[2],a:r[3],f:r[4],im:r[5].map(img),pa:r[6],ch:r[7],info:r[8],st:r[9]};}
function kart(p){var fp=p.f?'<span class="fiyat">'+fy(p.f)+' <small>+ KDV</small></span>':'<span class="fiyat fiyat-sor">Fiyat için yazın</span>';
 return '<a class="kart" href="/urun/'+p.s+'/" data-f="'+(p.f||'')+'"><span class="kart-gorsel"><img src="'+e(p.im[0]||'/assets/logo.png')+'" alt="'+e(p.a)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.src=\'/assets/logo.png\'"></span><span class="kart-kod">'+e(p.k)+'</span><span class="kart-ad">'+e(p.a)+'</span>'+fp+'</a>';}
function izgara(l){return '<div class="izgara">'+l.map(kart).join('')+'</div>';}
function kirinti(items){var h=['<a href="/">Ana Sayfa</a>'];items.forEach(function(i){h.push(i[1]?'<a href="'+i[1]+'">'+e(i[0])+'</a>':'<span>'+e(i[0])+'</span>');});return '<nav class="kirinti kap">'+h.join('<span class="ayr">'+IC.right+'</span>')+'</nav>';}
function title(t,d){document.title=t;var m=document.querySelector('meta[name=description]');if(m&&d)m.setAttribute('content',d);}
function inCat(name){return P.filter(function(p){return p.pa===name||p.ch===name;});}
function catBySlug(s){for(var i=0;i<V.tree.length;i++){var c=V.tree[i];if(c[1]===s)return {name:c[0],subs:c[2]};for(var j=0;j<c[2].length;j++)if(c[2][j][1]===s)return {name:c[2][j][0],parent:c};}return null;}


var YB_KOD=['603','5341','12190','5312','2027','7326','7321','8890'];
var YB_KELIME=['termos','kupa','fincan','kalem set','hediyelik','set','ajanda','saat','powerbank','hoparlör','çakı','cüzdan','kartvizitlik'];
function yilbasi(){var a=P.filter(function(p){return YB_KOD.indexOf(p.k)>-1;});var b=P.filter(function(p){if(a.indexOf(p)>-1||!p.f)return false;var h=norm(p.a+' '+(p.ch||p.pa));return YB_KELIME.some(function(w){return h.indexOf(norm(w))>-1;});});b.sort(function(x,y){return y.n-x.n;});return a.concat(b);}
function ana(){
 var newest=P.slice().sort(function(a,b){return b.n-a.n;});
 var heroK=['603','5341','12190','5312','2027','7326','7321','8890'];var hero=P.filter(function(p){return heroK.indexOf(p.k)>-1;}).slice(0,6);if(hero.length<4)hero=newest.slice(0,6);
 title('İz Dükkanı | Kişiye Özel Hediyeler ve Promosyon Ürünleri');
 return '<section class="kap hero yb-hero"><span class="yb-susler" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><div class="hero-metin"><span class="rozet">🎄 Yılbaşı 2027 · İsim kazımalı hediyeler</span><h1>Bu yılbaşı, ismiyle kalıcı bir hediye</h1><p>Termos, kalem seti, ajanda, fincan seti ve daha fazlası. Sevdikleriniz için tek adet, ekibiniz için toplu sipariş. Erken sipariş verin, yılbaşından önce kapınızda olsun.</p><div class="hero-btn"><a class="btn btn-ana" href="/urunler/">Ürünleri incele</a><a class="btn btn-wa" href="'+wal('Merhaba, kişiye özel ürün siparişi vermek istiyorum.')+'" target="_blank" rel="noopener">'+IC.wa+' WhatsApp\'tan sor</a></div></div><div class="hero-kolaj">'+hero.map(function(p){return '<img src="'+e(p.im[0])+'" alt="" referrerpolicy="no-referrer">';}).join('')+'</div></section>'
 +'<section class="kap bolum yb-bolum"><div class="bolum-bas"><div><h2>🎁 Yılbaşı Hediyeleri</h2><p class="alt-baslik">Anneye, babaya, öğretmene, ekibe… İsmini kazıyalım.</p></div><a href="/yilbasi/" class="tumu">Tümü '+IC.right+'</a></div>'+izgara(yilbasi().slice(0,12))+'</section>'+'<section class="kap bolum"><div class="bolum-bas"><h2>Ürün Grupları</h2><a href="/urunler/" class="tumu">Tüm ürünler '+IC.right+'</a></div><div class="gruplar">'+V.tiles.map(function(t){return '<a class="grup" href="/kategori/'+t[1]+'/"><span class="grup-gorsel"><img src="'+e(t[2])+'" alt="'+e(t[0])+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\'none\'"></span><span class="grup-ad">'+e(t[0])+'</span><span class="grup-sayi">'+t[3]+' ürün</span></a>';}).join('')+'</div></section>'
 +'<section class="kap bolum"><div class="bolum-bas"><div><h2>Yeni Eklenenler</h2><p class="alt-baslik">Kataloğa son eklenen ürünler.</p></div><a href="/yeni-urunler/" class="tumu">Tümü '+IC.right+'</a></div>'+izgara(newest.slice(0,12))+'</section>'
 +'<section class="kap ozellikler"><div class="ozellik"><span class="oz-ikon">'+IC.tag+'</span><h3>İsim ve logo kazıma</h3><p>Ürünler isminiz, tarihiniz ya da firma logonuzla hazırlanır.</p></div><div class="ozellik"><span class="oz-ikon">'+IC.gift+'</span><h3>Tek adet de olur</h3><p>Bireysel hediyeden firma toplu siparişine kadar.</p></div><div class="ozellik"><span class="oz-ikon">'+IC.box+'</span><h3>Güncel stok</h3><p>Renk ve stok bilgisi ürün sayfasında.</p></div><div class="ozellik"><span class="oz-ikon">'+IC.chat+'</span><h3>Hızlı bilgi</h3><p>Ürün sayfasından WhatsApp ile sorun.</p></div></section>';
}
function liste(h1,sub,ps,crumb,cips){
 title(h1+' | İz Dükkanı',h1+' — isim ve logo kazımalı, '+ps.length+' ürün.');
 var c=cips&&cips.length?'<div class="cipler">'+cips.map(function(x){return '<a class="cip" href="/kategori/'+x[1]+'/">'+e(x[0])+' <small>'+inCat(x[0]).length+'</small></a>';}).join('')+'</div>':'';
 return kirinti(crumb)+'<section class="kap bolum ilk"><div class="bolum-bas"><div><h1>'+e(h1)+'</h1><p class="alt-baslik">'+e(sub)+'</p></div><label class="sirala">Sırala <select data-sirala><option value="">Önerilen</option><option value="fa">Fiyat (artan)</option><option value="fz">Fiyat (azalan)</option><option value="ad">Ada göre</option></select></label></div>'+c+'<div data-liste>'+izgara(ps)+'</div></section>';
}
function urun(p){
 var cc=[[p.pa,'/kategori/'+slug(p.pa)+'/']];if(p.ch&&slug(p.ch)!==slug(p.pa))cc.push([p.ch,'/kategori/'+slug(p.ch)+'/']);
 var last=cc[cc.length-1];
 var price=p.f?'<div class="u-fiyat">'+fy(p.f)+' <small>+ KDV</small></div>':'<div class="u-fiyat fiyat-sor">Fiyat için WhatsApp\'tan yazın</div>';
 var im=p.im.length?p.im:['/assets/logo.png'];
 var th=im.length>1?'<div class="kucukler">'+im.map(function(u){return '<button type="button" data-gorsel="'+e(u)+'"><img src="'+e(u)+'" alt="" loading="lazy" referrerpolicy="no-referrer"></button>';}).join('')+'</div>':'';
 var st=p.st.length?'<div class="kutu"><h2>Stok durumu</h2>'+p.st.map(function(g){return '<div class="stok-yer">'+e(g[0])+'</div>'+g[1].map(function(r){return '<div class="stok-satir"><span>'+e(r[0])+'</span><b>'+e(r[1])+'</b></div>';}).join('');}).join('')+'</div>':'';
 var inf=p.info.length?'<div class="kutu"><h2>Ürün bilgisi</h2><ul class="bilgi">'+p.info.map(function(x){return '<li>'+e(x)+'</li>';}).join('')+'</ul></div>':'';
 var sim=P.filter(function(q){return q.s!==p.s&&(q.ch||q.pa)===(p.ch||p.pa);}).slice(0,8);
 title(p.a+' ('+p.k+') – İsim/Logo Kazımalı | İz Dükkanı',p.a+' — ürün kodu '+p.k+'. İsim ve logo kazıma ile kişiye özel.');
 return kirinti(cc.concat([[p.a,null]]))+'<section class="kap urun"><div class="u-gorsel"><div class="ana-gorsel"><img id="anaGorsel" src="'+e(im[0])+'" alt="'+e(p.a)+'" referrerpolicy="no-referrer" onerror="this.src=\'/assets/logo.png\'"></div>'+th+'</div><div class="u-detay"><a class="u-kat" href="'+last[1]+'">'+e(last[0])+'</a><h1>'+e(p.a)+'</h1><div class="u-kod">Ürün kodu: <b>'+e(p.k)+'</b></div>'+price+ozel(p)+st+inf+'</div></section>'
 +(sim.length?'<section class="kap bolum"><div class="bolum-bas"><h2>Benzer Ürünler</h2><a class="tumu" href="'+last[1]+'">Tümü '+IC.right+'</a></div>'+izgara(sim)+'</section>':'');
}

// ---- sepet ----
var SK='izd_sepet';
function sepetAl(){try{return JSON.parse(localStorage.getItem(SK)||'[]');}catch(x){return [];}}
function sepetYaz(a){try{localStorage.setItem(SK,JSON.stringify(a));}catch(x){alertBox('Logo dosyası çok büyük; daha küçük bir görsel deneyin.');return false;}sayac();return true;}
function sayac(){var n=sepetAl().reduce(function(t,i){return t+i.adet;},0);document.querySelectorAll('[data-sepet-sayi]').forEach(function(el){el.textContent=n;el.hidden=!n;});}
function alertBox(m){var d=document.createElement('div');d.className='bildirim';d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove();},3500);}
function ozel(p){
 return '<form class="kutu ozel" data-ozel="'+e(p.s)+'"><h2>Kişiselleştir</h2>'
 +'<label class="alan"><span>Ürünün üzerine yazılacak yazı</span><textarea name="yazi" rows="2" maxlength="120" placeholder="Örn: Ayşe Yılmaz · 2027 · İyi ki varsın"></textarea><small>İsim, tarih ya da kısa bir not. Boş bırakabilirsiniz.</small></label>'
 +'<label class="alan"><span>Logo / görsel (isteğe bağlı)</span><input type="file" name="logo" accept="image/*"><small>PNG ya da JPG. Firma logosu, imza, çizim…</small></label>'
 +'<div class="logo-onizle" hidden><img alt="Logo önizleme"><button type="button" data-logo-sil>Kaldır</button></div>'
 +'<div class="adet-satir"><label class="alan alan-adet"><span>Adet</span><input type="number" name="adet" min="1" value="1" inputmode="numeric"></label>'
 +(p.f?'<div class="ara-toplam" data-ara>'+fy(p.f)+' <small>+ KDV</small></div>':'')+'</div>'
 +'<div class="u-btnlar"><button type="submit" class="btn btn-ana btn-buyuk">Sepete ekle</button><a class="btn btn-wa btn-buyuk" href="'+wal('Merhaba, '+p.a+' (ürün kodu '+p.k+') hakkında bilgi almak istiyorum.')+'" target="_blank" rel="noopener">'+IC.wa+' Soru sor</a></div>'
 +'<p class="u-not">Kazıma önizlemesini sipariş öncesi WhatsApp\'tan gönderiyoruz; onayınız olmadan üretime geçmiyoruz.</p></form>';
}
function kucult(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var m=600,w=im.width,h=im.height,k=Math.min(1,m/Math.max(w,h));var c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.82));};im.onerror=function(){cb(null);};im.src=r.result;};r.readAsDataURL(file);}
function dataFile(d,ad){var b=atob(d.split(',')[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new File([a],ad,{type:'image/jpeg'});}
function sepetSayfa(){
 title('Sepetim | İz Dükkanı');var L=sepetAl();
 if(!L.length)return kirinti([['Sepetim',null]])+'<section class="kap bolum ilk"><h1>Sepetim</h1><p>Sepetiniz boş.</p><a class="btn btn-ana" href="/urunler/">Ürünlere göz at</a></section>';
 var top=0,eksik=false;
 var rows=L.map(function(it,i){var p=BY[it.s];if(!p)return '';var t=p.f?Number(p.f)*it.adet:0;if(p.f)top+=t;else eksik=true;
  return '<div class="sp-satir"><a href="/urun/'+p.s+'/" class="sp-gorsel"><img src="'+e(p.im[0]||'/assets/logo.png')+'" alt="" referrerpolicy="no-referrer"></a><div class="sp-bilgi"><a href="/urun/'+p.s+'/" class="sp-ad">'+e(p.a)+'</a><div class="kart-kod">'+e(p.k)+'</div>'
  +(it.yazi?'<div class="sp-yazi">Yazı: <b>'+e(it.yazi)+'</b></div>':'')+(it.logo?'<div class="sp-logo"><img src="'+it.logo+'" alt="Logo"><span>Logo eklendi</span></div>':'')
  +'<div class="sp-alt"><label>Adet <input type="number" min="1" value="'+it.adet+'" data-adet="'+i+'"></label><button type="button" class="sp-sil" data-sil="'+i+'">Sil</button></div></div><div class="sp-fiyat">'+(p.f?fy(t)+' <small>+ KDV</small>':'<small>Fiyat sorulacak</small>')+'</div></div>';}).join('');
 var logolu=L.some(function(i){return i.logo;});
 return kirinti([['Sepetim',null]])+'<section class="kap bolum ilk"><h1>Sepetim</h1><div class="sepet">'+rows+'</div>'
 +'<div class="kutu sp-toplam"><div class="sp-t-satir"><span>Ara toplam</span><b>'+fy(top)+' + KDV</b></div><div class="sp-t-satir"><span>KDV (%20)</span><b>'+fy(top*0.2)+'</b></div><div class="sp-t-satir sp-genel"><span>Toplam</span><b>'+fy(top*1.2)+'</b></div>'+(eksik?'<p class="u-not">Fiyatı belirtilmeyen ürünlerin fiyatını WhatsApp\'tan iletiyoruz.</p>':'')
 +'<label class="alan"><span>Adınız</span><input name="ad" data-musteri="ad" placeholder="Ad Soyad"></label><label class="alan"><span>Not (isteğe bağlı)</span><textarea data-musteri="not" rows="2" placeholder="Teslim tarihi, adres ilçesi, renk tercihi…"></textarea></label>'
 +'<button type="button" class="btn btn-wa btn-buyuk tam" data-siparis>'+IC.wa+' Siparişi WhatsApp ile gönder</button>'
 +(logolu?'<button type="button" class="btn btn-acik btn-buyuk tam" data-logolari-paylas>Logoları WhatsApp\'a gönder</button><p class="u-not">Logolar mesaja otomatik eklenemiyor. Siparişi gönderdikten sonra bu düğmeyle logoları da aynı sohbete paylaşın.</p>':'')
 +'</div></section>';
}

function bul(q){q=norm(q).trim();if(!q)return [];var t=q.split(/\s+/);return P.filter(function(p){var h=norm(p.a+' '+p.k+' '+(p.ch||p.pa));return t.every(function(w){return h.indexOf(w)>-1;});}).sort(function(a,b){return (norm(a.k)===q?0:1)-(norm(b.k)===q?0:1);});}
function ara(){var q=new URLSearchParams(location.search).get('q')||'';document.querySelectorAll('[data-arama] input').forEach(function(i){i.value=q;});var s=bul(q);title('Ürün Ara | İz Dükkanı');
 return kirinti([['Arama',null]])+'<section class="kap bolum ilk"><div class="bolum-bas"><div><h1>'+(q?'“'+e(q)+'” için sonuçlar':'Arama')+'</h1><p class="alt-baslik">'+s.length+' ürün</p></div></div>'+(s.length?izgara(s):'<p>Eşleşen ürün bulunamadı. <a class="tumu" href="/urunler/">Tüm ürünler</a></p>')+'</section>';}
function iletisim(){title('İletişim | İz Dükkanı');return kirinti([['İletişim',null]])+'<section class="kap bolum ilk iletisim"><h1>İletişim</h1><p>Sipariş, fiyat ve kazıma önizlemesi için bize WhatsApp\'tan yazın. Ürün kodunu ve kazınacak isim/logoyu iletmeniz yeterli.</p><div class="u-btnlar"><a class="btn btn-wa btn-buyuk" href="'+wal('Merhaba, sipariş vermek istiyorum.')+'" target="_blank" rel="noopener">'+IC.wa+' WhatsApp: 0506 912 83 80</a><a class="btn btn-acik btn-buyuk" href="https://www.instagram.com/izdukkani/" target="_blank" rel="noopener">Instagram: @izdukkani</a></div></section>';}
var EG_URUN=[
 ['EKYS Tam Paket','Çıkmış Sorular + 15 Deneme + Konu Özetleri + Genel Kültür Notları (4 PDF) ve hediye site erişimi.','599','1.146','https://www.shopier.com/cgokulu/53098978','En kapsamlı'],
 ['EKYS 15 Deneme Seti','15 deneme, her biri 80 soru (1.200 soru). Cevap anahtarı ve açıklamalı çözümler. PDF, 233 sayfa.','299','349','https://www.shopier.com/cgokulu/53098921',''],
 ['Konu Anlatımı + Testler','Sitede 43 konu anlatımı ve 61 konu testi (1.220 soru). Kişisel erişim kodu e-postayla gelir.','199','','https://www.shopier.com/cgokulu/53100857',''],
 ['EKYS Konu Özetleri','5 alan için hızlı tekrar notları, her madde tek bilgi. PDF, 35 sayfa.','149','199','https://www.shopier.com/cgokulu/53098908',''],
 ['Genel Kültür Notları','Tarih, coğrafya, edebiyat ve kültür-sanat. Çıkmış konular işaretli. PDF, 65 sayfa.','149','199','https://www.shopier.com/cgokulu/53098927','']];
var EG_UCRETSIZ=[
 ['EKYS Çıkmış Sorular 2021–2026','245 soru, cevap anahtarlı. PDF, 63 sayfa.','PDF indir','https://cgakademi.com/indir/ekys-cikmis-sorular-2021-2026.pdf'],
 ['Çıkmış soruları sitede çöz','Aynı soruları cgakademi.com üzerinde çözün.','Sitede çöz','https://cgakademi.com/cikmis-sorular/'],
 ['Ücretsiz konu anlatımları','Konu anlatımlarının bir kısmı ücretsiz.','Konulara git','https://cgakademi.com/konu-anlatimi/'],
 ['13 haftalık çalışma planı','Sınava kadar haftalık çalışma takvimi.','Planı aç','https://cgakademi.com/plan/']];
var EG_VIDEO=[
 ['Beklenen Sorular serisi','Her biri 50 özgün soru, sesli çözüm. Çıkma ihtimali yüksek konular.',[['kYe3OALoaKQ','Maarif Modeli: 50 Soru'],['XCcvYULLvpA','Mevzuat 1: 50 Soru'],['vl8fIL8ZItk','Mevzuat 2: 50 Yeni Soru']]],
 ['Tek videoda konu + soru','Eğitim Bilimleri, İnkılap Tarihi ve Genel Kültür.',[['MjRoMeM2uhM','Yönetim Kuramları ve Liderlik'],['dmXCeCG3fFQ','Çağdaş Liderlik, Güç, Kültür ve Motivasyon'],['i_Rurs903B8','Yönetim Etiği, Karar Verme ve Denetim'],['c3TQ9QoZx6g','Ölçme, Program, Değerler ve Rehberlik'],['JOl3mGxcNh4','Millî Mücadele Hazırlık Dönemi'],['QdDAI15JGSg','Cepheler, Mudanya ve Lozan'],['2W5XFS86BSU','İnkılaplar, İlkeler ve Dış Politika'],['ejh989aVIQU','Coğrafya ve Devlet Kurumları'],['-RDWWQABSVM','Sanat, Unvanlar, Spor ve Gündem']]],
 ['Maarif Modeli','Türkiye Yüzyılı Maarif Modeli konu konu.',[['-FlTca4DrfM','Alan Haritası: 24 Soru'],['rGKb0tNIAos','Temel Yaklaşım ve Genel Amaçlar'],['CkZLMvTMZwc','Öğrenci Profili'],['PgSI5JXBKbE','Erdem-Değer-Eylem I'],['oeFPh6yCY9o','Erdem-Değer-Eylem II'],['FjE2_nOEAK4','Beceriler Çerçevesi ve Kavramsal Beceriler'],['RifSRctyYec','Eğilimler: Benlik, Sosyal ve Entelektüel'],['xvnsymQ9Xzo','Alan Becerileri: Sosyal Bilimler']]],
 ['EKYS Mevzuat','41 bölümlük mevzuat serisinden başlangıç videoları.',[['TO1hlHqDRDI','Mevzuat Haritası'],['2N4kbN652t0','Anayasa 1'],['fvKcxQTNpc0','657 DMK 1: İlkeler ve Ödevler'],['hftfJNNpnUY','657 DMK 5: Disiplin Cezaları'],['VwUIqvf-koc','1739 Millî Eğitim Temel Kanunu'],['3ijWU6W1F1w','222 İlköğretim Kanunu 1']]]];
function egitim(){title('Eğitim Materyalleri: CG Akademi EKYS 2027 | İz Dükkanı','CG Akademi EKYS 2027 hazırlık materyalleri: deneme seti, konu özetleri, genel kültür notları, ücretsiz çıkmış sorular ve video dersler.');
 var kart=function(u){return '<div class="eg-kart">'+(u[5]?'<span class="eg-etiket">'+e(u[5])+'</span>':'')+'<h3>'+e(u[0])+'</h3><p>'+e(u[1])+'</p><div class="eg-fiyat"><b>'+e(u[2])+' TL</b>'+(u[3]?' <s>'+e(u[3])+' TL</s>':'')+'</div><a class="btn btn-ana tam" href="'+e(u[4])+'" target="_blank" rel="noopener">Satın al</a></div>';};
 var ucr=function(u){return '<div class="eg-kart"><span class="eg-etiket eg-ucretsiz">Ücretsiz</span><h3>'+e(u[0])+'</h3><p>'+e(u[1])+'</p><a class="btn btn-acik tam" href="'+e(u[3])+'" target="_blank" rel="noopener">'+e(u[2])+'</a></div>';};
 var vid=function(v){return '<a class="eg-video" href="https://www.youtube.com/watch?v='+e(v[0])+'" target="_blank" rel="noopener"><span class="eg-vgorsel"><img src="https://i.ytimg.com/vi/'+e(v[0])+'/mqdefault.jpg" alt="'+e(v[1])+'" loading="lazy" referrerpolicy="no-referrer"></span><span class="eg-vad">'+e(v[1])+'</span></a>';};
 var say=EG_VIDEO.reduce(function(t,g){return t+g[2].length;},0);
 return kirinti([['Eğitim Materyalleri',null]])
 +'<section class="kap bolum ilk eg-hero"><span class="rozet">CG Akademi</span><h1>EKYS 2027 hazırlık materyalleri</h1><p>CG Akademi, Eğitim Kurumları Yöneticiliği Sınavı\'na (EKYS) hazırlananlar için deneme, özet, not ve video ders hazırlar. Sınav tarihi: <b>21 Şubat 2027</b>.</p><div class="eg-sayilar"><span><b>5</b> ücretli ürün</span><span><b>4</b> ücretsiz kaynak</span><span><b>'+say+'+</b> video ders</span></div><div class="u-btnlar"><a class="btn btn-ana btn-buyuk" href="https://cgakademi.com" target="_blank" rel="noopener">cgakademi.com</a><a class="btn btn-acik btn-buyuk" href="https://www.youtube.com/@cgakademi" target="_blank" rel="noopener">YouTube: CG Akademi EKYS 2027</a></div></section>'
 +'<section class="kap bolum"><div class="bolum-bas"><h2>Ürünler</h2></div><div class="eg-izgara">'+EG_URUN.map(kart).join('')+'</div><p class="eg-not">Ödemeler Shopier üzerinden alınır.</p></section>'
 +'<section class="kap bolum"><div class="bolum-bas"><h2>Ücretsiz kaynaklar</h2></div><div class="eg-izgara">'+EG_UCRETSIZ.map(ucr).join('')+'</div></section>'
 +EG_VIDEO.map(function(g){return '<section class="kap bolum"><div class="bolum-bas"><div><h2>'+e(g[0])+'</h2><p class="alt-baslik">'+e(g[1])+'</p></div></div><div class="eg-vizgara">'+g[2].map(vid).join('')+'</div></section>';}).join('')
 +'<section class="kap bolum"><p><a class="btn btn-acik btn-buyuk" href="https://cgakademi.com/video-dersler/" target="_blank" rel="noopener">Tüm video dersler →</a></p></section>';}
function bulunamadi(){title('Sayfa bulunamadı | İz Dükkanı');return '<section class="kap bolum ilk"><h1>Sayfa bulunamadı</h1><p><a class="btn btn-ana" href="/">Ana sayfaya dön</a></p></section>';}

function rota(){
 var path=location.pathname.replace(/\/+$/,'')+'/';var m,h;
 if(path==='/'||path==='/index.html/')h=ana();
 else if(path==='/urunler/')h=liste('Tüm Ürünler',P.length+' ürün',P,[['Tüm Ürünler',null]]);
 else if(path==='/yeni-urunler/')h=liste('Yeni Eklenenler','Kataloğa son eklenen ürünler.',P.slice().sort(function(a,b){return b.n-a.n;}).slice(0,60),[['Yeni Eklenenler',null]]);
 else if(path==='/ara/')h=ara();
 else if(path==='/iletisim/')h=iletisim();
 else if(path==='/egitim/')h=egitim();
 else if(path==='/sepet/')h=sepetSayfa();
 else if(path==='/yilbasi/')h=liste('Yılbaşı Hediyeleri','İsim ve logo kazımalı yılbaşı hediyeleri',yilbasi(),[['Yılbaşı Hediyeleri',null]]);
 else if((m=path.match(/^\/kategori\/([^\/]+)\/$/))){var c=catBySlug(m[1]);
   if(!c)h=bulunamadi();
   else if(c.parent)h=liste(c.name,inCat(c.name).length+' ürün',inCat(c.name),[[c.parent[0],'/kategori/'+c.parent[1]+'/'],[c.name,null]]);
   else h=liste(c.name,inCat(c.name).length+' ürün',inCat(c.name),[[c.name,null]],c.subs.filter(function(x){return x[0]!==c.name;}));}
 else if((m=path.match(/^\/urun\/([^\/]+)\/$/))){var p=BY[m[1]];h=p?urun(p):bulunamadi();}
 else h=bulunamadi();
 app.innerHTML=h;bagla();
}
function bagla(){
 var sel=app.querySelector('[data-sirala]');
 if(sel){var liste=app.querySelector('[data-liste] .izgara');var ilk=[].slice.call(liste.children);
  function fv(k){var f=k.getAttribute('data-f');return f?Number(f):Infinity;}
  sel.addEventListener('change',function(){var a=ilk.slice();
   if(sel.value==='fa')a.sort(function(x,y){return fv(x)-fv(y);});
   if(sel.value==='fz')a.sort(function(x,y){var X=fv(x),Y=fv(y);return (Y===Infinity?-1:Y)-(X===Infinity?-1:X);});
   if(sel.value==='ad')a.sort(function(x,y){return x.querySelector('.kart-ad').textContent.localeCompare(y.querySelector('.kart-ad').textContent,'tr');});
   a.forEach(function(k){liste.appendChild(k);});});}
 
 var f=app.querySelector('[data-ozel]');
 if(f){var logo=null,pv=f.querySelector('.logo-onizle'),p=BY[f.getAttribute('data-ozel')];
  f.logo.addEventListener('change',function(){var fl=f.logo.files[0];if(!fl)return;kucult(fl,function(d){if(!d){alertBox('Görsel okunamadı.');return;}logo=d;pv.querySelector('img').src=d;pv.hidden=false;});});
  pv.querySelector('[data-logo-sil]').addEventListener('click',function(){logo=null;f.logo.value='';pv.hidden=true;});
  var ara=f.querySelector('[data-ara]');f.adet.addEventListener('input',function(){var n=Math.max(1,parseInt(f.adet.value)||1);if(ara&&p.f)ara.innerHTML=fy(Number(p.f)*n)+' <small>+ KDV</small>';});
  f.addEventListener('submit',function(ev){ev.preventDefault();var L=sepetAl();L.push({s:p.s,yazi:f.yazi.value.trim(),logo:logo,adet:Math.max(1,parseInt(f.adet.value)||1)});
   if(sepetYaz(L)){alertBox('Sepete eklendi');var b=f.querySelector('[type=submit]');b.textContent='Sepete eklendi ✓ Sepete git';b.type='button';b.onclick=function(){history.pushState(null,'','/sepet/');rota();window.scrollTo(0,0);};}});}
 app.querySelectorAll('[data-adet]').forEach(function(inp){inp.addEventListener('change',function(){var L=sepetAl();L[+inp.getAttribute('data-adet')].adet=Math.max(1,parseInt(inp.value)||1);sepetYaz(L);rota();});});
 app.querySelectorAll('[data-sil]').forEach(function(b){b.addEventListener('click',function(){var L=sepetAl();L.splice(+b.getAttribute('data-sil'),1);sepetYaz(L);rota();});});
 var sb=app.querySelector('[data-siparis]');
 if(sb)sb.addEventListener('click',function(){var L=sepetAl(),top=0,m=['Merhaba, İz Dükkanı sitesinden sipariş vermek istiyorum.',''];
  L.forEach(function(it,i){var p=BY[it.s];if(!p)return;var t=p.f?Number(p.f)*it.adet:0;top+=t;m.push((i+1)+') '+p.a+' ('+p.k+') x '+it.adet+(p.f?' = '+fy(t)+' + KDV':' (fiyat sorulacak)'));if(it.yazi)m.push('   Yazı: '+it.yazi);if(it.logo)m.push('   Logo: var (ayrıca gönderiyorum)');});
  m.push('');m.push('Toplam: '+fy(top)+' + KDV = '+fy(top*1.2));var ad=app.querySelector('[data-musteri=ad]').value.trim(),nt=app.querySelector('[data-musteri=not]').value.trim();if(ad)m.push('Ad: '+ad);if(nt)m.push('Not: '+nt);
  window.open(wal(m.join('\n')),'_blank');});
 var lp=app.querySelector('[data-logolari-paylas]');
 if(lp)lp.addEventListener('click',function(){var L=sepetAl(),fs=[];L.forEach(function(it,i){if(it.logo)fs.push(dataFile(it.logo,'logo_'+(i+1)+'_'+(BY[it.s]?BY[it.s].k:'')+'.jpg'));});
  if(navigator.canShare&&navigator.canShare({files:fs})){navigator.share({files:fs,text:'İz Dükkanı sipariş logoları'}).catch(function(){});}
  else{fs.forEach(function(fl){var a=document.createElement('a');a.href=URL.createObjectURL(fl);a.download=fl.name;a.click();});alertBox('Logolar indirildi; WhatsApp sohbetine ekleyin.');}});

 app.querySelectorAll('[data-gorsel]').forEach(function(b){b.addEventListener('click',function(){document.getElementById('anaGorsel').src=b.getAttribute('data-gorsel');});});
}
// SPA link handling
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a||a.target||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;var u=new URL(a.href,location.href);if(u.origin!==location.origin||/\.\w+$/.test(u.pathname))return;ev.preventDefault();
 var d=document.getElementById('drawer');if(d){d.hidden=true;document.body.style.overflow='';}
 history.pushState(null,'',u.pathname+u.search);rota();window.scrollTo(0,0);});
window.addEventListener('popstate',rota);
// drawer
var drawer=document.getElementById('drawer');
document.querySelectorAll('[data-ac]').forEach(function(b){b.addEventListener('click',function(){drawer.hidden=false;document.body.style.overflow='hidden';});});
document.querySelectorAll('[data-kapat]').forEach(function(b){b.addEventListener('click',function(){drawer.hidden=true;document.body.style.overflow='';});});
// search suggestions
document.querySelectorAll('[data-arama]').forEach(function(f){
 var inp=f.querySelector('input'),kutu=f.querySelector('.oneri'),z;
 f.addEventListener('submit',function(ev){ev.preventDefault();kutu.hidden=true;history.pushState(null,'','/ara/?q='+encodeURIComponent(inp.value));rota();window.scrollTo(0,0);});
 inp.addEventListener('input',function(){clearTimeout(z);z=setTimeout(function(){if(!V||!inp.value.trim()){kutu.hidden=true;return;}var s=bul(inp.value).slice(0,6);
  kutu.innerHTML=s.length?s.map(function(p){return '<a href="/urun/'+p.s+'/"><img src="'+e(p.im[0]||'/assets/logo.png')+'" alt="" referrerpolicy="no-referrer"><span class="o-ad">'+e(p.a)+'<span class="o-kod">'+e(p.k)+'</span></span><span class="o-f">'+(p.f?fy(p.f)+' + KDV':'')+'</span></a>';}).join('')+'<a class="o-tum" href="/ara/?q='+encodeURIComponent(inp.value)+'">Tüm sonuçları gör</a>':'<p class="o-bos">Eşleşen ürün bulunamadı.</p>';kutu.hidden=false;},200);});
 document.addEventListener('click',function(ev){if(!f.contains(ev.target)||ev.target.closest('.oneri a'))kutu.hidden=true;});
});

(function kar(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;var c=document.createElement('canvas');c.className='kar';document.body.appendChild(c);var x=c.getContext('2d'),W,H,F=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;}rs();addEventListener('resize',rs);
var n=Math.min(60,Math.round(innerWidth/18));for(var i=0;i<n;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.3+Math.random()*.9,d:Math.random()*6});
(function t(){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.9)';x.shadowColor='rgba(180,200,230,.9)';x.shadowBlur=3;F.forEach(function(f){f.y+=f.s;f.d+=.01;f.x+=Math.sin(f.d)*.4;if(f.y>H){f.y=-5;f.x=Math.random()*W;}x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill();});requestAnimationFrame(t);})();})();
fetch('/assets/veri.json').then(function(r){return r.json();}).then(function(d){V=d;WA=d.wa||WA;P=d.p.map(obj);P.forEach(function(p){BY[p.s]=p;});rota();sayac();});
})();
