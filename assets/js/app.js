document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  if (toggle && nav) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = open ? '<svg class="nex-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' : '<svg class="nex-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open menu');
      toggle.innerHTML='<svg class="nex-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    }));
    document.addEventListener('keydown', e => { if(e.key==='Escape' && nav.classList.contains('open')) toggle.click(); });
  }
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".desktop-nav a").forEach(a => {
    if ((a.getAttribute("href") || "").toLowerCase() === current) {
      a.classList.add("active"); a.setAttribute("aria-current", "page");
    }
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // Search filters the visible catalogue only; it does not imply a remote catalogue connection.
  const filter = document.querySelector(".catalogue-filter");
  const grid = document.querySelector(".poster-grid");
  const count = document.querySelector(".catalogue-count");
  if (filter && grid) {
    const cards = [...grid.querySelectorAll(".poster")];
    const update = () => {
      const q = filter.value.trim().toLowerCase(); let shown = 0;
      cards.forEach(card => { const match = !q || card.textContent.toLowerCase().includes(q); card.hidden = !match; if(match) shown++; });
      if(count) count.textContent = `${shown} ${shown===1?'title':'titles'} found`;
      let empty=grid.querySelector('.empty-state');
      if(!shown && !empty){empty=document.createElement('div');empty.className='empty-state';empty.textContent='No titles match your search. Try another title or genre.';grid.appendChild(empty);}
      if(shown && empty) empty.remove();
    };
    filter.addEventListener('input',update); if(count) count.textContent=`${cards.length} preview titles`;
  }

  // Local-device watchlist demo. It is not synced to an account or server.
  let saved=[]; try{saved=JSON.parse(localStorage.getItem('nexcrown-watchlist')||'[]');if(!Array.isArray(saved))saved=[];}catch(_){saved=[];}
  const toast=document.createElement('div');toast.className='site-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast);
  let toastTimer;const notify=message=>{toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);};
  document.querySelectorAll('.save-title').forEach(btn=>{
    const card=btn.closest('.poster');const title=(card?.querySelector('b')?.innerText||card?.innerText||'Untitled').replace(/\s+/g,' ').trim();
    const refresh=()=>{const active=saved.includes(title);btn.classList.toggle('saved',active);btn.innerHTML=active?'<svg class="nex-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>':'<svg class="nex-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';btn.setAttribute('aria-label',active?'Remove from watchlist':'Save to watchlist');btn.setAttribute('aria-pressed',String(active));};
    refresh();btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();saved=saved.includes(title)?saved.filter(x=>x!==title):[...saved,title];try{localStorage.setItem('nexcrown-watchlist',JSON.stringify(saved));}catch(_){}refresh();notify(saved.includes(title)?'Added to this device’s watchlist':'Removed from watchlist');});
  });
  const form=document.getElementById('demo-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('form-message');if(msg)msg.textContent='Preview only: no account was created and no password was transmitted. Secure sign-in must be connected before launch.';notify('Account service is not connected yet');});
  document.querySelectorAll('a[href="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();notify('This section will be available after the live data integration.');}));
});
