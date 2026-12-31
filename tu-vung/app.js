/* LEC · Từ vựng theo chủ đề (lucinaenglishclass.com/tu-vung/)
   Quy tắc mở bài: 3 bài đầu mỗi level miễn phí; học xong bài trước mới mở bài sau;
   từ bài 4 cần điền họ tên, email, SĐT, mục đích học (gửi về trang quản trị, mục leads, mode "tu-vung").
   Phiên học giữ 7 ngày kể từ lần học gần nhất; quá 7 ngày không học thì phải đăng nhập lại. */
(function(){
var API='https://script.google.com/macros/s/AKfycbyxXfof9UydVQtVo5PqzDZmkCqo0l1NtgxZ1pJbP7dhLtLbmv2dUHMa3fWDbkyAVU1O5w/exec';
var E4B='https://e4b.lucinaenglishclass.com/?utm_source=tu-vung&utm_medium=web&utm_campaign=';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var hlb=function(s){return esc(s).replace(/\{([^}]*)\}/g,'<mark>$1</mark>')};
var hls=function(s){return String(s).split(/(\{[^}]*\})/).map(function(p){if(p[0]==='{')return esc(p.slice(1,-1));return /[A-Za-z0-9]/.test(p)?p.replace(/^(\s*)(.*?)([\s.,?!]*)$/,function(m,a,b,c){return esc(a)+'<mark>'+esc(b)+'</mark>'+esc(c)}):esc(p)}).join('')};
var plain=function(s){return String(s).replace(/[{}]/g,'')};
var shuf=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a};
var SPK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 010 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
var PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* ---------- lưu tiến độ (trên trình duyệt) ---------- */
var KEY='lec_tv';
function get(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
var S=get();S.done=S.done||{};S.pts=S.pts||0;S.heard=S.heard||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var WEEK=7*864e5;
function isLead(){return !!(S.acc&&S.acc.email&&Date.now()-(S.acc.t||0)<=WEEK)}
function expired(){return !!(S.acc&&S.acc.email&&Date.now()-(S.acc.t||0)>WEEK)}
function touchAcc(){if(isLead()){S.acc.t=Date.now();save()}}
function dkey(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function yest(){var y=new Date();y.setDate(y.getDate()-1);return dkey(y)}
function touchStreak(){var t=dkey(new Date());if(S.last===t)return;S.streak=(S.last===yest())?(S.streak||0)+1:1;S.last=t;save()}
function streak(){return (S.last===dkey(new Date())||S.last===yest())?(S.streak||0):0}
function status(lv,i,free){ // 'open' | 'prev' (cần học xong bài trước) | 'lead' (cần điền thông tin)
  if(i>1&&!S.done[lv+'-'+(i-1)])return 'prev';
  if(i>free&&!isLead())return 'lead';
  return 'open'}

/* ---------- gửi dữ liệu ---------- */
var uid=function(){return crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2)};
var vid;try{vid=localStorage.getItem('lec_vid')||uid();localStorage.setItem('lec_vid',vid)}catch(e){vid=uid()}
function post(b){try{return fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b),redirect:'follow',keepalive:true})}catch(e){return Promise.resolve()}}
var q=new URLSearchParams(location.search),ref='';try{ref=new URL(document.referrer).hostname}catch(e){}if(/lucinaenglishclass\.com$/.test(ref))ref='';
var visit={source:(q.get('utm_source')||'').slice(0,100),referrer:ref,click:q.has('fbclid')?'facebook':q.has('ttclid')?'tiktok':q.has('gclid')?'google':''};
function track(campaign){post(Object.assign({action:'visits',id:uid(),vid:vid},visit,{medium:'site:tu-vung',campaign:campaign})).catch(function(){})}

