/* JTH_CAT_V1: صفحات التصنيفات — أيقونات الأقسام نفس أيقونات الرئيسية + بطاقات المنتجات نفس بطاقات الرئيسية */
(function(){
if(window.__jthCatV1)return;window.__jthCatV1=1;
if(!/\/c\d+\/?$/.test(location.pathname))return;
var H=document.documentElement;H.classList.add('jth-cat');
var PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
var CSS=''+
/* ===== أيقونات الأقسام (نفس «تسوّق حسب الآفة») ===== */
'html.jth-cat .jcat{gap:6px!important;padding:4px 2px 8px!important}'+
'html.jth-cat .jcat a{flex:0 0 auto!important;min-width:96px!important;min-height:0!important;background:none!important;border:0!important;border-radius:12px!important;box-shadow:none!important;padding:6px 6px 4px!important;gap:6px!important}'+
'html.jth-cat .jcat a:hover{box-shadow:none!important}'+
'html.jth-cat .jcat i{width:64px!important;height:64px!important;border-radius:50%!important;background:radial-gradient(circle at 50% 38%,#fff 0%,#fbf6e8 72%)!important;box-shadow:inset 0 0 0 1px #e9dfc2;transition:transform .2s,box-shadow .2s}'+
'html.jth-cat .jcat i svg{width:80%!important;height:80%!important;overflow:visible}html.jth-cat .jcat i svg *{transform-box:view-box;transform-origin:0 0}'+
'html.jth-cat .jcat a:hover i{transform:translateY(-3px);box-shadow:inset 0 0 0 1.6px #E2B64C,0 9px 16px -11px rgba(11,46,31,.55)}'+
'html.jth-cat .jcat span{font-size:13.5px!important;font-weight:700!important;color:#0B2E1F!important;line-height:1.35!important;max-width:110px}'+
'html.jth-cat .jcat a:hover span{color:#8a6417!important}'+
'@media (max-width:640px){html.jth-cat .jcat a{min-width:76px!important;padding:4px 3px!important}html.jth-cat .jcat i{width:54px!important;height:54px!important}html.jth-cat .jcat span{font-size:12px!important;max-width:84px}}'+
/* ===== بطاقة المنتج (نفس بطاقات الرئيسية) ===== */
'html.jth-cat .s-product-card-entry{position:relative;background:#fff!important;border:1px solid #e6eae7!important;border-radius:18px!important;padding:10px!important;box-shadow:none!important;overflow:visible!important;display:flex!important;flex-direction:column!important}'+
'html.jth-cat .s-product-card-entry:hover{border-color:#e2c37a!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-image{position:relative!important;aspect-ratio:1/1!important;height:auto!important;border-radius:16px!important;overflow:hidden!important;background:#fff!important;flex:none!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-image img{width:100%!important;height:100%!important;object-fit:contain!important;padding:3px!important;transition:transform .35s}'+
'html.jth-cat .s-product-card-entry:hover .s-product-card-image img{transform:scale(1.06)}'+
'html.jth-cat .s-product-card-entry .s-product-card-promotion-title{position:absolute!important;top:auto!important;right:auto!important;bottom:6px!important;inset-inline-end:6px!important;inset-inline-start:auto!important;background:#fff!important;color:#9a6408!important;border:1px solid #e7d3a8!important;font-size:11px!important;font-weight:800!important;line-height:1!important;padding:4px 7px!important;border-radius:999px!important;white-space:nowrap;width:auto!important;height:auto!important;box-shadow:none!important}'+
'html.jth-cat .jth-plus{position:absolute;top:16px;inset-inline-start:16px;z-index:2;width:42px;height:42px;border-radius:14px;border:0;background:#0B2E1F;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 18px -8px rgba(11,46,31,.6);transition:background .2s,color .2s,transform .2s}'+
'html.jth-cat .jth-plus svg{width:20px;height:20px}html.jth-cat .jth-plus:hover{background:#E2B64C;color:#0B2E1F;transform:rotate(90deg)}html.jth-cat .jth-plus.busy{opacity:.6;pointer-events:none}'+
'html.jth-cat .s-product-card-entry .s-product-card-content{padding:12px 6px 0!important;display:flex!important;flex-direction:column!important;gap:8px!important;flex:1 1 auto!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-main{display:flex!important;flex-direction:column-reverse!important;gap:4px!important;margin:0!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-subtitle{font-size:12.5px!important;color:#56655c!important;line-height:1.4!important;margin:0!important;opacity:1!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-title{margin:0!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-title a{font-size:15px!important;font-weight:800!important;line-height:1.55!important;color:#0B2E1F!important;white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;min-height:3.1em}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-title{-webkit-line-clamp:unset!important;display:block!important;overflow:visible!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-sub{margin:auto 0 0!important;padding:0!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-price{font-size:19px!important;font-weight:800!important;color:#9a6408!important;margin:0!important;line-height:1.2!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-price *{color:inherit!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-footer{margin-top:8px!important;padding:0!important;background:none!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-footer .s-button-element{height:34px!important;min-height:34px!important;border-radius:10px!important;background:#0B2E1F!important;border-color:#0B2E1F!important;color:#fff!important;font-size:12.5px!important;font-weight:700!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0 10px!important;line-height:1!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-footer .s-button-element:hover{background:#145238!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-content-footer .s-button-text{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;line-height:1!important}'+
'@media (max-width:640px){html.jth-cat .s-product-card-entry{padding:8px!important;border-radius:16px!important}html.jth-cat .jth-plus{top:12px;inset-inline-start:12px;width:36px;height:36px;border-radius:12px}html.jth-cat .jth-plus svg{width:17px;height:17px}'+
'html.jth-cat .s-product-card-entry .s-product-card-content{padding:10px 2px 0!important;gap:6px!important}html.jth-cat .s-product-card-entry .s-product-card-content-title a{font-size:13.5px!important}html.jth-cat .s-product-card-entry .s-product-card-content-subtitle{font-size:11.5px!important}'+
'html.jth-cat .s-product-card-entry .s-product-card-price{font-size:16px!important}html.jth-cat .s-product-card-entry .s-product-card-content-footer .s-button-element{height:32px!important;min-height:32px!important;font-size:12px!important}}';
CSS+="html.jth-cat .jcat [class^=\"pa-\"] { transform-box: fill-box; } html.jth-cat .jcat .pa-ant { transform-origin: 50% 100%; animation: pa-ant 2.6s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-wing { transform-origin: 50% 50%; animation: pa-wing 2.4s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-tail { transform-origin: 100% 100%; animation: pa-tail 2.8s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-sting { transform-origin: 0px 0px; animation: pa-sting 2.6s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-walk { animation: pa-walk 2.8s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-legs { transform-origin: 50% 50%; animation: pa-legs .9s ease-in-out infinite alternate var(--d,0s); } html.jth-cat .jcat .pa-body { transform-origin: 50% 0px; animation: pa-body 2.8s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-pulse { animation: pa-pulse 2.6s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-leaf { transform-origin: 50% 100%; animation: pa-leaf 3.2s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-drop { animation: pa-drop 2.2s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-trail { stroke-dasharray: 1; animation: pa-trail 3.6s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat .pa-spin { transform-origin: 50% 50%; animation: 14s linear 0s infinite normal none running pa-spin; } html.jth-cat .jcat .pa-grow { transform-origin: 50% 100%; animation: pa-grow 3s ease-in-out infinite var(--d,0s); } html.jth-cat .jcat [class^=\"pa-\"] { animation: auto ease 0s 1 normal none running none !important; } html.jth-cat .jcat i svg g[class^=\"pa-\"] { transform-box: fill-box; } html.jth-cat .jcat .pa-body { transform-origin: 50% 50%; } html.jth-cat .jcat .pa-legs { animation-duration: 0.45s; } html.jth-cat .jcat .pa-pulse { transform-origin: 50% 50%; } @keyframes pa-ant { 0%, 100% { transform: rotate(0deg); } 30% { transform: rotate(-7deg); } 70% { transform: rotate(7deg); } } @keyframes pa-wing { 0%, 62%, 100% { transform: scale(1); } 68%, 80% { transform: scale(1, 0.55); } 74%, 86% { transform: scale(1, 1); } } @keyframes pa-tail { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-10deg); } } @keyframes pa-sting { 0%, 70%, 100% { transform: rotate(0deg); } 80% { transform: rotate(-12deg); } 88% { transform: rotate(4deg); } } @keyframes pa-walk { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(-1.5px, -1px); } } @keyframes pa-legs { 0% { transform: rotate(-2.5deg); } 100% { transform: rotate(2.5deg); } } @keyframes pa-body { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(3deg); } } @keyframes pa-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } } @keyframes pa-leaf { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-5deg); } } @keyframes pa-drop { 0%, 100% { transform: translateY(-1.5px); } 50% { transform: translateY(1.5px); } } @keyframes pa-trail { 0% { stroke-dashoffset: 1; } 55%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 0; opacity: 0.2; } } @keyframes pa-spin { 100% { transform: rotate(360deg); } } @keyframes pa-grow { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1, 0.9); } } @keyframes pa-bob { 0%, 100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-2.5px) rotate(-3deg); } 75% { transform: translateY(-1px) rotate(3deg); } } @keyframes pa-ant { 0%, 100% { transform: rotate(0deg); } 30% { transform: rotate(-16deg); } 70% { transform: rotate(16deg); } } @keyframes pa-wing { 0%, 40%, 100% { transform: scale(1); } 48%, 64%, 80% { transform: scale(1, 0.35); } 56%, 72% { transform: scale(1, 1); } } @keyframes pa-tail { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-22deg); } } @keyframes pa-sting { 0%, 55%, 100% { transform: rotate(0deg); } 70% { transform: rotate(-24deg); } 82% { transform: rotate(8deg); } } @keyframes pa-walk { 0%, 100% { transform: translate(0px, 0px) rotate(0deg); } 25% { transform: translate(-3px, -1.5px) rotate(-4deg); } 75% { transform: translate(3px, -1px) rotate(4deg); } } @keyframes pa-legs { 0% { transform: rotate(-7deg); } 100% { transform: rotate(7deg); } } @keyframes pa-body { 0%, 100% { transform: translateX(0px) rotate(0deg); } 25% { transform: translateX(-3px) rotate(-7deg); } 75% { transform: translateX(3px) rotate(7deg); } } @keyframes pa-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.9); } } @keyframes pa-leaf { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-11deg); } } @keyframes pa-drop { 0%, 100% { transform: translateY(-3px); } 50% { transform: translateY(3px); } } @keyframes pa-grow { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1, 0.8); } }";
var st=document.createElement('style');st.id='jth-cat-css';st.textContent=CSS;(document.head||H).appendChild(st);


/* ===== 9 منتجات في الصف (نفس الرئيسية) والفلترة في درج جانبي على الكمبيوتر ===== */
window.__JTH_CATV='3';
function ready(){H.classList.add('jth-ready');if(document.body)document.body.classList.add('jth-ready')}
setTimeout(ready,6000);
var CID=(location.pathname.match(/\/c(\d+)\/?$/)||[])[1];
var CSS2='@media (min-width:1024px){html.jth-cat .s-products-list-wrapper{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:12px!important}}'+
'@media (min-width:1400px){html.jth-cat .s-products-list-wrapper{grid-template-columns:repeat(6,minmax(0,1fr))!important}}'+
'@media (min-width:1800px){html.jth-cat .s-products-list-wrapper{grid-template-columns:repeat(8,minmax(0,1fr))!important}}'+
'@media (min-width:1280px){html.jth-cat .s-product-card-entry .s-product-card-content-title a{font-size:14px!important}html.jth-cat .s-product-card-entry .s-product-card-price{font-size:18px!important}html.jth-cat .jth-plus{top:14px;inset-inline-start:14px;width:38px;height:38px;border-radius:12px}}'+
/* ===== نفس صفحة التصنيف في الموقع القديم ===== */
'html.jth-catwp .nav-header{display:none!important}'+
'html.jth-catwp #jth-catwp{display:block;width:100%;max-width:1760px;margin:22px auto 0;padding:0 20px;box-sizing:border-box}'+
'@media (min-width:1024px){html.jth-cat .container.has-filters{max-width:1760px!important;width:100%!important;padding-inline:20px!important;margin-top:18px!important}'+
'html.jth-cat .container.has-filters>div{gap:20px!important}html.jth-cat .container.has-filters .main-content{margin:0!important}'+
'html.jth-cat salla-filters.filters-menu{width:250px!important;flex:0 0 250px!important;background:#fff!important;border:1px solid #ece5d3!important;border-radius:16px!important;padding:4px 14px 10px!important;position:sticky!important;top:90px!important;max-height:calc(100vh - 110px)!important;overflow:auto!important;scrollbar-width:thin}'+
'html.jth-cat salla-filters.filters-menu::before{content:"تصفية";display:block;font-size:18px;font-weight:800;color:#000;padding:10px 0 8px;border-bottom:1px solid #f0ebdd}'+
'html.jth-cat .prdoucts-list-filters{margin:0 0 12px!important}}'+
'html.jth-cat .s-filters-widget-container{background:none!important;box-shadow:none!important;border:0!important;border-bottom:1px solid #f0ebdd!important;border-radius:0!important;padding:10px 0!important;margin:0!important}'+
'html.jth-cat .s-filters-widget-container:last-child{border-bottom:0!important}'+
'html.jth-cat .s-filters-widget-title{display:flex!important;align-items:center!important;justify-content:space-between!important;background:#0B2E1F!important;color:#fff!important;font-size:14.5px!important;font-weight:800!important;line-height:1!important;padding:0 12px!important;height:40px!important;margin:0!important;border-radius:10px!important;cursor:pointer}'+'html.jth-cat .s-filters-widget-title *{color:#fff!important}'+'html.jth-cat .s-filters-widget-plusminus::before,html.jth-cat .s-filters-widget-plusminus::after{background-color:#E2B64C!important}'+'html.jth-cat .s-filters-option-name{color:#1b2a22!important;font-weight:600!important}'+
'html.jth-cat .s-filters-widget-search-input{height:36px!important;border:1px solid #e1dccd!important;border-radius:10px!important;background:#faf8f2!important;margin-top:10px!important;padding:0 12px!important;font-size:13px!important}'+
'html.jth-cat .s-filters-label{min-height:32px!important;gap:9px!important;font-size:13.5px!important;color:#2c3b32!important;padding:0!important;margin:0!important;align-items:center!important}'+
'html.jth-cat .s-filters-checkbox{width:18px!important;height:18px!important;border-radius:5px!important;border:1.5px solid #c9d2cc!important;accent-color:#0B2E1F;flex:0 0 auto}'+
'html.jth-cat .s-filters-checkbox:checked{background-color:#0B2E1F!important;border-color:#0B2E1F!important}'+
'html.jth-cat .s-filters-label input:checked~span{font-weight:800!important;color:#0B2E1F!important}'+
'html.jth-cat .prdoucts-list-filters select#product-filter,html.jth-cat .prdoucts-list-filters label[for=product-filter],html.jth-cat .prdoucts-list-filters .sort-by-wrapper{display:none!important}'+
'html.jth-cat .prdoucts-list-filters{justify-content:space-between!important}';
var st2=document.createElement('style');st2.id='jth-cat-css2';st2.textContent=CSS2;(document.head||H).appendChild(st2);

/* ===== الهيدر والأقسام وفاحص الخطورة وأزرار الترتيب من الموقع القديم ===== */
if(CID){var CDN='https://offers.jothrah.com/';
 Promise.all([fetch(CDN+'cat/kit.json?v='+window.__JTH_CATV).then(function(r){return r.ok?r.json():null}),fetch(CDN+'cat/c/'+CID+'.json?v='+window.__JTH_CATV).then(function(r){return r.ok?r.json():null})]).then(function(x){var K=x[0],D=x[1];if(!K)return ready();
  var nt=document.querySelector('h1.category_title');var T=((nt&&nt.textContent)||document.title.split('|')[0]||'').replace(/\s+/g,' ').trim();
  function es(v){return String(v).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  if(D&&D.gen&&!D.h){var PF=D.pf;D=null}
  if(!D){D={h:K.hero.replace('<span aria-current="page">المبيدات الزراعية</span>','<span aria-current="page">'+es(T)+'</span>').replace('<h1>المبيدات الزراعية</h1>','<h1>'+es(T)+'</h1>'),hz:false,gen:1,pf:typeof PF!=='undefined'?PF:''}}
  if(D.pf)D.h+=D.pf;
  var crumbs=[].map.call(document.querySelectorAll('salla-breadcrumb a, salla-breadcrumb span, .breadcrumb a'),function(e){return e.textContent}).join(' ');
  if(D.gen&&K.hazh&&D.h.indexOf('data-jhaz')<0&&!/سماد|أسمدة|الأسمدة|بذور|البذور|تربة|محسنات|منظمات النمو|مستلزمات|الصحة العامة|منزلي|حشرات البيت/.test(T+' '+crumbs))D.h+=K.hazh;
  var n=0;(function wait(){var box=document.querySelector('.container.has-filters');if(!box){if(++n<200)return setTimeout(wait,60);return ready()}build(K,D,box,T)})();
 }).catch(ready);
}else ready();
function build(K,D,box,T){if(document.getElementById('jth-catwp'))return;
 H.classList.add('jth-catwp');
 var host=document.createElement('div');host.id='jth-catwp';var R=host.attachShadow({mode:'open'});
 R.innerHTML='<style>'+K.css+'</style><div id="jth-body"><section class="jk j-latest">'+D.h+'</section></div>';
 box.parentNode.insertBefore(host,box);
 var cn=R.querySelector('nav.jk-cats');if(cn&&cn.querySelectorAll('.jk-cat').length<2)cn.remove();
 var BODY=R.getElementById('jth-body');
 var hz=R.querySelector('[data-jhaz]');if(hz)hz.setAttribute('data-src',CDN+'cat/haz.json?v='+window.__JTH_CATV);
 var doc=new Proxy(document,{get:function(t,k){
   if(k==='querySelector')return function(s){return R.querySelector(s)};
   if(k==='querySelectorAll')return function(s){return R.querySelectorAll(s)};
   if(k==='getElementById')return function(i){return R.getElementById(i)};
   if(k==='body')return BODY;if(k==='currentScript')return null;
   var v=t[k];return typeof v==='function'?v.bind(t):v}});
 [K.cats,K.haz,K.pfjs||''].forEach(function(c){try{(new Function('document',c))(doc)}catch(e){try{console.warn('jth-cat',e)}catch(z){}}});
 count(R);ready();
 R.addEventListener('click',function(e){var a=e.target.closest('a[href^="#jadd-"]');if(!a)return;e.preventDefault();var id=+a.getAttribute('href').slice(6);if(!window.salla||!salla.cart)return;a.style.opacity='.6';salla.cart.addItem({id:id,quantity:1}).catch(function(){}).then(function(){a.style.opacity=''})},true);
 var po=R.querySelector('.jphf-out');if(po&&window.MutationObserver){var PRC={};new MutationObserver(function(){var els=[].slice.call(po.querySelectorAll('[data-pr]'));var need=els.map(function(e){return +e.dataset.pr}).filter(function(i,k,a){return PRC[i]==null&&a.indexOf(i)===k});
   function fill(){els.forEach(function(e){var v=PRC[e.dataset.pr];if(v!=null){var i=e.querySelector('i');e.textContent=v;if(i)e.appendChild(i)}})}
   if(!need.length||!window.salla)return fill();salla.api.product.fetch({source:'selected',source_value:need.slice(0,30)}).then(function(r){(r.data||[]).forEach(function(x){var v=x.price&&x.price.amount!=null?x.price.amount:x.price;if(v!=null)PRC[x.id]=Math.round(+v*100)/100});fill()}).catch(function(){})}).observe(po,{childList:true})}
 if(D.gen){var tr=0;(function ic(){if(!LIB){if(++tr<40)setTimeout(ic,250);return}var v=pick(T);var sp=R.querySelector('.jk-hero__ic');if(v&&sp)sp.innerHTML=v})()}
}
sortBar();
/* عدد منتجات القسم من سلة نفسها */
function count(R){var b=R.querySelector('.jk-hero__chips li b');if(!b||!window.salla||!salla.api)return;b.textContent='…';var tot=0,pg=0;
 function next(r){tot+=(r.data||[]).length;pg++;if(r.cursor&&r.cursor.next&&pg<40)return salla.api.request(r.cursor.next.replace(/^https?:\/\/[^/]+\/store\/v1\//,'')).then(next);b.textContent=tot}
 salla.api.product.fetch({source:'categories',source_value:[+CID]}).then(next).catch(function(){b.textContent=''})}
/* أزرار الترتيب (نفس الموقع القديم) وتشغّل ترتيب سلة الأصلي */
function sortBar(){var n=0;(function w(){var row=document.querySelector('.prdoucts-list-filters'),sel=document.getElementById('product-filter');if(!row||!sel){if(++n<100)return setTimeout(w,100);return}if(row.querySelector('#jth-sort'))return;
 var h=document.createElement('div');h.id='jth-sort';var S=h.attachShadow({mode:'open'});
 var B=[['ourSuggest','الأحدث'],['priceFromLowToTop','الأقل سعراً'],['priceFromTopToLow','الأعلى سعراً'],['bestSell','الأكثر طلباً']];
 S.innerHTML='<style>:host{display:block;margin-inline-start:auto;direction:rtl;font-family:JSAR,"IBM Plex Sans Arabic",Tahoma,sans-serif}.s{display:inline-flex;gap:4px;padding:4px;background:#f4f1ea;border:1px solid #e6dfcb;border-radius:12px;overflow-x:auto;scrollbar-width:none;max-width:100%}.s::-webkit-scrollbar{display:none}button{flex:0 0 auto;height:32px;padding:0 14px;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9px;background:none;font:inherit;font-size:13px;font-weight:700;color:#3f4f45;cursor:pointer;line-height:1}button:hover{background:#fff;color:#0B2E1F}button.on{background:#0B2E1F;color:#fff}@media (max-width:640px){button{height:30px;padding:0 11px;font-size:12.5px}}</style><div class="s" role="group" aria-label="الترتيب">'+B.map(function(x){return '<button type="button" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>';
 function mark(){[].forEach.call(S.querySelectorAll('button'),function(b){b.classList.toggle('on',b.dataset.v===(sel.value||'ourSuggest'))})}
 S.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;sel.value=b.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));mark()});
 row.appendChild(h);mark()})()}

/* + فوق الصورة: يضغط زر الإضافة الأصلي حق سلة */
function plus(){[].forEach.call(document.querySelectorAll('.s-product-card-entry'),function(c){if(c.querySelector('.jth-plus'))return;var im=c.querySelector('.s-product-card-image');var bt=c.querySelector('.s-product-card-content-footer button');if(!im||!bt)return;
 var b=document.createElement('button');b.type='button';b.className='jth-plus';b.setAttribute('aria-label','أضف للسلة');b.innerHTML=PLUS;
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var x=c.querySelector('.s-product-card-content-footer button');if(x){b.classList.add('busy');x.click();setTimeout(function(){b.classList.remove('busy')},1500)}});im.appendChild(b)})}

/* أيقونات الأقسام من مكتبة الرئيسية */
var LIB=null,KEY=[
[/القوارض|الفئران|فئران/,'الفئران'],[/الطيور/,'طوارد الطيور'],[/الطائرة/,'الذباب'],[/الزاحفة/,'الصراصير'],
[/النمل الأبيض|الأرضة/,'النمل الأبيض'],[/بق الفراش/,'بق الفراش'],[/الصراصير|صراصير/,'الصراصير'],[/البعوض|بعوض/,'البعوض'],[/الذباب|ذباب/,'الذباب'],[/النمل|نمل/,'النمل'],
[/العقارب|العناكب/,'العقارب والعناكب'],[/البراغيث/,'البراغيث'],[/السمك الفضي/,'السمك الفضي'],[/الخنافس|السوس/,'الخنافس والسوس'],[/الدبابير|النحل/,'النحل والدبابير'],
[/طعوم|طعم/,'الصراصير'],[/نيماتود/,'نيماتودا تعقد الجذور'],[/أكاروس|اكاروس|عنكبوت/,'العنكبوت الأحمر'],[/قواقع|بزاق|حلزون/,'القواقع والبزاق'],
[/فطري|فطريات|أمراض/,'البياض الدقيقي'],[/حشري|حشرات زراعية/,'المن'],[/أعشاب|عشب|حشائش/,'الثيل'],[/نخيل|النخل/,'سوسة النخيل'],
[/ذواب/,'أسمدة ذوّابة'],[/سائل/,'أسمدة سائلة'],[/ورقي|ورقية/,'تغذية ورقية'],[/محبب/,'أسمدة محببة'],[/عضوي/,'أسمدة عضوية'],[/صغرى|حديد|زنك/,'FeZnMn'],
[/أمين/,'أحماض أمينية'],[/طحالب/,'مستخلص طحالب'],[/هيوم|فولف/,'هيوميك وفولفيك'],[/جذور|جذري/,'محفزات الجذور'],[/خضار|خضروات/,'بذور خضار'],[/أعلاف|برسيم/,'بذور أعلاف'],
[/زهور|زينة/,'زهور الزينة'],[/ثيل|نجيل/,'الثيل'],[/حديقة/,'حديقة المنزل'],[/بذور/,'البذور'],[/أسمدة|سماد/,'الأسمدة'],[/منزل|البيت|الصحة العامة/,'حشرات البيت']];
function pick(t){t=t.replace(/\s+/g,' ').trim();if(LIB[t])return LIB[t];for(var i=0;i<KEY.length;i++)if(KEY[i][0].test(t)&&LIB[KEY[i][1]])return LIB[KEY[i][1]];return null}
function icons(){if(!LIB)return;[].forEach.call(document.querySelectorAll('.jcat a'),function(a){if(a.dataset.jthIc)return;var s=a.querySelector('span'),i=a.querySelector('i');if(!s||!i)return;var v=pick(s.textContent);a.dataset.jthIc='1';if(v){i.innerHTML=v;i.style.background='';i.style.overflow=''}})}
fetch('https://offers.jothrah.com/store/pest-icons.json?v=1').then(function(r){return r.json()}).then(function(j){LIB=j;icons()}).catch(function(){});

function run(){plus();icons()}
run();var n=0,iv=setInterval(function(){run();if(++n>40)clearInterval(iv)},400);
if('MutationObserver' in window)new MutationObserver(function(){clearTimeout(window.__jthCatT);window.__jthCatT=setTimeout(run,150)}).observe(document.documentElement,{childList:true,subtree:true});
})();
