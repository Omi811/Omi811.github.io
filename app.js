(() => {
  'use strict';

  const labels = { black: 'Black', silver: 'Silver', glacier: 'Glacier', burgundy: 'Burgundy' };
  const root = document.documentElement;
  const finishLabel = document.getElementById('finishLabel');

  document.querySelectorAll('.swatch[data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const finish = btn.dataset.finish;
      root.setAttribute('data-finish', finish);
      if (finishLabel) finishLabel.textContent = labels[finish] || finish;
      document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('is-active', s === btn));
    });
  });

  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
