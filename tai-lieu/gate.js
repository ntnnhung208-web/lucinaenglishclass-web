/* LEC · Kho tài liệu tặng + khung nhập thông tin (dùng chung cho trang chủ và trang /tai-lieu/)
   Thêm / sửa tài liệu trong mảng LEC_DOCS bên dưới.
   post: link bài viết Facebook để khách bình luận nhận tài liệu (bỏ trống = fanpage Lucina English Class).
   book:'ma-sach' = đọc dạng sách lật trên web (ảnh trong tai-lieu/sach/ma-sach, tạo bằng tai-lieu/tools/pdf2book.py), không cho tải về.
   id: mã tài liệu để gửi link riêng: lucinaenglishclass.com/tai-lieu/<id>/ (thư mục chuyển hướng, tạo bằng tools/mklink.py) hoặc /tai-lieu/?doc=<id>.
   lock:true = tạm khóa (hiện mờ + ổ khóa, không bấm được). Xóa lock:true khi đã đẩy tài liệu vào. */
var LEC_DOCS=[
 {cat:'Phát âm',icon:'👄',id:'bang-44-am-ipa',title:'Bảng 44 âm IPA tiếng Anh cho người mất gốc',desc:'12 nguyên âm đơn, 8 nguyên âm đôi, 24 phụ âm. Mỗi âm có ảnh khẩu hình, cách phát âm, từ ví dụ và lỗi người Việt hay gặp.',type:'Sách lật · 13 trang',book:'bang-44-am-ipa'},
 {cat:'Phát âm',icon:'🔤',id:'luyen-44-am-ipa',title:'Bộ luyện 44 âm IPA có video khẩu hình',desc:'Nguyên âm, phụ âm theo cặp, nghe và chọn từ đúng. Có video khẩu hình từng âm.',type:'Web luyện tập',url:'https://e4b.lucinaenglishclass.com/thuc-hanh/chang-0/',lock:true},
 {cat:'Mất gốc',icon:'🌱',id:'pre-a1-49-bai',title:'Pre-A1: 49 bài xây lại nền tảng',desc:'Bảng chữ cái, số đếm, đại từ, mẫu câu cơ bản. Mỗi bài có audio và bài luyện.',type:'Web luyện tập',url:'https://e4b.lucinaenglishclass.com/thuc-hanh/a0/',lock:true},
 {cat:'Giao tiếp',icon:'👋',id:'nice-to-meet-you',title:'Nice to Meet You: chào hỏi & giới thiệu tên',desc:'Bài thực hành E4B Chặng 1 · Lesson 1: từ, cụm từ, câu, luyện nghe, kiểm tra và trò chơi.',type:'Web luyện tập',url:'https://thuchanh.lucinaenglishclass.com/c1/bai-01/',lock:true},
 {cat:'Lộ trình',icon:'🗺️',id:'hanh-trinh-e4b',title:'Hành trình học E4B trong 80 giây',desc:'Xem cách học trên E4B: lớp học, bài học, Cô Lucy dạy từng câu, web thực hành.',type:'Video + trang',url:'https://e4b.lucinaenglishclass.com/cach-hoc/',lock:true}
];
(function(){
var FANPAGE='https://www.facebook.com/lucinaenglishclass';
var API='https://script.google.com/macros/s/AKfycbyxXfof9UydVQtVo5PqzDZmkCqo0l1NtgxZ1pJbP7dhLtLbmv2dUHMa3fWDbkyAVU1O5w/exec';
var css='.tl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}@media (max-width:960px){.tl-grid{grid-template-columns:1fr 1fr}}@media (max-width:600px){.tl-grid{grid-template-columns:1fr}}'+
'.tlc{display:flex;flex-direction:column;background:#fff;border:1px solid #E9E0F3;border-radius:22px;overflow:hidden;cursor:pointer;transition:transform .2s,box-shadow .2s;text-align:left;font:inherit;color:inherit;padding:0}'+
'.tlc:hover{transform:translateY(-4px);box-shadow:0 24px 46px rgba(59,2,96,.12)}'+
'.tlc .cv{position:relative;aspect-ratio:16/10;background:linear-gradient(135deg,#3B0260,#5D0390 60%,#8B2BC4);display:flex;align-items:flex-end;padding:18px;color:#fff;overflow:hidden}'+
'.tlc .cv::after{content:"";position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:rgba(247,148,29,.35)}'+
'.tlc .cv b{position:relative;z-index:1;font-size:22px;line-height:1.25;font-weight:900;text-wrap:balance}'+
'.tlc .cv i{position:absolute;top:16px;left:16px;z-index:1;font-style:normal;background:rgba(255,255,255,.95);color:#5D0390;border-radius:999px;padding:4px 11px;font-size:12.5px;font-weight:800}'+
'.tlc .cv em{position:absolute;top:12px;right:16px;z-index:1;font-style:normal;font-size:34px}'+
'.tlc .bd{padding:18px 20px 20px;display:flex;flex-direction:column;flex:1}.tlc p{margin:0;color:#5A5270;font-size:15px}'+
'.tlc .ft{margin-top:auto;padding-top:16px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:14.5px}.tlc .ft span{color:#5A5270;font-weight:600;font-size:13.5px}.tlc .ft b{color:#E2580B}'+
'.tlc[hidden]{display:none}'+
'.tlc.lk{cursor:not-allowed;position:relative}.tlc.lk:hover{transform:none;box-shadow:none}'+
'.tlc .lkb{position:absolute;left:50%;top:31%;transform:translate(-50%,-50%);z-index:3;display:flex;align-items:center;gap:8px;background:#fff;color:#3B0260;border-radius:999px;padding:10px 18px;font-weight:900;font-size:15px;box-shadow:0 10px 24px rgba(20,10,40,.25)}'+

'.tl-ov{position:fixed;inset:0;z-index:80;background:rgba(20,10,40,.55);backdrop-filter:blur(3px);display:none;align-items:center;justify-content:center;padding:18px}.tl-ov.on{display:flex}'+
'.tl-gate{width:100%;max-width:460px;max-height:96vh;overflow:auto;background:#fff;border-radius:24px;box-shadow:0 40px 80px rgba(0,0,0,.3);animation:tlpop .22s ease}@keyframes tlpop{from{transform:translateY(14px) scale(.98);opacity:0}}'+
'.tl-gh{background:linear-gradient(135deg,#3B0260,#5D0390);color:#fff;padding:18px 20px;display:flex;gap:14px;align-items:center;position:relative}'+
'.tl-gh .lk{width:44px;height:44px;flex:none;border-radius:14px;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center}'+
'.tl-gh b{display:block;font-size:18px;line-height:1.3}.tl-gh small{display:block;color:#E3D3F5;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}'+
'.tl-gh .x{position:absolute;right:12px;top:12px;background:none;border:0;color:#fff;font-size:22px;cursor:pointer;opacity:.8}'+
'.tl-gb{padding:20px 22px 22px}.tl-gb p{margin:0 0 6px;color:#5A5270;font-size:15px}'+
'.tl-gb label{display:block;font-size:12.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#3B0260;margin:12px 0 6px}'+
'.tl-gb input,.tl-gb select{width:100%;font:inherit;font-size:16px;border:1.5px solid #E9E0F3;border-radius:14px;padding:13px 15px;background:#FCFAFE;color:#1A1230}'+
'.tl-gb input:focus,.tl-gb select:focus{outline:none;border-color:#5D0390;background:#fff;box-shadow:0 0 0 4px rgba(93,3,144,.1)}'+
'.tl-gb button[type=submit]{margin-top:18px;width:100%;min-height:54px;border:0;border-radius:999px;background:#F7941D;color:#2A1300;font:inherit;font-weight:900;font-size:17px;cursor:pointer;box-shadow:0 12px 24px rgba(247,148,29,.35)}'+
'.tl-er{display:none;margin-top:12px;background:#FDECEC;color:#B42318;border-radius:12px;padding:10px 12px;font-weight:700;font-size:14.5px}'+
'.tl-step{display:flex;gap:12px;align-items:flex-start;background:#FFF4E6;border:1.5px dashed #F7941D;border-radius:16px;padding:12px 14px;margin:12px 0 4px}.tl-step b.n{flex:none;width:28px;height:28px;border-radius:50%;background:#E2580B;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px}.tl-step div{font-size:14.5px;line-height:1.5;color:#3A2E52}.tl-step a{display:inline-block;margin-top:8px;background:#1877F2;color:#fff;font-weight:800;text-decoration:none;border-radius:999px;padding:8px 14px;font-size:14px}.tl-hint{font-size:12.5px;color:#5A5270;margin-top:6px;line-height:1.45;text-transform:none;letter-spacing:0;font-weight:500}'+
'.tl-pv{display:flex;gap:8px;margin-top:14px;color:#5A5270;font-size:13px;line-height:1.5}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var ov=document.createElement('div');ov.className='tl-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
ov.innerHTML='<form class="tl-gate" novalidate><div class="tl-gh"><span class="lk"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span><div><b>Nhập thông tin để xem tài liệu</b><small class="tl-d"></small></div><button type="button" class="x" aria-label="Đóng">×</button></div>'+
'<div class="tl-gb"><p>Điền thông tin bên dưới là đọc được tài liệu ngay trên web.</p>'+
'<label>Họ và tên<input name="name" autocomplete="name" required></label>'+
'<label>Số điện thoại (Zalo)<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>'+
'<label>Bạn học tiếng Anh để làm gì?<select name="goal" required><option value="">Chọn mục đích học</option><option>Giao tiếp đời sống, du lịch</option><option>Công việc, phỏng vấn, thăng tiến</option><option>Định cư, du học</option><option>Sửa phát âm</option><option>Mất gốc, học lại từ đầu</option><option>Cho con học</option></select></label>'+
'<button type="submit">📖 Xem tài liệu ngay</button><div class="tl-er" role="alert"></div>'+
'<div class="tl-pv"><span>🛡️</span><span>LEC chỉ dùng thông tin này để gửi tài liệu và tư vấn, không chia sẻ cho bên thứ ba.</span></div></div></form>';
document.body.appendChild(ov);
var gf=ov.querySelector('form'),er=ov.querySelector('.tl-er'),cur=null;
var q=new URLSearchParams(location.search),ref='';try{ref=new URL(document.referrer).hostname}catch(e){}if(/lucinaenglishclass\.com$/.test(ref))ref='';
var uid=function(){return crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2)};
var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
var vid=ls('lec_vid')||uid();ls('lec_vid',vid);
var visit={source:(q.get('utm_source')||'').slice(0,100),medium:'site:trang-chinh',campaign:'tai-lieu',referrer:ref,click:q.has('fbclid')?'facebook':q.has('ttclid')?'tiktok':q.has('gclid')?'google':''};
var post=function(b){return fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b),redirect:'follow',keepalive:true})};
var go=function(d,w){if(w){w.location=d.url}else{location.href=d.url}};
var close=function(){ov.classList.remove('on')};
ov.querySelector('.x').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close()});addEventListener('keydown',function(e){if(e.key==='Escape')close()});
var key=function(d){return 'lec_tl_'+d.title.replace(/\W+/g,'').slice(0,40)};
window.lecOpenDoc=function(d){cur=d;if(ls(key(d))&&d.book){openBook(d);return}if(ls(key(d))){var w=window.open(d.url,'_blank','noopener');if(!w)location.href=d.url;return}
 ov.querySelector('.tl-d').textContent=d.title;
 try{var me=JSON.parse(ls('lec_tl_me')||'{}');['name','phone','goal'].forEach(function(k){if(me[k]&&!gf[k].value)gf[k].value=me[k]})}catch(e){}
er.style.display='none';ov.classList.add('on');setTimeout(function(){gf.name.focus()},50)};
gf.addEventListener('submit',function(e){e.preventDefault();var d=Object.fromEntries(new FormData(gf));
 var bad=!d.name.trim()?'Bạn nhập họ tên nhé.':!/^(\+?84|0)[0-9 .]{8,12}$/.test(d.phone.trim())?'Số điện thoại chưa đúng, bạn kiểm tra lại nhé.':!d.goal?'Bạn chọn mục đích học nhé.':'';
 if(bad){er.textContent=bad;er.style.display='block';er.scrollIntoView({block:'nearest',behavior:'smooth'});return}
 var w=cur.book?null:window.open('about:blank','_blank');var b=gf.querySelector('button[type=submit]');b.disabled=true;b.textContent='Đang mở tài liệu…';
 post({action:'leads',id:uid(),vid:vid,mode:'tai-lieu',name:d.name.trim(),phone:d.phone.trim(),course:'[Trang chính] Tài liệu: '+cur.title+(DL&&DL===cur.id?' (link riêng)':'')+' · Mục tiêu: '+d.goal,visit:visit}).catch(function(){})
 .finally(function(){ls(key(cur),'1');ls('lec_tl_me',JSON.stringify({name:d.name,phone:d.phone,goal:d.goal}));close();b.disabled=false;b.textContent='📖 Xem tài liệu ngay';if(cur.book)openBook(cur);else go(cur,w)})});

