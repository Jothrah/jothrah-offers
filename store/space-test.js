
/* JTH_SPACE_V2: تصميم جديد لقسم «جهّز مكانك» (للرجوع للقديم احذف هذا البلوك) */
(function(){
if(!/^\/(ar|en)?\/?$/.test(location.pathname))return;
var A='https://offers.jothrah.com/assets/rest/';
var IC={
roach:'<ellipse cx="12" cy="13.5" rx="4.2" ry="6"/><path d="M12 7.5V4.5M10 4l-3-2.5M14 4l3-2.5M8 11l-4-1.5M8 14.5H3.5M8.5 17.5l-3.5 2.5M16 11l4-1.5M16 14.5h4.5M15.5 17.5l3.5 2.5M12 9.5v8"/>',
ant:'<circle cx="12" cy="6" r="2.2"/><ellipse cx="12" cy="11.2" rx="1.9" ry="2.2"/><ellipse cx="12" cy="17.6" rx="3" ry="3.6"/><path d="M10.4 4.4 8.5 2M13.6 4.4 15.5 2M10.2 10.5 6 8.5M13.8 10.5 18 8.5M10.2 12 5.5 13.5M13.8 12l4.7 1.5M9.6 16.5 6 20M14.4 16.5 18 20"/>',
mosq:'<path d="M12 7v13M12 7l-1-4M12 7l1-4M12 10 4.5 7.5c-1-.3-1.5 1-.6 1.5L12 13M12 10l7.5-2.5c1-.3 1.5 1 .6 1.5L12 13M11 15l-5 5M13 15l5 5M11 12.5 6 14M13 12.5 18 14"/>',
fly:'<ellipse cx="12" cy="14" rx="3" ry="5"/><circle cx="12" cy="7.2" r="2"/><path d="M9.5 11.5C6 9 3 10 3.5 12.5S8 14 9.5 13M14.5 11.5C18 9 21 10 20.5 12.5S16 14 14.5 13M9.5 16l-3 3M14.5 16l3 3"/>',
bed:'<path d="M3 18V6M3 14h18v4M21 14v-2.5a2.5 2.5 0 0 0-2.5-2.5H11v5M3 11h5a2 2 0 0 1 2 2v1"/>',
root:'<path d="M12 3v9M12 7c-2-2.5-5-2.5-6-1 1.5 2.5 4 2.5 6 1zM12 7c2-2.5 5-2.5 6-1-1.5 2.5-4 2.5-6 1zM3 12h18M12 12v4l-3 4M12 16l3 4M12 14l-4 1.5M12 14l4 1.5"/>',
soil:'<path d="M3 9h18M3 14h18M3 19h18M6 6.5c.5-1.5 2-2.5 3-2.5M15 4c1.5 0 3 1 3.5 2.5"/><circle cx="7" cy="11.5" r=".6"/><circle cx="15" cy="16.5" r=".6"/><circle cx="17" cy="11.5" r=".6"/><circle cx="9" cy="16.5" r=".6"/>',
grow:'<path d="M12 21V10M12 13c-4 0-6.5-2.5-7-7 4.5 0 7 2.5 7 7zM12 10c0-4 2.5-6.5 7-7 0 4.5-2.5 7-7 7zM7 21h10"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
bug:'<path d="M8 8a4 4 0 0 1 8 0M7 9h10v5a5 5 0 0 1-10 0zM12 9v10M7 12H3M17 12h4M7.5 16 4 18.5M16.5 16l3.5 2.5M8 9 5 6M16 9l3-3"/>',
flower:'<circle cx="12" cy="8" r="2"/><path d="M12 6c0-2.5 3-3 3-.5S12 6 12 6zM12 6c0-2.5-3-3-3-.5S12 6 12 6zM14 8c2.5 0 3 3 .5 3S14 8 14 8zM10 8c-2.5 0-3 3-.5 3S10 8 10 8zM12 10v11M12 16c-2.5-2.5-5-2-6-1 1.5 2 4 2.5 6 1zM12 17c2.5-2.5 5-2 6-1-1.5 2-4 2.5-6 1z"/>',
leaf:'<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19 13 11"/>'
};
var PR={
1926502256:['أدفيون جل للصراصير','جل 30 جرام','advion-cockroach-gel-bait-30g-jothrah-300x300.jpg','/ar/advion-cockroach-gel-bait-30g/p1926502256'],
431889130:['أوبتيجارد جل للصراصير','جل 30 جرام','optigard-cockroach-gel-bait-30g-jothrah-300x300.jpg','/ar/optigard-cockroach-gel-bait-30g/p431889130'],
673466842:['سايبوثرين للذباب والصراصير','سائل للرش 1 لتر','cypothrin-40-ec-jothrah-300x300.jpg','/ar/cypothrin-40-ec/p673466842'],
1133334511:['أدفيون جل للنمل','جل 30 جرام','advion-ant-gel-jothrah-300x300.jpg','/ar/advion-ant-gel/p1133334511'],
897120499:['كي أوثرين للبعوض والنمل','سائل للرش 1 لتر','k-othrine-ec-25-jothrah-1-300x300.webp','/ar/k-othrine-ec-25/p897120499'],
1777995286:['سقنت للبعوض والذباب','سائل للرش 1 لتر','cygnet-100ec-1l-jothrah-300x300.jpg','/ar/cygnet-100-ec/p1777995286'],
2138428562:['سقنت للبعوض والذباب (معدن)','سائل للرش 1 لتر','cygnet-100ec-metal-1l-jothrah-300x300.jpg','/ar/cygnet-100-ec/p2138428562'],
626994695:['كانسل للذباب والبعوض','سائل للرش 250 مل','cancel-5sc-deltamethrin-250ml-jothrah-1-300x300.jpg','/ar/cancel-5sc-deltamethrin-250ml/p626994695'],
1597664759:['ويبر لبق الفراش','سائل للرش 250 مل','whipper-240-sc-jothrah-1-300x300.jpg','/ar/whipper-240-sc/p1597664759'],
1322274531:['بايوهلث مايكو للجذور والتربة','بودرة 1 كجم','biohealth-myco-wsg-jothrah-300x300.jpg','/ar/biohealth-1kg/p1322274531'],
338904790:['كودامين راديكولار للجذور','سائل 1 لتر','codamin-radicular-1l-jothrah-300x300.jpg','/ar/codamin-radicular-1l/p338904790'],
1928581616:['كيلباك مستخلص طحالب للجذور','سائل 1 لتر','kelpak-1l-jothrah-300x300.jpg','/ar/kelpak-1l/p1928581616'],
904068791:['كوداهيومس هيوميك للتربة','بودرة 1 كجم','codahumus-s80-1kg-jothrah-300x300.jpg','/ar/codahumus-s80-1kg/p904068791'],
1976167402:['باوهيوماس برو للتربة والجذور','حبيبات 1 كجم','pow-humus-pro-80-wsg-jothrah-300x300.jpg','/ar/pow-humus-pro-80-wsg/p1976167402'],
1855214828:['كودارجون هيوميك بالكالسيوم','سائل 1 لتر','codargon-1l-jothrah-300x300.jpg','/ar/codargon-1l/p1855214828'],
1778809412:['كودافول ماكسيموس لتنشيط النمو','سائل 1 لتر','codafol-maximus-jothrah-300x300.jpg','/ar/codafol-maximus/p1778809412'],
815455938:['كودامين لتنشيط النمو','سائل 1 لتر','codamin-amino-acids-biostimulant-jothrah-300x300.jpg','/ar/codamin-amino-acids-biostimulant/p815455938'],
220528420:['أمينو أغا-كاب لنقص الكالسيوم','سائل 1 لتر','amino-aga-cap-calcium-boron-jothrah-300x300.jpg','/ar/amino-aga-cap-calcium-boron/p220528420'],
868116840:['كوداكال بورو لنقص الكالسيوم','سائل 1 لتر','codacal-boro-calcium-boron-jothrah-300x300.jpg','/ar/codacal-boro-calcium-boron/p868116840'],
1368669361:['إينيو للبق الدقيقي والذبابة البيضاء','سائل 500 مل','enyo-500ml-jothrah-v2-300x300.jpg','/ar/enyo-10sc-500ml/p1368669361'],
1825718231:['أكوكيم للمن والتربس','بودرة 1 كجم','acochem-25-wp-jothrah-300x300.jpg','/ar/acochem-25-wp/p1825718231'],
1613425128:['تيراسورب جذري لتنشيط الجذور','سائل 5 لتر','terrasorb-rad-5l-jothrah-1-300x300.jpg','/ar/terrasorb-rad-5l/p1613425128'],
919580039:['حامض الفوسفوريك 85% للري','سائل 17 لتر','takamul-phosphoric-acid-85-17l-jothrah-300x300.jpg','/ar/takamul-phosphoric-acid-85-17l/p919580039'],
1099909291:['كودامين B-Mo للإزهار والعقد','سائل 5 لتر','codamin-b-mo-5l-jothrah-300x300.webp','/ar/codamin-b-mo-5l/p1099909291'],
2143507058:['كوداكال كالسيوم سائل','سائل 5 لتر','coda-cal-liquid-calcium-5l-jothrah-300x300.webp','/ar/coda-cal-liquid-calcium-5l/p2143507058'],
254157999:['أومكس كالمكس كالسيوم ومغنيسيوم','سائل 5 لتر','omex-calmax-5l-jothrah-300x300.jpg','/ar/omex-calmax/p254157999'],
1039599849:['تيراسورب ورقي للتغذية الورقية','سائل 5 لتر','terrasorb-fol-5l-jothrah-300x300.jpg','/ar/terrasorb-fol-5l/p1039599849'],
1485223047:['كودافول P54 فوسفور سائل','سائل 1 لتر','codafol-p54-1l-jothrah-300x300.jpg','/ar/codafol-p54-1l/p1485223047']
};
var SP=[
{k:'home',t:'البيت',img:'jz-space-home-1024x614.jpg',sub:'المطبخ والحمامات وغرف النوم',p:[
 {t:'الصراصير',ic:'roach',ids:[1926502256,431889130,673466842]},
 {t:'النمل',ic:'ant',ids:[1133334511,897120499]},
 {t:'البعوض',ic:'mosq',ids:[897120499,1777995286,2138428562]},
 {t:'الذباب',ic:'fly',ids:[626994695,673466842,1777995286]},
 {t:'بق الفراش',ic:'bed',ids:[1597664759]}]},
{k:'garden',t:'حديقة البيت',img:'jz-space-garden-1024x683.jpg',sub:'الزرع والنخل وأشجار البيت',p:[
 {t:'تنشيط الجذور',ic:'root',ids:[1322274531,338904790,1928581616]},
 {t:'تحسين التربة',ic:'soil',ids:[904068791,1976167402,1855214828]},
 {t:'نمو وخضرة',ic:'grow',ids:[1778809412,815455938]},
 {t:'نقص الكالسيوم',ic:'drop',ids:[220528420,868116840]}]},
{k:'farm',t:'البيت المحمي والمزرعة',img:'jz-space-farm-1024x678.jpg',sub:'عبوات أكبر للمساحات الواسعة',p:[
 {t:'الحشرات',ic:'bug',ids:[1368669361,1825718231]},
 {t:'الجذور والتربة',ic:'root',ids:[1613425128,1322274531,919580039]},
 {t:'الإزهار والعقد',ic:'flower',ids:[1099909291,2143507058,254157999]},
 {t:'تغذية ورقية',ic:'leaf',ids:[1039599849,1485223047]}]}
];
var CSS=':host{all:initial;display:block;direction:rtl;font-family:JSAR,"IBM Plex Sans Arabic",Tahoma,sans-serif;color:#1b2a22;--ink:#0B2E1F;--leaf:#005430;--gold:#E2B64C;--line:#e3e9e4;--soft:#f4f7f3}'+
'*,::before,::after{box-sizing:border-box}a{color:inherit;text-decoration:none}button{font-family:inherit;cursor:pointer}'+
'.box{background:#fff;border:1px solid var(--line);border-radius:24px;padding:24px 28px;box-shadow:0 10px 30px -24px rgba(11,46,31,.35)}'+
'.hd{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:18px}'+
'.hd h2{margin:0;font-size:28px;line-height:1.25;font-weight:800;color:var(--ink)}.hd p{margin:4px 0 0;font-size:14px;color:#4a5b51}'+
'.tabs{display:flex;gap:6px;padding:5px;background:var(--soft);border:1px solid var(--line);border-radius:999px}'+
'.tab{display:inline-flex;align-items:center;justify-content:center;height:38px;padding:0 18px;border:0;border-radius:999px;background:transparent;color:var(--ink);font-size:14.5px;font-weight:700;line-height:1;white-space:nowrap}'+
'.tab.on{background:var(--ink);color:#fff}'+
'.bd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:20px;align-items:stretch}'+
'.sc{position:relative;border-radius:18px;overflow:hidden;min-height:300px;background:#dfe7e1}'+
'.sc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
'.sc::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(11,46,31,.88) 0%,rgba(11,46,31,.35) 45%,rgba(11,46,31,0) 70%)}'+
'.cap{position:absolute;z-index:1;right:20px;left:20px;bottom:18px;color:#fff}.cap b{display:block;font-size:22px;font-weight:800;line-height:1.3}.cap span{display:block;font-size:14px;color:#e6efe9}'+
'.sd{display:flex;flex-direction:column;min-width:0}'+
'.q{margin:0 0 10px;font-size:15px;font-weight:800;color:var(--ink)}'+
'.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}'+
'.chip{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:40px;padding:0 14px 0 16px;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--ink);font-size:14px;font-weight:700;line-height:1;white-space:nowrap}'+
'.chip svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}'+
'.chip.on{background:var(--ink);border-color:var(--ink);color:var(--gold)}'+
'.list{display:flex;flex-direction:column;gap:8px;min-height:262px}'+
'.it{display:grid;grid-template-columns:64px minmax(0,1fr) auto;align-items:center;gap:12px;padding:8px 10px 8px 8px;border:1px solid var(--line);border-radius:14px;background:var(--soft)}'+
'.th{width:64px;height:64px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}.th img{width:100%;height:100%;object-fit:contain}'+
'.nm{display:block;font-size:14.5px;font-weight:700;line-height:1.4;color:var(--ink);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.nm:hover{text-decoration:underline}'+
'.ht{display:block;margin-top:2px;font-size:12.5px;color:#4a5b51}'+
'.ac{display:flex;align-items:center;gap:10px}'+
'.pr{font-size:17px;font-weight:800;color:var(--ink);white-space:nowrap}.pr .s{font-family:JSAR,sans-serif;font-weight:700;margin-right:4px}'+
'.ad{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;min-width:92px;padding:0 14px;border:0;border-radius:10px;background:var(--ink);color:#fff;font-size:14px;font-weight:700;line-height:1}'+
'.ad svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'.ad:hover{background:var(--leaf)}.ad.busy{opacity:.6;pointer-events:none}.ad.ok{background:#1f7a4a}'+
'.nt{margin:12px 0 0;font-size:12.5px;color:#4a5b51}'+
'@media (max-width:900px){.box{padding:18px 14px;border-radius:20px}.hd{flex-direction:column;align-items:stretch;gap:12px;margin-bottom:14px}.hd h2{font-size:22px}.hd p{font-size:13px}'+
'.tabs{overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}.tab{flex:1 0 auto;height:36px;padding:0 12px;font-size:13.5px}'+
'.bd{grid-template-columns:1fr;gap:14px}.sc{min-height:0;height:150px;border-radius:14px}.cap{right:14px;left:14px;bottom:12px}.cap b{font-size:18px}.cap span{font-size:12.5px}'+
'.chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -14px 12px;padding:0 14px;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}.chip{height:38px;font-size:13.5px}'+
'.list{min-height:0}.it{grid-template-columns:52px minmax(0,1fr) auto;gap:10px;padding:7px 8px}.th{width:52px;height:52px;border-radius:8px}.nm{font-size:13.5px}.ht{font-size:12px}'+
'.ac{flex-direction:column;align-items:stretch;gap:5px}.pr{font-size:15px;text-align:center}.ad{height:32px;min-width:74px;padding:0 10px;font-size:13px}.ad svg{width:14px;height:14px}}';
var CART='<svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20.5 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>';
var PRICE={};
function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function build(host){
 var R=host.attachShadow({mode:'open'});
 R.innerHTML='<style>'+CSS+'</style><div class="box"><div class="hd"><div><h2>جهّز مكانك</h2><p>اختر مكانك ووش تبغى تحل، ونعطيك المناسب له</p></div><div class="tabs" role="tablist">'+
  SP.map(function(s,i){return '<button type="button" class="tab'+(i?'':' on')+'" data-t="'+i+'" role="tab">'+s.t+'</button>'}).join('')+'</div></div><div class="bd"><div class="sc"><img alt="" loading="lazy"><div class="cap"><b></b><span></span></div></div><div class="sd"><p class="q">وش تبغى تحل؟</p><div class="chips"></div><div class="list"></div><p class="nt">كل منتج يستخدم لحاله حسب تعليمات العبوة.</p></div></div></div>';
 var S=0,P=0;
 function draw(){var s=SP[S];var im=R.querySelector('.sc img');im.src=A+s.img;R.querySelector('.cap b').textContent=s.t;R.querySelector('.cap span').textContent=s.sub;
  R.querySelectorAll('.tab').forEach(function(b,i){b.classList.toggle('on',i===S);b.setAttribute('aria-selected',i===S)});
  R.querySelector('.chips').innerHTML=s.p.map(function(p,i){return '<button type="button" class="chip'+(i===P?' on':'')+'" data-p="'+i+'">'+svg(p.ic)+'<span>'+p.t+'</span></button>'}).join('');
  R.querySelector('.list').innerHTML=s.p[P].ids.map(function(id){var d=PR[id];var pr=PRICE[id];
   return '<div class="it"><a class="th" href="'+d[3]+'">'+(d[2]?'<img src="'+A+d[2]+'" alt="" loading="lazy">':'')+'</a><div><a class="nm" href="'+d[3]+'">'+esc(d[0])+'</a><span class="ht">'+esc(d[1])+'</span></div><div class="ac"><span class="pr" data-pr="'+id+'">'+(pr!=null?pr+'<span class="s">⃁</span>':'')+'</span><button type="button" class="ad" data-add="'+id+'">'+CART+'<span>أضف</span></button></div></div>'}).join('')}
 R.addEventListener('click',function(e){var t=e.target.closest('[data-t]');if(t){S=+t.dataset.t;P=0;draw();return}
  var c=e.target.closest('[data-p]');if(c){P=+c.dataset.p;draw();return}
  var a=e.target.closest('[data-add]');if(a){if(!window.salla||!salla.cart){location.href=PR[a.dataset.add][3];return}a.classList.add('busy');
   salla.cart.addItem({id:+a.dataset.add,quantity:1}).then(function(){a.classList.remove('busy');a.classList.add('ok');a.querySelector('span').textContent='تمت';setTimeout(function(){a.classList.remove('ok');a.querySelector('span').textContent='أضف'},1800)}).catch(function(){a.classList.remove('busy')})}});
 draw();
 (function prices(n){if(!window.salla||!salla.api||!salla.api.product){if(n<60)setTimeout(function(){prices(n+1)},250);return}
  var ids=Object.keys(PR).map(Number),ch=[];for(var i=0;i<ids.length;i+=15)ch.push(ids.slice(i,i+15));
  ch.reduce(function(p,c){return p.then(function(){return salla.api.product.fetch({source:'selected',source_value:c}).then(function(r){(r.data||[]).forEach(function(x){var v=x.price&&x.price.amount!=null?x.price.amount:x.price;if(v!=null)PRICE[x.id]=Math.round(+v*100)/100})}).catch(function(){})})},Promise.resolve()).then(function(){
   R.querySelectorAll('[data-pr]').forEach(function(el){var v=PRICE[el.dataset.pr];if(v!=null)el.innerHTML=v+'<span class="s">⃁</span>'})})})(0);
}
var n=0;(function mk(){var h=document.getElementById('jth-rest-wp');var sec=h&&h.shadowRoot&&h.shadowRoot.querySelector('section.jz-sp');
 if(!sec){if(++n<200)setTimeout(mk,100);return}
 if(sec.querySelector('#jth-sp2'))return;sec.innerHTML='';var d=document.createElement('div');d.id='jth-sp2';sec.appendChild(d);build(d)})();
})();
