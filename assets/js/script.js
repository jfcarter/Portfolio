'use strict';

// Trailers load the YouTube player only when pressed. Without JavaScript the link opens YouTube.
document.querySelectorAll('[data-video]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const box = document.createElement('div');
    box.className = 'video';
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
    player.title = link.querySelector('img').alt;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allowFullscreen = true;
    box.append(player);
    link.replaceWith(box);
    player.focus();
  });
});

// Project filter
const filters = document.querySelectorAll('[data-filter]');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    document.querySelectorAll('[data-kind]').forEach((card) => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.kind !== button.dataset.filter;
    });
  });
});
