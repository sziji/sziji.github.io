(()=>{const button=document.querySelector('.theme');let saved=null;try{saved=localStorage.getItem('ziji-theme')}catch(e){}if(saved==='dark')document.documentElement.classList.add('dark');const update=()=>{const dark=document.documentElement.classList.contains('dark');button.setAttribute('aria-pressed',String(dark));button.textContent=dark?'☀':'◐'};update();button.addEventListener('click',()=>{document.documentElement.classList.toggle('dark');try{localStorage.setItem('ziji-theme',document.documentElement.classList.contains('dark')?'dark':'light')}catch(e){}update()});})();

(() => {
  const toc = document.querySelector('.page-toc');
  const header = document.querySelector('body > header');
  if (!toc || !header) return;
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const ids = [...new Set(links.map(link => link.hash.slice(1)))];
  const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
  const mobile = toc.querySelector('details');
  let pending = false;
  let last = '';
  function refresh() {
    pending = false;
    const bar = header.getBoundingClientRect().bottom;
    const cutoff = Math.max(bar + 76, 145);
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= cutoff) current = section;
    }
    const page = document.scrollingElement;
    if (page && page.scrollTop > 0 && page.scrollTop + window.innerHeight >= page.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    if (!current || current.id === last) return;
    last = current.id;
    for (const link of links) {
      if (link.hash === '#' + last) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(refresh);
  }
  function measure() {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    schedule();
  }
  if (typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(header);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', measure);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);
  mobile.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    target.setAttribute('tabindex', '-1');
    target.focus({preventScroll:true});
    mobile.open = false;
  });
  mobile.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.open) {
      mobile.open = false;
      mobile.querySelector('summary').focus();
    }
  });
  measure();
})();