/* ---------- khung điền thông tin mở khóa ---------- */
function leadForm(label,onOk,canClose){
  var re=expired(),A=S.acc||{};
  var ov=document.createElement('div');ov.className='ov';
  var goals=['Giao tiếp đời sống, du lịch','Công việc, phỏng vấn, thăng tiến','Định cư, du học','Thi chứng chỉ (IELTS, TOEIC…)','Sửa phát âm','Mất gốc, học lại từ đầu','Cho con học'];
  ov.innerHTML='<form class="gate" novalidate><div class="gh"><span class="lk">'+(re?'⏰':'🔑')+'</span><div><b>'+(re?'Đăng nhập lại để học tiếp':'Mở khóa miễn phí toàn bộ bài học')+'</b><small>'+esc(label)+'</small></div></div>'+
  '<div class="gb"><p>'+(re?'Đã hơn <b>7 ngày</b> bạn chưa vào học nên phiên học đã hết hạn. Nhập lại email và số điện thoại để học tiếp, tiến độ cũ vẫn được giữ nguyên.':'Bạn đã học xong 3 bài trải nghiệm. Điền thông tin là mở tiếp các bài sau, <b>hoàn toàn miễn phí</b>. Phiên học giữ trong <b>7 ngày</b> kể từ lần học gần nhất, cứ học đều là không phải đăng nhập lại.')+'</p>'+
  (re?'':'<label>Họ và tên<input name="name" autocomplete="name" required></label>')+
  '<label>Email<input name="email" type="email" autocomplete="email" inputmode="email" required></label>'+
  '<label>Số điện thoại (Zalo)<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>'+
  (re?'':'<label>Nhu cầu học tiếng Anh<select name="goal" required><option value="">Chọn nhu cầu của bạn</option>'+goals.map(function(g){return '<option>'+g+'</option>'}).join('')+'</select></label>')+
  '<button type="submit" class="sub">'+(re?'🔓 Đăng nhập và học tiếp':'🔓 Mở khóa và học tiếp')+'</button><div class="er" role="alert"></div>'+
  '<div class="pv"><span>🛡️</span><span>LEC chỉ dùng thông tin này để hỗ trợ việc học và tư vấn, không chia sẻ cho bên thứ ba.</span></div>'+
  '<a class="alt" href="'+(canClose?'#':'../../')+'">'+(canClose?'Để sau':'← Về danh sách bài')+'</a></div></form>';
  document.body.appendChild(ov);
  var f=ov.querySelector('form'),er=ov.querySelector('.er');
  if(canClose)ov.querySelector('.alt').onclick=function(e){e.preventDefault();ov.remove()};
  f.onsubmit=function(e){e.preventDefault();
    var d={name:re?(A.name||''):f.name.value.trim(),email:f.email.value.trim().toLowerCase(),phone:f.phone.value.replace(/[\s.\-]/g,''),goal:re?(A.goal||''):f.goal.value};
    var bad=!re&&!d.name?'Bạn nhập họ tên giúp LEC nhé.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)?'Email chưa đúng, bạn kiểm tra lại nhé.':!/^(0|\+?84)\d{9,10}$/.test(d.phone)?'Số điện thoại chưa đúng, bạn kiểm tra lại nhé.':!re&&!d.goal?'Bạn chọn nhu cầu học nhé.':'';
    if(bad){er.textContent=bad;er.style.display='block';return}
    var b=f.querySelector('.sub');b.disabled=true;b.textContent=re?'Đang đăng nhập…':'Đang mở khóa…';
    post({action:'leads',id:uid(),vid:vid,mode:'tu-vung',name:d.name,phone:d.phone,email:d.email,course:'[Từ vựng theo chủ đề] '+(re?'Đăng nhập lại':'Mở khóa')+' · '+label+' · Email: '+d.email+' · Nhu cầu: '+d.goal,visit:Object.assign({medium:'site:tu-vung',campaign:re?'dang-nhap-lai':'mo-khoa'},visit)}).catch(function(){})
    .finally(function(){d.t=Date.now();S.acc=d;save();try{localStorage.setItem('lec_tl_me',JSON.stringify({name:d.name,phone:d.phone}))}catch(e){}ov.remove();onOk&&onOk()})};
  setTimeout(function(){(f.name||f.email).focus()},50);
}

