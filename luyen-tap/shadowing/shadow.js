(function(){
var D=window.DICT,root=document.getElementById('shd');if(!root||!D)return;
var st={l:0,t:0,i:0,mode:'stop',voice:'f',slow:false,vi:true,run:false,rec:null,mr:null};
try{st.voice=localStorage.getItem('lec_tv_v')||'f'}catch(e){}
var au=new Audio(),timer=null,stream=null,chunks=[],myAu=new Audio();
function $(s,r){return (r||root).querySelector(s)}
function top(){return D[st.l].topics[st.t]}
function cur(){return top().items[st.i]}
function src(it){return it.a+(st.voice==='m'?'_m.mp3':'_f.mp3')}
function stopAll(){clearTimeout(timer);au.pause();myAu.pause();st.run=false;draw()}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function draw(){
 var L=D[st.l],T=top(),it=cur();
 var h='<div class="shd-lv">'+D.map(function(l,i){return '<button class="'+(i===st.l?'on':'')+'" data-l="'+i+'">'+l.name.replace('Level ','')+'<small>'+l.sub+'</small></button>'}).join('')+'</div>';
 h+='<div class="shd-tp">'+L.topics.map(function(t,i){return '<button class="'+(i===st.t?'on':'')+'" data-t="'+i+'">'+esc(t.vi)+'</button>'}).join('')+'</div>';
 h+='<div class="shd-main"><div class="shd-card"><div class="shd-n">Câu '+(st.i+1)+' / '+T.items.length+' · '+esc(T.en)+'</div>';
 h+='<div class="shd-en" id="shEn">'+esc(it.en)+'</div>';
 h+='<div class="shd-vi">'+(st.vi?esc(it.vi):'<i>Phụ đề đang tắt</i>')+'</div>';
 h+='<div class="shd-ctl"><button class="big" data-a="play">▶ Nghe câu</button><button data-a="rec" class="'+(st.rec?'rec':'')+'">'+(st.rec?'■ Dừng ghi':'🎤 Ghi âm')+'</button>'+(st.mine?'<button data-a="mine">▶ Nghe giọng mình</button>':'')+'</div>';
 h+='<div class="shd-nav"><button data-a="prev">← Câu trước</button><button data-a="next" class="o">Câu tiếp →</button></div>';
 h+='<div class="shd-st" id="shSt">'+(st.run?(st.mode==='stop'?'Đang chạy: nghe rồi tới lượt bạn nói':'Đang chạy: nói đuổi cùng giọng đọc'):'Bấm Nghe câu, hoặc chạy tự động cả chủ đề.')+'</div></div>';
 h+='<div class="shd-opt"><b>Chế độ luyện</b><div class="seg"><button class="'+(st.mode==='stop'?'on':'')+'" data-m="stop">Dừng sau mỗi câu</button><button class="'+(st.mode==='chase'?'on':'')+'" data-m="chase">Nói đuổi liên tục</button></div>';
 h+='<button class="run '+(st.run?'on':'')+'" data-a="run">'+(st.run?'■ Dừng chạy tự động':'▶ Chạy tự động cả chủ đề')+'</button>';
 h+='<div class="tg"><label><input type="checkbox" data-o="slow" '+(st.slow?'checked':'')+'> Đọc chậm hơn</label><label><input type="checkbox" data-o="vi" '+(st.vi?'checked':'')+'> Hiện nghĩa tiếng Việt</label></div>';
 h+='<div class="seg"><button class="'+(st.voice==='f'?'on':'')+'" data-v="f">Giọng nữ</button><button class="'+(st.voice==='m'?'on':'')+'" data-v="m">Giọng nam</button></div>';
 h+='<div class="shd-list">'+T.items.map(function(x,i){return '<button class="'+(i===st.i?'on':'')+'" data-i="'+i+'">'+(i+1)+'. '+esc(x.en)+'</button>'}).join('')+'</div></div></div>';
 root.innerHTML=h;
}
function play(cb){
 au.pause();au.src=src(cur());au.playbackRate=st.slow?0.75:1;
 au.onended=function(){cb&&cb()};
 au.onerror=function(){var s=$('#shSt');if(s)s.textContent='Chưa tải được âm thanh, kiểm tra mạng rồi thử lại.';st.run=false};
 var p=au.play();if(p&&p.catch)p.catch(function(){});
}
function next(){var T=top();if(st.i<T.items.length-1){st.i++;return true}return false}
function auto(){
 if(!st.run)return;
 var dur;
 play(function(){
  if(!st.run)return;
  var d=au.duration||2.5;
  var wait=st.mode==='stop'?Math.round((d/au.playbackRate*1.2+0.9)*1000):350;
  var s=$('#shSt');if(s&&st.mode==='stop')s.textContent='Đến lượt bạn nói lại...';
  timer=setTimeout(function(){if(!st.run)return;if(next()){draw();auto()}else{st.run=false;st.i=0;draw();var q=$('#shSt');if(q)q.textContent='Xong chủ đề rồi! Chọn chủ đề khác hoặc luyện lại.'}},wait);
 });
}
function rec(){
 if(st.rec){st.mr.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){alert('Trình duyệt chưa hỗ trợ ghi âm. Hãy mở bằng Chrome hoặc Safari mới.');return}
 stopAll();
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
  stream=s;chunks=[];var mr=new MediaRecorder(s);st.mr=mr;st.rec=true;
  mr.ondataavailable=function(e){chunks.push(e.data)};
  mr.onstop=function(){s.getTracks().forEach(function(t){t.stop()});st.rec=false;st.mine=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/webm'}));draw();
   var q=$('#shSt');if(q)q.textContent='Đã ghi xong. Bấm "Nghe giọng mình" rồi nghe lại bản gốc để so sánh.'};
  mr.start();draw();var q=$('#shSt');if(q)q.textContent='Đang ghi âm... nói câu vừa nghe rồi bấm Dừng ghi.';
 }).catch(function(){alert('Cần cho phép dùng micro để ghi âm.')});
}
root.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;
 if(b.dataset.l!==undefined){stopAll();st.l=+b.dataset.l;st.t=0;st.i=0;st.mine=null;draw();return}
 if(b.dataset.t!==undefined){stopAll();st.t=+b.dataset.t;st.i=0;st.mine=null;draw();return}
 if(b.dataset.i!==undefined){stopAll();st.i=+b.dataset.i;st.mine=null;draw();play();return}
 if(b.dataset.m){st.mode=b.dataset.m;draw();return}
 if(b.dataset.v){st.voice=b.dataset.v;try{localStorage.setItem('lec_tv_v',st.voice)}catch(x){}draw();return}
 var a=b.dataset.a;
 if(a==='play'){stopAll();play()}
 else if(a==='next'){stopAll();if(!next())st.i=0;st.mine=null;draw();play()}
 else if(a==='prev'){stopAll();if(st.i>0)st.i--;st.mine=null;draw();play()}
 else if(a==='rec')rec();
 else if(a==='mine'){myAu.src=st.mine;myAu.play()}
 else if(a==='run'){if(st.run){stopAll()}else{st.run=true;draw();auto()}}
});
root.addEventListener('change',function(e){var o=e.target.dataset.o;if(o==='slow')st.slow=e.target.checked;if(o==='vi')st.vi=e.target.checked;draw()});
draw();
})();
