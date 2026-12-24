const SCENES = ['home', 'letter', 'stars', 'universe', 'wish'];

export function initNavigation() {
  const show = (id) => {
    if (!SCENES.includes(id)) return;
    for (const sceneId of SCENES) {
      const scene = document.getElementById(sceneId);
      const active = sceneId === id;
      scene.hidden = !active;
      scene.classList.toggle('is-active', active);
    }
    document.querySelectorAll('.chapter-dot').forEach((dot) => {
      const current = dot.dataset.go === id;
      dot.classList.toggle('is-current', current);
      if (current) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
    document.getElementById(id).querySelector('h1,h2')?.focus?.({ preventScroll: true });
  };

  document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    show(button.dataset.go);
  }));
  document.getElementById('beginButton').addEventListener('click', () => show('letter'));
  document.getElementById('toStars').addEventListener('click', () => show('stars'));
  document.getElementById('toUniverse').addEventListener('click', () => show('universe'));
  document.getElementById('toWish').addEventListener('click', () => show('wish'));
  document.getElementById('restartButton').addEventListener('click', () => show('home'));

  document.getElementById('openLetter').addEventListener('click', (event) => {
    const envelope = event.currentTarget;
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    envelope.setAttribute('aria-expanded', 'true');
    window.setTimeout(() => {
      document.getElementById('letterPaper').hidden = false;
      document.getElementById('toStars').hidden = false;
      envelope.hidden = true;
    }, 720);
  });

  const initial = location.hash.slice(1);
  if (SCENES.includes(initial) && initial !== 'home') show(initial);
  return { show };
}
