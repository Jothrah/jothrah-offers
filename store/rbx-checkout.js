/* جذرة | تنبيه ريد بوكس في صفحة الدفع */
(function(){
	if(!/\/checkout/i.test(location.pathname)) return;
	var RB=/ريد ?بوكس|redbox/i, TR=/تريك|trik/i, ack=false, pend=null;
	var css='#jzrb{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,20,14,.55);direction:rtl;font-family:inherit}'+
	'#jzrb .b{width:100%;max-width:440px;background:#fff;border-radius:22px;border-top:6px solid #E2B64C;padding:20px 20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.25);text-align:right;color:#1f2a24}'+
	'#jzrb .l{display:flex;align-items:center;justify-content:center;gap:10px;font-size:22px;font-weight:800;color:#1f2a24}'+
	'#jzrb .l i{width:34px;height:34px;border-radius:9px;background:#e8322b;display:grid;place-items:center}'+
	'#jzrb .l i span{width:18px;height:11px;border:2px solid #fff;border-radius:4px;display:block}'+
	'#jzrb h4{margin:12px 0 10px;text-align:center;font-size:19px;font-weight:800;color:#5a3b00}'+
	'#jzrb ul{margin:0 0 16px;padding:0 18px 0 0;list-style:disc;font-size:15px;line-height:1.8;color:#3a4540}'+
	'#jzrb ul li{margin:0 0 6px}#jzrb ul b{color:#b3261e}'+
	'#jzrb button{display:block;width:100%;height:50px;border-radius:14px;font-size:16px;font-weight:800;cursor:pointer;font-family:inherit;margin-top:10px}'+
	'#jzrb .ok{background:#0B2E1F;color:#fff;border:0}#jzrb .no{background:#fff;color:#0B2E1F;border:2px solid #0B2E1F}';
	function box(el){var c=el,p=el;for(var i=0;i<6&&c;i++){var t=(c.textContent||'');if(RB.test(t)&&TR.test(t))return p;if(t.trim().length>6)return c;p=c;c=c.parentElement;}return p;}
	function opts(){
		var out=[];
		[].forEach.call(document.querySelectorAll('input[type=radio]'),function(r){var c=r.closest('label')||box(r);out.push({el:r,box:c,on:r.checked});});
		if(!out.length)[].forEach.call(document.querySelectorAll('[role=radio]'),function(r){out.push({el:r,box:box(r),on:r.getAttribute('aria-checked')==='true'});});
		return out.filter(function(o){var t=(o.box&&o.box.textContent)||'';return RB.test(t)||TR.test(t);});
	}
	function sel(){var o=opts();for(var i=0;i<o.length;i++)if(o[i].on)return RB.test(o[i].box.textContent)?'rb':'tr';if(!o.length){var t=document.body.innerText||'',a=t.indexOf('شركة الشحن'),b=a>-1?t.indexOf('الدفع',a+10):-1;if(a>-1){var seg=t.slice(a,b>a?b:a+400);if(RB.test(seg))return 'rb';if(TR.test(seg))return 'tr';}}return null;}
	function pickTrik(){var o=opts();for(var i=0;i<o.length;i++){if(TR.test(o[i].box.textContent)&&!RB.test(o[i].box.textContent)){(o[i].el.click?o[i].el:o[i].box).click();return true;}}return false;}
	function close(){var m=document.getElementById('jzrb');if(m)m.remove();}
	function show(){
		if(document.getElementById('jzrb'))return;
		if(!document.getElementById('jzrb-css')){var s=document.createElement('style');s.id='jzrb-css';s.textContent=css;document.head.appendChild(s);}
		var m=document.createElement('div');m.id='jzrb';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
		m.innerHTML='<div class="b"><div class="l"><i><span></span></i>ريدبوكس</div><h4>⚠️ تنبيه مهم قبل ما تكمل</h4><ul>'+
		'<li><b>ما فيه توصيل للبيت.</b> طلبك ينحط في أقرب خزانة ريد بوكس لبيتك، وتروح تستلمه بنفسك.</li>'+
		'<li>تقدر تعدّل طلبك قبل الساعة ٦ الصبح بعد ما تطلب. <b>تعديل بس، بدون إلغاء.</b></li>'+
		'<li>إلغاء الطلب يكون عن طريق المتجر فقط.</li>'+
		'<li>الدفع مقدّم، وما فيه دفع عند الاستلام.</li></ul>'+
		'<button type="button" class="ok">فهمت، أكمل بريد بوكس</button><button type="button" class="no">أبغى توصيل للبيت (تريك)</button></div>';
		document.body.appendChild(m);
		m.querySelector('.ok').onclick=function(){ack=true;close();if(pend){var p=pend;pend=null;setTimeout(function(){p.click();},30);}};
		m.querySelector('.no').onclick=function(){pend=null;close();if(pickTrik())return;var ed=[].filter.call(document.querySelectorAll('button,[role=button],a'),function(b){if(!/تعديل/.test(b.textContent||''))return false;var c=b;for(var i=0;i<6&&c;i++){var t=c.textContent||'';if(/شركة الشحن/.test(t))return !/عنوان التوصيل/.test(t);c=c.parentElement;}return false;})[0];if(ed){ed.click();var n=0,iv=setInterval(function(){if(pickTrik()||++n>20)clearInterval(iv);},250);}};
	}
	document.addEventListener('click',function(e){
		var t=e.target; if(!t||!t.closest||t.closest('#jzrb')) return;
		var btn=t.closest('button,[role=button]');
		if(btn&&/تأكيد شركة الشحن|اختيار شركة الشحن|متابعة|إتمام|اتمام|إكمال|اكمال|ادفع|Pay/i.test(btn.textContent||'')&&!ack&&sel()==='rb'){e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();pend=btn;show();return;}
		var hit=opts().filter(function(o){return o.box&&o.box.contains(t);})[0];
		if(hit&&RB.test(hit.box.textContent)){ack=false;setTimeout(function(){if(sel()==='rb')show();},60);}
	},true);
})();
