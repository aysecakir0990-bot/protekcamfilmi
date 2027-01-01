document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('.pv-ac');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0';
  f.title=a.getAttribute('aria-label').replace('Videoyu oynat: ','');
  f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
  f.referrerPolicy='strict-origin-when-cross-origin';
  f.allowFullscreen=true;
  a.replaceWith(f);
});
