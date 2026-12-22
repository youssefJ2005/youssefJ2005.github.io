document.documentElement.classList.add('js-ready');
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav');
if(toggle&&nav){const close=()=>{toggle.setAttribute('aria-expanded','false');toggle.classList.remove('menu-open');nav.classList.remove('is-open');toggle.querySelector('.sr-only').textContent='Ouvrir le menu'};toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.classList.toggle('menu-open',open);nav.classList.toggle('is-open',open);toggle.querySelector('.sr-only').textContent=open?'Fermer le menu':'Ouvrir le menu'});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus()}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))close()})}

// Split only text nodes so existing inline markup and line breaks stay intact.
function addWordReveal(heading) {
  const accessibleText = heading.innerText.replace(/\s+/g, ' ').trim();
  heading.setAttribute('aria-label', accessibleText);
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let wordIndex = 0;
  nodes.forEach(node => {
    const parts = node.nodeValue.split(/(\s+)/);
    const fragment = document.createDocumentFragment();
    parts.forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) fragment.append(document.createTextNode(part));
      else {
        const word = document.createElement('span');
        word.className = 'word-reveal';
        word.setAttribute('aria-hidden', 'true');
        word.style.setProperty('--word-delay', `${Math.min(wordIndex++, 8) * 55}ms`);
        word.textContent = part;
        fragment.append(word);
      }
    });
    node.replaceWith(fragment);
  });
  heading.classList.add('words-prepared');
}
document.querySelectorAll('.home-hero h1').forEach(addWordReveal);

// Reveal individual steps and page sections. Observer plus viewport fallback prevents hidden content.
const revealTargets = document.querySelectorAll('main > section, .timeline article, .project-panel, .contact-options a');
const stepTargets = document.querySelectorAll('.step-card');
const allRevealTargets = [...revealTargets, ...stepTargets, ...document.querySelectorAll('.words-prepared')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const smallScreen = window.matchMedia('(max-width: 767px)').matches;
if ('IntersectionObserver' in window && !reducedMotion) {
  allRevealTargets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${smallScreen ? (index % 2) * 40 : (index % 4) * 80}ms`);
  });
  document.querySelectorAll('.words-prepared').forEach(heading => heading.classList.add('words-ready'));
  const makeVisible = element => element.classList.add('is-visible');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { makeVisible(entry.target); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -12px 0px' });
  allRevealTargets.forEach(element => revealObserver.observe(element));
  const revealVisibleNow = () => {
    const viewportHeight = window.innerHeight;
    allRevealTargets.forEach(element => {
      if (element.classList.contains('is-visible')) return;
      const rect = element.getBoundingClientRect();
      const visible = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
      if (visible > 0 && visible / Math.max(rect.height, 1) >= 0.12) makeVisible(element);
    });
  };
  revealVisibleNow();
  let revealFrame = false;
  window.addEventListener('scroll', () => {
    if (!revealFrame) { revealFrame = true; requestAnimationFrame(() => { revealVisibleNow(); revealFrame = false; }); }
  }, { passive: true });
  window.addEventListener('hashchange', revealVisibleNow);
} else {
  allRevealTargets.forEach(element => element.classList.add('is-visible'));
  document.querySelectorAll('.words-prepared').forEach(heading => heading.classList.add('words-ready', 'is-visible'));
}

const personalHeroItems = document.querySelectorAll('.home-hero .eyebrow, .home-hero h1, .home-hero .intro, .home-hero .actions, .home-hero .hero-index');
personalHeroItems.forEach((element, index) => { element.classList.add('hero-stagger'); element.style.setProperty('--stagger', `${index * 60}ms`); });

const glassHeader = document.querySelector('.site-header, .bar');
if (glassHeader) { let glassQueued = false; const updateGlass = () => { glassHeader.classList.toggle('is-scrolled', window.scrollY > 8); glassQueued = false; }; window.addEventListener('scroll', () => { if (!glassQueued) { glassQueued = true; requestAnimationFrame(updateGlass); } }, { passive: true }); updateGlass(); }
