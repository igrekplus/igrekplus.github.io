const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const track = gallery.querySelector('.slide-track');
  const slides = [...track.querySelectorAll('.slide')];
  const controls = gallery.querySelector('.gallery-controls');
  const previous = controls.querySelector('[data-previous]');
  const next = controls.querySelector('[data-next]');
  const count = controls.querySelector('output');
  let active = 0;
  let frame;

  function startOf(slide) {
    return slide.offsetLeft - slides[0].offsetLeft;
  }

  function sync() {
    const nearest = slides.reduce((best, slide, index) =>
      Math.abs(track.scrollLeft - startOf(slide)) < Math.abs(track.scrollLeft - startOf(slides[best]))
        ? index : best, 0);
    if (active !== nearest) active = nearest;
    const label = (active + 1) + ' / ' + slides.length;
    if (count.textContent !== label) count.textContent = label;
    previous.disabled = active === 0;
    next.disabled = active === slides.length - 1;
  }

  function move(step) {
    const index = Math.min(Math.max(active + step, 0), slides.length - 1);
    track.scrollTo({ left: startOf(slides[index]), behavior: reduceMotion.matches ? 'instant' : 'smooth' });
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(sync);
  }, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target === track && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  if (slides.length > 1) controls.hidden = false;
  sync();
});

const dayLinks = [...document.querySelectorAll('.date-list a')];

function showCurrentDay() {
  const hash = location.hash || dayLinks[0]?.hash;
  dayLinks.forEach(link => {
    if (link.hash === hash) link.setAttribute('aria-current', 'date');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('hashchange', showCurrentDay);
showCurrentDay();
