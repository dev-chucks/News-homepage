const navToggle = document.getElementById('navToggle');
const navToggleIcon = document.getElementById('navToggleIcon');
const primaryNav = document.getElementById('primaryNav');
const navOverlay = document.getElementById('navOverlay');

function openNav() {
  primaryNav.classList.add('is-open');
  navOverlay.classList.add('is-visible');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggleIcon.src = 'assets/images/icon-menu-close.svg';
}

function closeNav() {
  primaryNav.classList.remove('is-open');
  navOverlay.classList.remove('is-visible');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggleIcon.src = 'assets/images/icon-menu.svg';
}

function toggleNav() {
  const isOpen = primaryNav.classList.contains('is-open');
  isOpen ? closeNav() : openNav();
}

navToggle.addEventListener('click', toggleNav);
navOverlay.addEventListener('click', closeNav);