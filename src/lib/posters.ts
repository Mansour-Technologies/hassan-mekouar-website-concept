/** Click-to-play for official YouTube posters + image fallback. */
export function initPosters() {
  document.querySelectorAll<HTMLElement>('[data-poster]').forEach((el) => {
    const btn = el.querySelector<HTMLButtonElement>('.poster__btn');
    const img = el.querySelector<HTMLImageElement>('.poster__img');
    if (!btn) return;
    // YouTube answers a missing thumbnail with a 120×90 grey placeholder: treat it as a failure too
    const check = () => { if (img && img.complete && (img.naturalWidth === 0 || img.naturalWidth <= 120)) el.classList.add('is-fallback'); };
    if (img) { if (img.complete) check(); else img.addEventListener('load', check, { once: true }); }
    btn.addEventListener('click', () => {
      const id = el.dataset.poster!;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      f.title = el.dataset.title || 'Vidéo YouTube';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      el.classList.add('is-playing');
      btn.replaceWith(f);
      f.focus();
    });
  });
  // external triggers: any [data-play="<id>"] button starts the poster of that video
  document.querySelectorAll<HTMLButtonElement>('[data-play]').forEach((b) => {
    b.addEventListener('click', () => {
      const p = document.querySelector<HTMLElement>(`[data-poster="${b.dataset.play}"]`);
      const btn = p?.querySelector<HTMLButtonElement>('.poster__btn');
      if (!p || !btn) return;
      p.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      btn.click();
    });
  });
}
