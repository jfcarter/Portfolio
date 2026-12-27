'use strict';

const all = (query) => [...document.querySelectorAll(query)];

// Phone menu
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = document.body.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
});

// Trailers open in a window on the page. Without JavaScript the link opens YouTube.
all('[data-video]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const box = document.createElement('dialog');
    box.innerHTML = '<form method="dialog"><b></b><button>Close</button></form>';
    box.querySelector('b').textContent = link.dataset.title;
    box.setAttribute('aria-label', link.dataset.title);
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
    player.title = link.dataset.title;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allowFullscreen = true;
    box.append(player);
    box.addEventListener('close', () => { box.remove(); link.focus(); });
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
    document.body.append(box);
    box.showModal();
  });
});

// Home: pointing at a game shows it behind the menu
const picks = all('.pick a[data-back]');
picks.forEach((pick) => {
  const show = () => {
    picks.forEach((other) => other.classList.toggle('on', other === pick));
    all('.back img').forEach((img) => img.classList.toggle('on', img.id === pick.dataset.back));
  };
  pick.addEventListener('pointerenter', show);
  pick.addEventListener('focus', show);
});

// Games: screenshots change the picture behind the game
all('.shots button').forEach((button) => {
  button.addEventListener('click', () => {
    const game = button.closest('.game');
    game.querySelector('.bg').src = button.dataset.shot;
    game.querySelectorAll('.shots button').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
  });
});

// Jump bar: mark the section on screen
const marks = all('.rail a');
if (marks.length) {
  const watch = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      marks.forEach((mark) => {
        const on = mark.hash === `#${entry.target.id}`;
        mark.classList.toggle('on', on);
        if (on) mark.parentElement.scrollTo({ left: mark.offsetLeft - 20 });
      });
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  marks.forEach((mark) => watch.observe(document.querySelector(mark.hash)));
}

// Projects: filter
const filters = all('[data-filter]');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    all('[data-kind]').forEach((card) => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.kind !== button.dataset.filter;
    });
  });
});

// Pages with a picture behind the header: fill the header in after scrolling
const fillHeader = () => document.body.classList.toggle('moved', scrollY > 40);
addEventListener('scroll', fillHeader, { passive: true });
fillHeader();
