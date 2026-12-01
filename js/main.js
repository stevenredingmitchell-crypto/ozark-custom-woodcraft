// Ozark Custom Woodcraft — small interactions

// Gallery filter
document.querySelectorAll('.filter').forEach(function (button) {
  button.addEventListener('click', function () {
    var choice = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(function (b) {
      var active = b === button;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('.product').forEach(function (card) {
      card.hidden = !(choice === 'all' || card.dataset.category === choice);
    });
  });
});

// Mobile menu
var toggle = document.querySelector('.nav-toggle');
var nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    });
  });
}

// Keep the footer year current
var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