/* =================== TRANG DANH SÁCH =================== */
if(window.HUB){
  var H=window.HUB,cur=(location.hash||'').slice(1);
  if(!H.levels.some(function(l){return l.k===cur}))cur=H.levels[0].k;
  var tot=0,dn=0,ws=0;H.levels.forEach(function(l){l.lessons.forEach(function(x){tot++;if(S.done[l.k+'-'+x.i]){dn++;ws+=x.w}})});
  $('#kPts').textContent=S.pts||0;$('#kStr').textContent=streak();$('#kDone').textContent=dn;$('#kWords').textContent=ws;
  var draw=function(){
    $('#tabs').innerHTML=H.levels.map(function(l){var d=l.lessons.filter(function(x){return S.done[l.k+'-'+x.i]}).length;
      return '<button class="tab'+(l.k===cur?' on':'')+'" data-k="'+l.k+'" style="--tc:'+l.c+'"><b>'+esc(l.name)+'</b><small>'+esc(l.sub)+'</small></button>'}).join('');
    var L=H.levels.filter(function(l){return l.k===cur})[0];
    $('#lgrid').innerHTML=L.lessons.map(function(x){var st=status(L.k,x.i,L.free||H.free),dd=S.done[L.k+'-'+x.i];
      var right=dd?'<span class="stars-s">'+'★'.repeat(dd.s)+'</span> '+dd.p+'%':st==='open'?'Học ngay →':st==='lead'?(expired()?'⏰ Đăng nhập lại để học':'🔑 Mở khóa miễn phí'):'🔒 Học xong bài '+(x.i-1)+' sẽ mở khóa';
      return '<a class="lc'+(st==='prev'?' lk':'')+(st==='lead'?' lead':'')+'" style="--tc:'+L.c+'" href="'+(st==='prev'?'#'+L.k:L.k+'/'+x.slug+'/')+'" data-st="'+st+'" data-i="'+x.i+'">'+
        (x.i<=(L.free||H.free)?'<span class="free">Miễn phí</span>':'')+'<span class="n">Bài '+x.i+'</span><span class="en">'+esc(x.en)+'</span><span class="vi">'+esc(x.vi)+'</span>'+
        '<span class="ft"><span>'+x.w+' từ · '+x.s+' câu mẫu</span><span class="st">'+right+'</span></span></a>'}).join('')||'<p>Đang cập nhật.</p>';
  };
  draw();
  $('#tabs').onclick=function(e){var b=e.target.closest('.tab');if(!b)return;cur=b.dataset.k;history.replaceState(null,'','#'+cur);draw()};
  $('#lgrid').onclick=function(e){var a=e.target.closest('.lc');if(!a)return;
    if(a.dataset.st==='prev'){e.preventDefault();a.querySelector('.st').textContent='🔒 Học xong bài '+(a.dataset.i-1)+' sẽ mở khóa bài này';return}
    if(a.dataset.st==='lead'){e.preventDefault();var href=a.getAttribute('href');leadForm('Bài '+a.dataset.i,function(){location.href=href},true)}};
  track('hub');
  return;
}

/* =================== TRANG BÀI HỌC =================== */
var T=window.TV;if(!T)return;
document.documentElement.style.setProperty('--c',T.c);
var LK=T.lv+'-'+T.i,voice='f';try{voice=localStorage.getItem('lec_tv_v')||'f'}catch(e){}
var A=new Audio(),busy=null;
function play(u){return new Promise(function(res){try{A.pause()}catch(e){}if(busy)busy();var done=false,fin=function(){if(done)return;done=true;busy=null;res()};busy=fin;A=new Audio(u+'_'+voice+'.mp3');A.onended=fin;A.onerror=fin;A.play().catch(fin);setTimeout(fin,9000)})}
function updPts(){$('#pts').textContent=S.pts}
function heardNew(u){if(S.heard[u])return;S.heard[u]=1;S.pts++;save();updPts()}

/* ----- dựng các màn ----- */
var W=T.W,LD=T.LD,SC=[],i;
SC.push({t:'cover'});
for(i=0;i<W.length;i+=4)SC.push({t:'words',items:W.slice(i,i+4),k:Math.ceil(W.length/4),j:i/4+1});
SC.push({t:'pick'});
for(i=0;i<LD.length;i+=4)SC.push({t:'phr',items:LD.slice(i,i+4),k:Math.ceil(LD.length/4),j:i/4+1});
(T.ST||[]).forEach(function(x,k){SC.push({t:'pat',st:x,j:k+1,k:T.ST.length})});
SC.push({t:'self'});SC.push({t:'listen'});SC.push({t:'fillq'});SC.push({t:'res'});
var N=SC.length,si=0,R={},wrong={},QN=Math.min(6,W.length);
$('#bar').innerHTML=SC.map(function(){return '<i></i>'}).join('');
function bar(){$$('#bar i').forEach(function(b,k){b.className=k<si?'d':k===si?'c':''})}
var scr=$('#scr'),nx=$('#next');

