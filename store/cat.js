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
'html.jth-cat .jcat i svg{width:80%!important;height:80%!important;overflow:visible}'+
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
var st=document.createElement('style');st.id='jth-cat-css';st.textContent=CSS;(document.head||H).appendChild(st);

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
