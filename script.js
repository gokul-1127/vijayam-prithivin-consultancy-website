const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));document.getElementById('year').textContent=new Date().getFullYear();

// Accessible image lightbox for content photos (excludes the small header logo).
(() => {
  const images = [...document.querySelectorAll('main img')];
  if (!images.length) return;
  const lightbox = document.createElement('div');
  lightbox.className = 'image-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Expanded image preview');
  lightbox.hidden = true;
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image preview">&times;</button><button class="lightbox-prev" type="button" aria-label="Previous image">&#10094;</button><img class="lightbox-image" alt=""><button class="lightbox-next" type="button" aria-label="Next image">&#10095;</button><p class="lightbox-caption" aria-live="polite"></p>';
  document.body.appendChild(lightbox);
  const preview = lightbox.querySelector('.lightbox-image');
  const caption = lightbox.querySelector('.lightbox-caption');
  const close = lightbox.querySelector('.lightbox-close');
  let current = 0;
  let previousFocus = null;
  const usable = images.filter(img => img.src && !img.closest('a'));
  function show(index) {
    if (!usable.length) return;
    current = (index + usable.length) % usable.length;
    const img = usable[current];
    preview.src = img.currentSrc || img.src;
    preview.alt = img.alt || 'Expanded website image';
    caption.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt || '';
    lightbox.querySelector('.lightbox-prev').hidden = usable.length < 2;
    lightbox.querySelector('.lightbox-next').hidden = usable.length < 2;
  }
  function open(img) {
    previousFocus = document.activeElement;
    show(usable.indexOf(img));
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    close.focus();
  }
  function shut() {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    preview.removeAttribute('src');
    previousFocus?.focus?.();
  }
  usable.forEach(img => {
    img.classList.add('expandable-image');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Expand image: ${img.alt || 'photo'}`);
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(img); } });
  });
  close.addEventListener('click', shut);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) shut(); });
  document.addEventListener('keydown', event => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') shut();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
