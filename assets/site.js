
(function(){
  var t=document.querySelector('.menu-btn'), n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);});}
  var lb=document.getElementById('lb');
  if(lb){
    var img=lb.querySelector('img');
    document.querySelectorAll('[data-lb]').forEach(function(b){
      b.addEventListener('click',function(){img.src=b.getAttribute('data-lb');img.alt='';lb.showModal();});
    });
    lb.querySelector('.lb-close').addEventListener('click',function(){lb.close();});
    lb.addEventListener('click',function(e){if(e.target===lb){lb.close();}});
  }
  var f=document.getElementById('kontak-form');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f);
    var msg='Halo Neri Organizer, saya '+d.get('nama')+'. Jenis acara: '+d.get('jenis')+'. Perkiraan tanggal: '+(d.get('tanggal')||'belum ditentukan')+'. '+(d.get('pesan')||'');
    window.open('https://wa.me/6287853854025?text='+encodeURIComponent(msg),'_blank','noopener');
  });}
})();
