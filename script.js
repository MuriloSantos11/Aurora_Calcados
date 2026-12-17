document.addEventListener('DOMContentLoaded',()=>{
  const whatsappNumber='5519993961821';
  document.querySelectorAll('.thumb-btn').forEach(btn=>btn.addEventListener('click',()=>{
    const stage=document.querySelector(`.media-display[data-stage="${btn.dataset.target}"]`);if(!stage)return;
    const items=[...stage.querySelectorAll('.media-item')];const index=Number(btn.dataset.index);
    items.forEach((item,i)=>{item.classList.toggle('is-active',i===index);if(i===index&&item.tagName==='VIDEO')item.play().catch(()=>{});else if(item.tagName==='VIDEO')item.pause();});
    document.querySelectorAll(`.thumb-btn[data-target="${btn.dataset.target}"]`).forEach(t=>t.classList.toggle('is-active',t===btn));
  }));
  document.querySelectorAll('.product-card').forEach(card=>{
    const link=card.querySelector('.card-wa-btn');
    const update=()=>{const selected=card.querySelector('.size-btn.is-selected');const size=selected?.dataset.size||'não selecionado';const product=card.dataset.product||'produto';const msg=`Olá! Tenho interesse em ${product}. Tamanho: ${size}. Poderia me ajudar?`;if(link)link.href=`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;};
    card.querySelectorAll('.size-btn').forEach(btn=>btn.addEventListener('click',()=>{card.querySelectorAll('.size-btn').forEach(b=>b.classList.toggle('is-selected',b===btn));update();}));update();
  });
  document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('is-active',b===btn));const filter=btn.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card=>card.hidden=filter!=='todos'&&card.dataset.category!==filter);
  }));
  const lightbox=document.getElementById('mediaLightbox'),container=document.getElementById('lightboxMediaContainer');
  const close=()=>{lightbox?.classList.remove('is-open');lightbox?.setAttribute('aria-hidden','true');container.innerHTML='';};
  document.querySelectorAll('[data-open-lightbox]').forEach(btn=>btn.addEventListener('click',()=>{
    const active=document.querySelector(`.media-display[data-stage="${btn.dataset.openLightbox}"] .media-item.is-active`);if(!active)return;
    const clone=active.cloneNode(true);clone.controls=false;if(clone.tagName==='VIDEO'){clone.controls=true;clone.currentTime=0;}container.innerHTML='';container.appendChild(clone);lightbox.classList.add('is-open');lightbox.setAttribute('aria-hidden','false');
  }));
  document.querySelectorAll('[data-close-lightbox]').forEach(el=>el.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
});