/* ===== Sách lật: chỉ hiển thị ảnh từng trang (không có file PDF, không nút tải) ===== */
var BASE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^\/]*$/,'');
var bcss='.tl-bk{position:fixed;inset:0;z-index:90;background:#1A1230;display:none;flex-direction:column;color:#fff;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tl-bk.on{display:flex}'+
'.tl-bkh{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#2A1645}.tl-bkh b{flex:1;font-size:16px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tl-bkh .pn{font-weight:700;color:#E3D3F5;font-size:14px;white-space:nowrap}'+
'.tl-bkh button{background:rgba(255,255,255,.14);border:0;color:#fff;width:40px;height:40px;border-radius:12px;font-size:22px;cursor:pointer}'+
'.tl-bks{flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;padding:12px}'+
'.tl-bks .pg{background:#fff;overflow:hidden}.tl-bks .pg img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;-webkit-user-drag:none}'+
'.tl-bks .wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}.tl-bks .wm span{transform:rotate(-30deg);color:rgba(93,3,144,.10);font-weight:900;font-size:clamp(14px,3vw,24px);text-align:center;line-height:1.4}'+
'.tl-bkf{display:flex;align-items:center;justify-content:center;gap:14px;padding:10px 16px 14px}.tl-bkf button{font:inherit;font-weight:800;font-size:15px;border:0;border-radius:999px;padding:11px 20px;cursor:pointer;background:#F7941D;color:#2A1300}.tl-bkf button.g{background:rgba(255,255,255,.14);color:#fff}'+
'.tl-zm{position:absolute;inset:0;overflow:auto;background:#1A1230;z-index:5;padding:12px;display:none}.tl-zm.on{display:block}.tl-zm>div{position:relative;max-width:980px;margin:0 auto;background:#fff}@media (max-width:819px){.tl-zm>div{width:200%;max-width:none}}.tl-zm img{width:100%;display:block;pointer-events:none}'+
'.tl-bkl{color:#E3D3F5;font-weight:700}@media print{body *{display:none!important}}';
var bst=document.createElement('style');bst.textContent=bcss;document.head.appendChild(bst);
var bk=document.createElement('div');bk.className='tl-bk';bk.setAttribute('role','dialog');bk.setAttribute('aria-modal','true');
bk.innerHTML='<div class="tl-bkh"><b></b><span class="pn"></span><button type="button" class="bs" aria-label="Bật/tắt tiếng lật trang" title="Bật/tắt tiếng lật trang">🔊</button><button type="button" class="bz" aria-label="Phóng to trang" title="Phóng to trang">🔍</button><button type="button" class="bx" aria-label="Đóng">×</button></div><div class="tl-bks"></div><div class="tl-bkf"><button type="button" class="g bp">‹ Trang trước</button><button type="button" class="bn">Trang sau ›</button></div>';
document.body.appendChild(bk);
['contextmenu','dragstart','copy'].forEach(function(t){bk.addEventListener(t,function(e){e.preventDefault()})});
var pf=null,loadPF=null;
function needPF(){return loadPF||(loadPF=new Promise(function(ok,no){if(window.St)return ok();var x=document.createElement('script');x.src=BASE+'page-flip.js';x.onload=ok;x.onerror=no;document.head.appendChild(x)}))}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function closeBook(){bk.classList.remove('on');document.body.style.overflow='';if(pf){try{pf.destroy()}catch(e){}pf=null}bk.querySelector('.tl-bks').innerHTML=''}
bk.querySelector('.bx').onclick=closeBook;addEventListener('keydown',function(e){if(!bk.classList.contains('on'))return;if(e.key==='Escape')closeBook();if(e.key==='ArrowRight'&&pf)pf.flipNext();if(e.key==='ArrowLeft'&&pf)pf.flipPrev();if((e.ctrlKey||e.metaKey)&&/^[sp]$/i.test(e.key))e.preventDefault()});
var actx=null,sndOn=ls('lec_tl_snd')!=='0';
function flipSnd(){if(!sndOn)return;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
 var sr=actx.sampleRate,d=.42,b=actx.createBuffer(1,Math.floor(sr*d),sr),c=b.getChannelData(0);
 for(var i=0;i<c.length;i++){var t=i/sr,e=t<.03?t/.03:Math.exp(-(t-.03)*8);c[i]=(Math.random()*2-1)*e*(.55+.45*Math.abs(Math.sin(t*38)))}
 var src=actx.createBufferSource();src.buffer=b;var bp=actx.createBiquadFilter();bp.type='bandpass';bp.frequency.setValueAtTime(1800,actx.currentTime);bp.frequency.linearRampToValueAtTime(3800,actx.currentTime+d);bp.Q.value=.7;
 var hp=actx.createBiquadFilter();hp.type='highpass';hp.frequency.value=500;var g=actx.createGain();g.gain.value=.55;src.connect(bp);bp.connect(hp);hp.connect(g);g.connect(actx.destination);src.start()}catch(e){}}
