// Adds a pause button to each looping clip, and plays clips only while they are on screen.
{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = new IntersectionObserver(entries => {
    for (const { target: v, isIntersecting } of entries) {
      if (isIntersecting && !v.dataset.stopped) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.2 });
  for (const v of document.querySelectorAll('.clip video')) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pp';
    b.setAttribute('aria-label', 'Play or pause animation');
    const label = () => { b.textContent = v.paused ? 'Play' : 'Pause'; };
    if (still) v.dataset.stopped = '1';
    b.onclick = () => {
      if (v.paused) { delete v.dataset.stopped; v.play().catch(() => {}); }
      else { v.dataset.stopped = '1'; v.pause(); }
    };
    v.onplay = v.onpause = label;
    label();
    v.parentNode.after(b);
    seen.observe(v);
  }
}
