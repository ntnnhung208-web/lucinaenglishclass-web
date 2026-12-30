(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var m=document.createElement('div');m.className='modal';m.innerHTML='<div class="box"><button class="cl" aria-label="Đóng">×</button><div class="fr"></div></div>';document.body.appendChild(m);
function close(){m.classList.remove('on');$('.fr',m).innerHTML=''}
m.addEventListener('click',function(e){if(e.target===m||e.target.closest('.cl'))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.addEventListener('click',function(e){
  var vt=e.target.closest('[data-vt]');if(vt){document.querySelectorAll('.vtab').forEach(function(x){x.hidden=x.id!==vt.dataset.vt});document.querySelectorAll('[data-vt]').forEach(function(x){x.classList.toggle('on',x===vt)});return}
  var b=e.target.closest('[data-yt],[data-pl],[data-fb]');if(!b)return;
  if(b.dataset.fb){$('.box',m).className='box fb';$('.fr',m).innerHTML='<iframe src="https://www.facebook.com/plugins/video.php?href='+encodeURIComponent('https://www.facebook.com/reel/'+b.dataset.fb)+'&show_text=false&width=380" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen" allowfullscreen scrolling="no"></iframe>';m.classList.add('on');return}
  var u,tall=false;
  if(b.dataset.yt){u='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0&playsinline=1';tall=b.dataset.tall==='1'}
  else u='https://www.youtube-nocookie.com/embed/videoseries?list='+b.dataset.pl+'&autoplay=1&rel=0&playsinline=1';
  $('.box',m).className='box'+(tall?' tall':'');
  $('.fr',m).innerHTML='<iframe src="'+u+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  m.classList.add('on');
});
})();