bk.querySelector('.bs').onclick=function(){sndOn=!sndOn;ls('lec_tl_snd',sndOn?'1':'0');this.textContent=sndOn?'🔊':'🔇'};
bk.querySelector('.bz').onclick=function(){var z=bk.querySelector('.tl-zm');if(!z||!pf)return;if(z.classList.toggle('on')){var i=pf.getCurrentPageIndex(),im=bk.querySelectorAll('.tl-bks .pg img')[i];z.innerHTML='<div><img src="'+(im?im.src:'')+'" alt="" draggable="false">'+z.dataset.wm+'</div>';z.scrollTop=0;z.scrollLeft=0;this.textContent='↩'}else this.textContent='🔍'};
bk.querySelector('.bp').onclick=function(){if(pf)pf.flipPrev()};bk.querySelector('.bn').onclick=function(){if(pf)pf.flipNext()};
function openBook(d){var dir=BASE+'sach/'+d.book+'/',stage=bk.querySelector('.tl-bks'),pn=bk.querySelector('.pn');
 bk.querySelector('.tl-bkh b').textContent=d.title;pn.textContent='';stage.innerHTML='<span class="tl-bkl">Đang mở sách…</span>';bk.classList.add('on');document.body.style.overflow='hidden';
 var me={};try{me=JSON.parse(ls('lec_tl_me')||'{}')}catch(e){}
 var wm='<div class="wm"><span>E4B Lucina English Class<br>'+esc(me.name||'')+'</span></div>';
 Promise.all([fetch(dir+'book.json').then(function(r){return r.json()}),needPF()]).then(function(r){var m=r[0];
  var aw=stage.clientWidth-24,ah=stage.clientHeight-24,two=innerWidth>=820,ratio=m.h/m.w;
  var pw=Math.floor(Math.min(two?aw/2:aw,ah/ratio)),ph=Math.floor(pw*ratio);
  var h='';for(var i=1;i<=m.pages;i++)h+='<div class="pg"><img src="'+dir+('00'+i).slice(-3)+'.webp" alt="Trang '+i+'" loading="'+(i<5?'eager':'lazy')+'" draggable="false">'+wm+'</div>';
  stage.innerHTML='<div class="fb">'+h+'</div><div class="tl-zm"></div>';stage.querySelector('.tl-zm').dataset.wm=wm;bk.querySelector('.bz').textContent='🔍';
  pf=new St.PageFlip(stage.querySelector('.fb'),{width:pw,height:ph,size:'fixed',showCover:true,usePortrait:true,maxShadowOpacity:.35,mobileScrollSupport:false,flippingTime:700});
  pf.loadFromHTML(stage.querySelectorAll('.pg'));
  var up=function(){pn.textContent='Trang '+(pf.getCurrentPageIndex()+1)+' / '+m.pages};up();pf.on('flip',up);pf.on('changeState',function(e){if(e.data==='flipping')flipSnd()});bk.querySelector('.bs').textContent=sndOn?'🔊':'🔇';
 }).catch(function(){stage.innerHTML='<span class="tl-bkl">Chưa mở được sách. Bạn tải lại trang rồi thử lại nhé.</span>'})}
