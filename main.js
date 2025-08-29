
(function(){
  const doc = document.documentElement;
  const pref = localStorage.getItem('wl-theme');
  if(pref){doc.setAttribute('data-theme', pref);}
  document.addEventListener('click', function(e){
    const t = e.target.closest('[data-action]');
    if(!t) return;
    const action = t.getAttribute('data-action');
    if(action === 'toggle-theme'){
      const next = doc.getAttribute('data-theme') === 'dark' ? '' : 'dark';
      if(next){doc.setAttribute('data-theme', 'dark'); localStorage.setItem('wl-theme','dark');}
      else {doc.removeAttribute('data-theme'); localStorage.removeItem('wl-theme');}
    }
    if(action === 'toggle-menu'){
      document.querySelector('.nav-links').classList.toggle('open');
    }
  }, false);
})();
