/* جذرة | تنبيه ريد بوكس قبل الدفع (في السلة) — مرة وحدة لكل زيارة */
(function(){
	if(window.__JZRBC) return; window.__JZRBC=1;
	var K='jz_rb_seen', go=null;
	function seen(){try{return sessionStorage.getItem(K)==='1';}catch(e){return false;}}
	function mark(){try{sessionStorage.setItem(K,'1');}catch(e){}}
	var css='#jzrb{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,20,14,.55);direction:rtl;font-family:inherit}'+
	'#jzrb .b{width:100%;max-width:440px;background:#fff;border-radius:22px;border-top:6px solid #E2B64C;padding:20px 20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.25);text-align:right;color:#1f2a24}'+
	'#jzrb .l{display:flex;align-items:center;justify-content:center;gap:10px;font-size:22px;font-weight:800;color:#1f2a24}'+
	'#jzrb .l i{width:34px;height:34px;border-radius:9px;background:#e8322b;display:grid;place-items:center}'+
	'#jzrb .l i span{width:18px;height:11px;border:2px solid #fff;border-radius:4px;display:block}'+
	'#jzrb h4{margin:12px 0 10px;text-align:center;font-size:19px;font-weight:800;color:#5a3b00}'+
	'#jzrb ul{margin:0 0 14px;padding:0 18px 0 0;list-style:disc;font-size:15px;line-height:1.8;color:#3a4540}'+
	'#jzrb ul li{margin:0 0 6px}#jzrb ul b{color:#b3261e}'+
	'#jzrb button{display:block;width:100%;height:48px;border-radius:14px;font-size:16px;font-weight:800;cursor:pointer;font-family:inherit;margin-top:10px;background:#0B2E1F;color:#fff;border:0}';
	function show(){
		if(document.getElementById('jzrb')) return;
		if(!document.getElementById('jzrb-css')){var s=document.createElement('style');s.id='jzrb-css';s.textContent=css;document.head.appendChild(s);}
		var m=document.createElement('div');m.id='jzrb';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
		m.innerHTML='<div class="b"><div class="l"><i><span></span></i>ريدبوكس</div><h4>⚠️ تنبيه مهم قبل ما تكمل</h4>'+
		'<p style="margin:0 0 8px;font-size:15px;font-weight:700;color:#1f2a24">إذا بتختار ريد بوكس في خطوة الشحن:</p><ul>'+
		'<li><b>ما فيه توصيل للبيت.</b> طلبك ينحط في أقرب خزانة ريد بوكس لبيتك، وتروح تستلمه بنفسك.</li>'+
		'<li>تقدر تعدّل طلبك قبل الساعة ٦ الصبح بعد ما تطلب. <b>تعديل بس، بدون إلغاء.</b></li>'+
		'<li>إلغاء الطلب يكون عن طريق المتجر فقط.</li>'+
		'<li>الدفع مقدّم، وما فيه دفع عند الاستلام.</li>'+
		'<li>تبغى التوصيل لباب بيتك؟ اختر <b>تريك</b> في خطوة الشحن.</li></ul>'+
		'<button type="button">فهمت، أكمل الطلب</button></div>';
		document.body.appendChild(m);
		m.querySelector('button').onclick=function(){mark();m.remove();if(go){var g=go;go=null;setTimeout(function(){g.click();},30);}};
	}
	var RX=/^(إتمام الطلب|اتمام الطلب|إتمام الشراء|متابعة الدفع|الدفع|Checkout|Proceed to checkout)$/i;
	document.addEventListener('click',function(e){
		if(seen()) return;
		var p=e.composedPath?e.composedPath():[e.target], hit=null;
		for(var i=0;i<p.length&&i<12;i++){var el=p[i];if(!el||el.nodeType!==1)continue;if(el.id==='jzrb')return;
			var tag=el.tagName, t=(el.textContent||'').replace(/\s+/g,' ').trim();
			if((tag==='BUTTON'||tag==='A'||tag==='SALLA-BUTTON'||el.getAttribute('role')==='button')&&(RX.test(t)||(tag==='A'&&/\/checkout/.test(el.getAttribute('href')||'')))){hit=el;break;}}
		if(!hit) return;
		e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();go=hit;show();
	},true);
})();