window.lecOpenBook=openBook;
window.lecRenderDocs=function(el,limit){var list=LEC_DOCS.slice(0,limit||LEC_DOCS.length);
 var LK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
 el.innerHTML=list.map(function(d,i){return '<button class="tlc'+(d.lock?' lk':'')+'" data-i="'+i+'" data-c="'+d.cat+'"'+(d.lock?' aria-disabled="true"':'')+'>'+(d.lock?'<span class="lkb">'+LK+'Tạm khóa</span>':'')+'<div class="cv"><i>'+d.cat+'</i><em>'+d.icon+'</em><b>'+d.title+'</b></div><div class="bd"><p>'+d.desc+'</p><div class="ft"><span>'+d.type+'</span><b>'+(d.lock?'Sắp mở':d.book?'📖 Đọc ngay →':'Xem miễn phí →')+'</b></div></div></button>'}).join('');
 el.addEventListener('click',function(e){var c=e.target.closest('.tlc');if(c&&!c.classList.contains('lk'))window.lecOpenDoc(LEC_DOCS[+c.dataset.i])})};
/* Link riêng từng tài liệu: ?doc=<id> → mở thẳng form nhận tài liệu đó */
var DL=q.get('doc')||'';
if(DL){var runDL=function(){var d=LEC_DOCS.filter(function(x){return x.id===DL&&!x.lock})[0];if(!d)return;var g=document.getElementById('tl-grid')||document.querySelector('.tl-grid');if(g&&g.scrollIntoView)g.scrollIntoView({block:'start'});setTimeout(function(){window.lecOpenDoc(d)},250)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',runDL);else setTimeout(runDL,0)}
window.lecTrackVisit=function(medium,campaign){try{post(Object.assign({action:'visits',id:uid(),vid:vid},visit,{medium:medium,campaign:campaign||''})).catch(function(){})}catch(e){}};
})();
