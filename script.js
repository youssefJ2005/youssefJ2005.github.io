document.documentElement.classList.add('js-ready');
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav');
if(toggle&&nav){const close=()=>{toggle.setAttribute('aria-expanded','false');toggle.classList.remove('menu-open');nav.classList.remove('is-open');toggle.querySelector('.sr-only').textContent='Ouvrir le menu'};toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.classList.toggle('menu-open',open);nav.classList.toggle('is-open',open);toggle.querySelector('.sr-only').textContent=open?'Fermer le menu':'Ouvrir le menu'});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus()}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))close()})}

// Reveal page sections as they enter view; content remains visible without JS.
const revealTargets = document.querySelectorAll('main > section, .timeline article, .project-panel, .contact-options a');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${(window.matchMedia('(max-width: 767px)').matches ? (index % 2) * 40 : (index % 4) * 80)}ms`);
  });
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -28px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
}

const personalHeroItems = document.querySelectorAll('.home-hero .eyebrow, .home-hero h1, .home-hero .intro, .home-hero .actions, .home-hero .hero-index');
personalHeroItems.forEach((element, index) => { element.classList.add('hero-stagger'); element.style.setProperty('--stagger', `${index * 60}ms`); });

const glassHeader = document.querySelector('.site-header, .bar');
if (glassHeader) { let glassQueued = false; const updateGlass = () => { glassHeader.classList.toggle('is-scrolled', window.scrollY > 8); glassQueued = false; }; window.addEventListener('scroll', () => { if (!glassQueued) { glassQueued = true; requestAnimationFrame(updateGlass); } }, { passive: true }); updateGlass(); }