function head(eb,h,lead,meter){return '<div class="hd"><div><span class="eb">'+eb+'</span><h1>'+h+'</h1>'+(lead?'<p class="lead">'+lead+'</p>':'')+'</div>'+(meter?'<div class="meter"><span id="mt">0%</span><span class="mb"><i id="mbi"></i></span></div>':'')+'</div>'}
function setMeter(p){var m=$('#mt');if(m){m.textContent=Math.round(p)+'%';$('#mbi').style.width=p+'%'}}

function render(){
  var s=SC[si];scr.scrollTop=0;try{scrollTo(0,0)}catch(e){}
  scr.style.animation='none';void scr.offsetHeight;scr.style.animation='';
  $('#cnt').textContent=(si+1)+' / '+N;$('#prev').disabled=si===0;
  nx.disabled=false;nx.innerHTML=si===0?'Bắt đầu học →':'Tiếp →';nx.onclick=function(){go(1)};
  bar();
  if(s.t==='cover'){
    var imgs=W.filter(function(w){return w.img}).slice(0,6);
    scr.innerHTML='<div class="cover"><div><span class="eb">'+esc(T.lvname)+' · Bài '+T.i+'</span><div class="big">'+esc(T.en)+'</div><div class="vi">'+esc(T.vi)+'</div>'+
      '<div class="stats"><span class="chip">📚 '+W.length+' từ vựng</span><span class="chip">🧩 '+(T.ST||[]).length+' mẫu câu</span><span class="chip">💬 '+LD.length+' câu</span><span class="chip o">⏱ ~10 phút</span></div>'+
      '<ul class="goals">'+(T.goals||[]).map(function(g){return '<li>'+esc(g)+'</li>'}).join('')+'<li>Có chấm điểm sau mỗi màn, tích điểm chăm chỉ</li></ul>'+
      '<button class="bigbtn p" id="go">▶ Bắt đầu học</button><p class="e4bnote">Từ vựng và câu trong bài này nằm trong <b>khóa E4B</b> cùng Cô Lucy.</p></div>'+
      (imgs.length>=3?'<div class="collage">'+imgs.map(function(w){return '<img src="'+w.img+'" alt="'+esc(w.en)+'" loading="lazy">'}).join('')+'</div>':'<div></div>')+'</div>';
    $('#go').onclick=function(){go(1)};
  }
  else if(s.t==='words'){
    scr.innerHTML=head('Học từ '+s.j+'/'+s.k,'Bấm vào từng từ để nghe và đọc theo','Nghe xong cả '+s.items.length+' từ là đạt 100% màn này.',1)+
      '<div class="fill"><div class="grid">'+s.items.map(function(w,k){return '<button class="wc'+(S.heard[w.a]?' heard':'')+'" data-k="'+k+'">'+(w.img?'<img class="im" src="'+w.img+'" alt="" loading="lazy">':'')+
      '<span class="tx"><div class="en">'+esc(w.en)+'</div><div class="ipa">'+esc(w.ipa)+'</div><div class="vi">'+esc(w.vi)+'</div></span><span class="spk">'+SPK+'</span><span class="ok">✓</span></button>'}).join('')+'</div>'+
      '<div class="btns"><button class="bigbtn w" id="all">▶ Nghe lần lượt cả '+s.items.length+' từ</button></div></div>';
    var cs=$$('.wc',scr),seen={};
    var mk=function(){R[si]=Object.keys(seen).length/s.items.length*100;setMeter(R[si])};
    s.items.forEach(function(w,k){if(S.heard[w.a])seen[k]=1});mk();
    var say=function(k){var c=cs[k];cs.forEach(function(x){x.classList.remove('cur')});c.classList.add('cur','heard');seen[k]=1;heardNew(s.items[k].a);mk();return play(s.items[k].a).then(function(){c.classList.remove('cur')})};
    cs.forEach(function(c,k){c.onclick=function(){say(k)}});
    $('#all').onclick=function(){var k=0,tok=si;(function nxt(){if(k>=cs.length||tok!==si)return;say(k++).then(function(){setTimeout(nxt,350)})})()};
  }
  else if(s.t==='phr'){
    scr.innerHTML=head('Cụm từ → câu '+s.j+'/'+s.k,'Ghép từ thành cụm, rồi nói cả câu','Bấm cụm từ và câu để nghe. Phần màu cam là cụm vừa học.',1)+
      '<div class="fill"><div class="grid">'+s.items.map(function(x,k){return '<div class="pc" data-k="'+k+'"><button class="row ph"><span class="tx"><div class="en">'+esc(x.pen)+'</div><div class="vi">'+esc(x.pvi)+'</div></span><span class="spk">'+SPK+'</span></button>'+
      '<button class="row se"><span class="tx"><div class="en">'+hlb(x.sen)+'</div><div class="vi">'+esc(x.svi)+'</div></span><span class="spk">'+SPK+'</span></button><span class="ok">✓</span></div>'}).join('')+'</div></div>';
    var got={},n2=s.items.length*2;
    var mk2=function(){R[si]=Object.keys(got).length/n2*100;setMeter(R[si])};
    $$('.pc',scr).forEach(function(c,k){var x=s.items[k];
      [['.ph',x.ap],['.se',x.as_]].forEach(function(p,j){var b=c.querySelector(p[0]);if(S.heard[p[1]])got[k+'-'+j]=1;
        b.onclick=function(){$$('.row',scr).forEach(function(r){r.classList.remove('cur')});b.classList.add('cur');got[k+'-'+j]=1;heardNew(p[1]);mk2();if(got[k+'-0']&&got[k+'-1'])c.classList.add('heard');play(p[1]).then(function(){b.classList.remove('cur')})}});
      if(got[k+'-0']&&got[k+'-1'])c.classList.add('heard')});mk2();
  }
  else if(s.t==='pat'){var X=s.st;
    var pat=esc(X.pat).split(' + ').map(function(seg,z){if(!z)return seg;var m=seg.match(/^(.*?)([.?!]*)$/);return (/\/|[^\x00-\x7F]|^[A-Z]$|^N\b|^V/.test(m[1])?'<mark>'+m[1]+'</mark>':m[1])+m[2]}).join(' + ');
    scr.innerHTML=head('Mẫu câu '+s.j+'/'+s.k,esc(X.name),'Giữ nguyên khung câu, thay từ của bạn vào phần màu cam.',1)+
      '<div class="fill"><div class="patb"><div class="en">'+pat+'</div><div class="vi">'+esc(X.vn)+'</div></div><div class="exl">'+X.ex.map(function(e,k){return '<button class="wc ex" data-k="'+k+'"><span class="tx"><div class="en">'+hls(e.en)+'</div><div class="vi">'+esc(e.vi)+'</div></span><span class="spk">'+SPK+'</span><span class="ok">✓</span></button>'}).join('')+'</div></div>';
    var alts=[];X.pat.split(' + ').slice(1).forEach(function(seg){if(seg.indexOf('/')>=0)seg.replace(/[.?!]+$/,'').split('/').forEach(function(w){w=w.trim();if(/^[a-z][a-z' ]+$/i.test(w)&&w.length>2)alts.push(w)})});
    $$('.ex .en',scr).forEach(function(el){var h=el.innerHTML;alts.forEach(function(w){h=h.replace(new RegExp('(^|[^\\w>])('+w+')(?![\\w<])','g'),'$1<mark>$2</mark>')});el.innerHTML=h});
    var es=$$('.ex',scr),sn={};var mk3=function(){R[si]=Object.keys(sn).length/X.ex.length*100;setMeter(R[si])};
    X.ex.forEach(function(e,k){if(S.heard[e.a]){sn[k]=1;es[k].classList.add('heard')}});mk3();
    es.forEach(function(c,k){c.onclick=function(){es.forEach(function(x){x.classList.remove('cur')});c.classList.add('cur','heard');sn[k]=1;heardNew(X.ex[k].a);mk3();play(X.ex[k].a).then(function(){c.classList.remove('cur')})}});
  }
  else if(s.t==='pick'||s.t==='listen'||s.t==='fillq'){
    if(!s.qs){var src=s.t==='fillq'?LD:W,key=s.t==='fillq'?'pen':'en';s.qs=shuf(src).slice(0,QN).map(function(it){
      return {it:it,key:key,opts:shuf([it].concat(shuf(src.filter(function(o){return o!==it})).slice(0,3)))}})}
    var qi=0,okn=0;
    var eb={pick:'Kiểm tra nhanh',listen:'Luyện nghe',fillq:'Điền vào câu'}[s.t],tt={pick:'Nhìn nghĩa, chọn từ tiếng Anh',listen:'Nghe và chọn từ đúng',fillq:'Chọn cụm từ đúng để hoàn thành câu'}[s.t];
    scr.innerHTML=head(eb,tt,'Chọn đúng ngay lần đầu mới được tính điểm.',1)+'<div class="fill"><div class="qz" id="qz"></div></div>';
    nx.disabled=true;setMeter(0);
    var ask=function(){var Q=s.qs[qi],it=Q.it,first=true,lock=false,au=s.t==='fillq'?it.as_:it.a;
      var top=s.t==='pick'?((it.img?'<img class="qimg" src="'+it.img+'" alt="">':'')+'<div class="qvi">'+esc(it.vi)+'</div>'):
        s.t==='listen'?'<button class="play" id="pl" aria-label="Nghe lại">'+PLAY+'</button><div class="vi">Bấm loa để nghe lại</div>':
        '<div class="qs">'+esc(plain(it.sen.replace(/\{[^}]*\}/,'§'))).replace('§','<span class="bl">&nbsp;?&nbsp;</span>')+'</div><div class="vi">'+esc(it.svi)+'</div>';
      $('#qz').innerHTML='<span class="qn">Câu '+(qi+1)+'/'+s.qs.length+'</span>'+top+'<div class="opts'+(s.t==='fillq'?'':' w4')+'">'+Q.opts.map(function(o,j){return '<button class="op" data-j="'+j+'">'+esc(o[Q.key])+'</button>'}).join('')+'</div><div class="fb" id="fb"></div>';
      if(s.t==='listen'){$('#pl').onclick=function(){play(au)};setTimeout(function(){play(au)},250)}
      $$('.op',scr).forEach(function(b){b.onclick=function(){if(lock)return;var o=Q.opts[+b.dataset.j],fb=$('#fb');
        if(o===it){lock=true;b.classList.add('ok');
          if(first){okn++;S.pts+=2;save();updPts();fb.className='fb ok';fb.textContent='✓ Chính xác! +2 ⭐'}else{fb.className='fb ok';fb.textContent='✓ Đúng rồi'}
          R[si]=okn/s.qs.length*100;setMeter(R[si]);
          var tok=si;play(au).then(function(){setTimeout(function(){if(tok!==si)return;qi++;if(qi<s.qs.length)ask();else{nx.disabled=false;stepDone()}},350)})}
        else{b.classList.add('no');if(first)wrong[it.en||it.pen]=it;first=false;fb.className='fb no';fb.textContent='Chưa đúng, chọn lại nhé'}}});
    };
    ask();
  }
  else if(s.t==='self'){
    if(!s.qs)s.qs=shuf(LD).slice(0,Math.min(6,LD.length));
    var k=0,ok2=0;nx.disabled=true;
    scr.innerHTML=head('Tự kiểm tra','Nhìn câu tiếng Việt, tự nói tiếng Anh','Nói to trước, rồi bấm để xem đáp án và tự chấm cho mình.',1)+'<div class="fill"><div class="qz"><span class="qn" id="sn"></span><div class="sc" id="scb"></div></div></div>';setMeter(0);
    var one=function(){var x=s.qs[k];$('#sn').textContent='Câu '+(k+1)+'/'+s.qs.length;
      $('#scb').innerHTML='<div class="vi">'+esc(x.svi)+'</div><button class="hide" id="rv">👀 Bấm để xem tiếng Anh</button>';
      $('#rv').onclick=function(){$('#scb').innerHTML='<div class="vi">'+esc(x.svi)+'</div><div class="en">'+hlb(x.sen)+'</div><button class="spk" id="rp" aria-label="Nghe lại">'+SPK+'</button><div class="btns"><button class="bigbtn r" id="no">✗ Chưa nhớ</button><button class="bigbtn g" id="yes">✓ Nói đúng rồi</button></div>';
        play(x.as_);$('#rp').onclick=function(){play(x.as_)};
        var nxt=function(good){if(good){ok2++;S.pts+=1;save();updPts()}else wrong[x.pen]=x;R[si]=ok2/s.qs.length*100;setMeter(R[si]);k++;if(k<s.qs.length)one();else{nx.disabled=false;stepDone()}};
        $('#yes').onclick=function(){nxt(true)};$('#no').onclick=function(){nxt(false)}};
    };one();
  }
  else if(s.t==='res'){
    var qsc=SC.map(function(x,k){return /pick|listen|fillq|self/.test(x.t)?(R[k]||0):null}).filter(function(v){return v!==null});
    var p=Math.round(qsc.reduce(function(a,b){return a+b},0)/qsc.length),st=p>=90?3:p>=70?2:1;
    var prev=S.done[LK],bonus=prev?0:10+(st===3?5:0);S.pts+=bonus;S.done[LK]={p:Math.max(p,prev?prev.p:0),s:Math.max(st,prev?prev.s:0),t:Date.now()};touchStreak();touchAcc();save();updPts();$('#str').textContent=streak();
    var wr=Object.keys(wrong),nextSt=T.next?status(T.lv,T.i+1,T.free):null;
    nx.innerHTML=T.next?'Bài tiếp theo →':'Về danh sách bài';
    scr.innerHTML='<div class="res"><div><div class="ring" style="--v:'+p+'"><div><span><b>'+p+'%</b><small>kết quả bài học</small></span></div></div><div class="stars">'+[1,2,3].map(function(z){return '<span class="'+(z<=st?'on':'')+'">★</span>'}).join('')+'</div></div>'+
      '<div style="display:flex;flex-direction:column;gap:16px"><div><span class="eb">Hoàn thành bài '+T.i+'</span><h1 style="margin:4px 0 0;color:var(--pd);font-size:max(26px,calc(3*var(--u)))">'+(st===3?'Xuất sắc! 🎉':st===2?'Làm tốt lắm! 👏':'Cố lên, học lại sẽ nhớ hơn! 💪')+'</h1></div>'+
      '<div class="kpis"><div class="kpi"><b>⭐ '+S.pts+'</b><small>Điểm chăm chỉ'+(bonus?' (+'+bonus+' thưởng)':'')+'</small></div><div class="kpi"><b>🔥 '+streak()+'</b><small>Ngày học liên tiếp</small></div><div class="kpi"><b>'+W.length+'</b><small>Từ vừa học</small></div></div>'+
      (wr.length?'<div><span class="eb">Từ cần ôn thêm (bấm để nghe)</span><div class="rev">'+wr.map(function(w,z){return '<button data-z="'+z+'">'+esc(w)+'</button>'}).join('')+'</div></div>':'')+
      '<div class="e4b"><b>📌 Toàn bộ từ vựng, mẫu câu và câu trong bài này có trong khóa E4B</b><p>Trong khóa E4B, Cô Lucy dạy từng từ qua video, luyện nói phản xạ, lồng tiếng hội thoại và có web thực hành sau mỗi bài.</p><a href="'+E4B+'bai-'+LK+'" target="_blank" rel="noopener">Tìm hiểu khóa E4B →</a></div>'+
      '<div class="btns" style="justify-content:flex-start"><button class="bigbtn w" id="again">↻ Học lại bài này</button>'+(T.next?'<button class="bigbtn p" id="nb">Bài '+(T.i+1)+': '+esc(T.nextName)+' →</button>':'')+'</div></div></div>';
    $$('.rev button',scr).forEach(function(b){b.onclick=function(){var it=wrong[wr[+b.dataset.z]];play(it.a||it.ap)}});
    $('#again').onclick=function(){R={};wrong={};SC.forEach(function(x){delete x.qs});si=0;render()};
    var goNext=function(){if(!T.next){location.href='../../#'+T.lv;return}if(nextSt==='lead')leadForm(T.lvname+' · Bài '+(T.i+1),function(){location.href='../'+T.next+'/'},true);else location.href='../'+T.next+'/'};
    if($('#nb'))$('#nb').onclick=goNext;
    nx.onclick=goNext;track('xong-'+LK);
  }
}
/* % kết quả sau mỗi màn luyện tập */
function stepDone(){var p=Math.round(R[si]||0),tok=si;
  var t=document.createElement('div');t.className='toast';
  t.innerHTML='<div class="bx"><div class="pc_">'+p+'%</div><div class="lb">'+(p>=90?'Tuyệt vời!':p>=70?'Tốt lắm!':p>=40?'Khá rồi, cố thêm chút nhé!':'Học lại phần này sẽ nhớ hơn nhé')+'</div><div class="pt">⭐ '+S.pts+' điểm chăm chỉ</div><div class="msg">Bấm để học tiếp</div></div>';
  document.body.appendChild(t);var close=function(){if(!t.parentNode)return;t.remove();if(tok===si)go(1)};t.onclick=close;setTimeout(close,1800)}
function go(d){
  var s=SC[si];
  if(d>0&&(s.t==='words'||s.t==='phr'||s.t==='pat')){var p=Math.round(R[si]||0);si+=d;render();var t=document.createElement('div');t.className='toast';
    t.innerHTML='<div class="bx"><div class="pc_">'+p+'%</div><div class="lb">'+(p>=100?'Đã nghe đủ cả màn!':'Đã nghe '+p+'% màn vừa học')+'</div><div class="pt">⭐ '+S.pts+' điểm chăm chỉ</div></div>';
    document.body.appendChild(t);t.onclick=function(){t.remove()};setTimeout(function(){t.remove()},1100);return}
  si=Math.max(0,Math.min(N-1,si+d));render()}
/* vừa 1 màn hình trên máy tính: tự thu nhỏ khi nội dung dài */
var fq=0;function fit(){fq=0;if(innerWidth<761){scr.style.zoom='';return}var z=1;scr.style.zoom=1;while(scr.scrollHeight>scr.clientHeight+1&&z>0.6){z-=0.04;scr.style.zoom=z}}
function qfit(){if(!fq){fq=1;requestAnimationFrame(fit)}}
new MutationObserver(qfit).observe(scr,{childList:true,subtree:true});addEventListener('resize',qfit);
$('#prev').onclick=function(){go(-1)};
addEventListener('keydown',function(e){if(document.querySelector('.ov'))return;if(e.key==='ArrowRight'&&!nx.disabled)nx.click();if(e.key==='ArrowLeft'&&si>0)go(-1)});
$$('.vc button').forEach(function(b){b.classList.toggle('on',b.dataset.v===voice);b.onclick=function(){voice=b.dataset.v;try{localStorage.setItem('lec_tv_v',voice)}catch(e){}$$('.vc button').forEach(function(x){x.classList.toggle('on',x===b)})}});
updPts();$('#str').textContent=streak();
render();track('bai-'+LK);
var stt=status(T.lv,T.i,T.free);
if(stt==='prev'){var ov=document.createElement('div');ov.className='ov';ov.innerHTML='<div class="gate"><div class="gh"><span class="lk">🔒</span><div><b>Bài này chưa mở</b><small>'+esc(T.lvname)+' · Bài '+T.i+'</small></div></div><div class="gb"><p>Học xong <b>Bài '+(T.i-1)+'</b> sẽ mở khóa bài này. Học theo thứ tự giúp bạn nhớ từ lâu hơn.</p><a class="sub" style="display:grid;place-items:center;text-decoration:none" href="../'+T.prev+'/">Đến Bài '+(T.i-1)+' →</a><a class="alt" href="../../#'+T.lv+'">← Về danh sách bài</a></div></div>';document.body.appendChild(ov)}
else if(stt==='lead')leadForm(T.lvname+' · Bài '+T.i,function(){},false);
else touchAcc();
})();
