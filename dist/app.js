(() => {
  const menu=document.querySelector('.navlinks');
  const menuToggle=document.querySelector('.menu-toggle');
  const dropdown=document.querySelector('.nav-dropdown');
  const submenuToggle=document.querySelector('.submenu-toggle');
  const current=location.pathname.replace(/\/+$/,'')||'/';
  document.querySelectorAll('.navlinks a[href^="/"]').forEach(link=>{
    const target=new URL(link.href,location.href).pathname.replace(/\/+$/,'')||'/';
    const active=target===current||(target==='/szolgaltatasok'&&current.startsWith('/szolgaltatasok/'));
    link.classList.toggle('is-active',active);
    if(target===current)link.setAttribute('aria-current','page');
  });
  menuToggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
  submenuToggle?.addEventListener('click',()=>{dropdown.classList.remove('submenu-suppressed');const open=dropdown.classList.toggle('submenu-open');submenuToggle.setAttribute('aria-expanded',String(open));});
  dropdown?.addEventListener('pointerleave',()=>{dropdown.classList.remove('submenu-open','submenu-suppressed');submenuToggle.setAttribute('aria-expanded','false');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){dropdown?.classList.remove('submenu-open');submenuToggle?.setAttribute('aria-expanded','false');}});
  document.addEventListener('click',e=>{if(!e.target.closest('.nav-dropdown')){dropdown?.classList.remove('submenu-open');submenuToggle?.setAttribute('aria-expanded','false');}});
  document.querySelectorAll('.nav-submenu a').forEach(a=>a.addEventListener('click',()=>{dropdown.classList.remove('submenu-open');dropdown.classList.add('submenu-suppressed');submenuToggle.setAttribute('aria-expanded','false');}));
  const galleryButton=document.querySelector('#gallery-toggle');
  if(galleryButton){const items=[...document.querySelectorAll('#gallery-grid > a')];let visible=9;galleryButton.addEventListener('click',()=>{if(visible>=items.length){visible=9;items.forEach((item,i)=>item.hidden=i>=visible);galleryButton.textContent='Mutass többet';document.querySelector('#gallery-grid').scrollIntoView({behavior:'smooth',block:'start'});}else{visible=Math.min(visible+9,items.length);items.forEach((item,i)=>item.hidden=i>=visible);galleryButton.textContent=visible>=items.length?'Mutass kevesebbet':'Mutass többet';}});}
  const galleryLinks=[...document.querySelectorAll('#gallery-grid > a')];
  if(galleryLinks.length){
    const dialog=document.createElement('dialog');
    dialog.className='lightbox';
    dialog.setAttribute('aria-label','Munkáink képgaléria');
    dialog.innerHTML=`<button type="button" class="lightbox-close" aria-label="Képgaléria bezárása"><i class="ph ph-x" aria-hidden="true"></i></button><button type="button" class="lightbox-arrow lightbox-prev" aria-label="Előző kép"><i class="ph ph-caret-left" aria-hidden="true"></i></button><img class="lightbox-image" alt=""><button type="button" class="lightbox-arrow lightbox-next" aria-label="Következő kép"><i class="ph ph-caret-right" aria-hidden="true"></i></button><div class="lightbox-counter" aria-live="polite"></div>`;
    document.body.appendChild(dialog);
    const picture=dialog.querySelector('.lightbox-image');
    const counter=dialog.querySelector('.lightbox-counter');
    let index=0, opener=null, previousOverflow='';
    function update(){const link=galleryLinks[index];picture.src=link.href;picture.alt=link.querySelector('img')?.alt||'Referenciafotó';counter.textContent=`${index+1} / ${galleryLinks.length}`;}
    function step(delta){index=(index+delta+galleryLinks.length)%galleryLinks.length;update();}
    function open(i,link){index=i;opener=link;previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';update();dialog.showModal();dialog.querySelector('.lightbox-close').focus();}
    galleryLinks.forEach((link,i)=>link.addEventListener('click',event=>{event.preventDefault();open(i,link);}));
    dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
    dialog.querySelector('.lightbox-prev').addEventListener('click',()=>step(-1));
    dialog.querySelector('.lightbox-next').addEventListener('click',()=>step(1));
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}else if(event.key==='ArrowRight'){event.preventDefault();step(1);}});
    dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;opener?.focus();});
  }
  document.querySelectorAll('#contact-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=`Név: ${d.get('name')}\nTelefonszám: ${d.get('phone')}\nE-mail: ${d.get('email')}\n\n${d.get('message')}`;location.href=`mailto:pocsiviz@gmail.com?subject=${encodeURIComponent('Kapcsolatfelvétel a weboldalról')}&body=${encodeURIComponent(body)}`;}));
  if(location.hash.startsWith('#/')){const old=location.hash.slice(1).replace(/\/+$/,'');const valid=['','/rolunk','/szolgaltatasok','/munkaink','/kapcsolat','/szolgaltatasok/vizvezetek-szereles','/szolgaltatasok/csatornaszereles','/szolgaltatasok/furdoszoba-felujitas','/szolgaltatasok/kazancsere','/szolgaltatasok/futesrendszer-kivitelezes'];if(valid.includes(old))location.replace((old||'')+'/');}
})();
