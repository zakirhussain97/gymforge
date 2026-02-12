/**
 * GymForge — Hash-based Page Router
 *
 * Routes:
 *   #/        → Home (Generator)
 *   #/about   → About Us
 *   #/goal    → Our Goal
 */

type Route = '/' | '/about' | '/goal';

const ROUTES: Route[] = ['/', '/about', '/goal'];

/** Get the current route from the URL hash */
function getCurrentRoute(): Route {
  const hash = window.location.hash.replace('#', '') || '/';
  return ROUTES.includes(hash as Route) ? (hash as Route) : '/';
}

/** Show the active page, hide others, with a smooth transition */
function navigateTo(route: Route): void {
  const pages = document.querySelectorAll<HTMLElement>('.page');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');

  // Update page visibility
  pages.forEach((page) => {
    const pageRoute = page.dataset.route;
    if (pageRoute === route) {
      page.classList.add('page--active');
      page.classList.remove('page--hidden');
    } else {
      page.classList.remove('page--active');
      page.classList.add('page--hidden');
    }
  });

  // Update active nav link
  navLinks.forEach((link) => {
    const linkRoute = link.dataset.route;
    if (linkRoute === route) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll to top on page change
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/** Initialize the router */
export function initRouter(): void {
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');

  // Handle nav link clicks
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const route = link.dataset.route || '/';
      window.location.hash = route;
    });
  });

  // Handle logo click → go home
  const logo = document.querySelector<HTMLAnchorElement>('.nav-logo');
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.hash = '/';
    });
  }

  // Listen for hash changes
  window.addEventListener('hashchange', () => {
    navigateTo(getCurrentRoute());
  });

  // Initial route
  navigateTo(getCurrentRoute());
}
