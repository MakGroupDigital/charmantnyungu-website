export type PageType =
  | 'home'
  | 'about'
  | 'expertise'
  | 'projects'
  | 'research'
  | 'manifeste'
  | 'courses'
  | 'tribune'
  | 'legal'
  | 'gallery';

const pagePaths: Record<PageType, string> = {
  home: '/',
  about: '/a-propos',
  expertise: '/expertise',
  projects: '/projets',
  research: '/recherche/pe2m2e',
  manifeste: '/manifeste/etre-artificiel-autonome-ia-2070',
  courses: '/package-cours-complet',
  tribune: '/tribune',
  legal: '/mentions-legales',
  gallery: '/galerie',
};

const aliases = new Map<string, PageType>([
  ['/', 'home'],
  ['/accueil', 'home'],
  ['/a-propos', 'about'],
  ['/expertise', 'expertise'],
  ['/projets', 'projects'],
  ['/recherche', 'research'],
  ['/recherche/pe2m2e', 'research'],
  ['/cours', 'courses'],
  ['/formations', 'courses'],
  ['/package-cours-complet', 'courses'],
  ['/manifeste', 'manifeste'],
  ['/manifeste/etre-artificiel-autonome-ia-2070', 'manifeste'],
  ['/tribune', 'tribune'],
  ['/mentions-legales', 'legal'],
  ['/galerie', 'gallery'],
]);

export const getPathForPage = (page: PageType) => pagePaths[page];

export const getPageFromLocation = (): PageType => {
  const hash = window.location.hash.replace('#', '');

  if (hash) {
    const hashMap = new Map<string, PageType>([
      ['home', 'home'],
      ['about', 'about'],
      ['expertise', 'expertise'],
      ['projects', 'projects'],
      ['research', 'research'],
      ['courses', 'courses'],
      ['manifeste', 'manifeste'],
      ['tribune', 'tribune'],
      ['legal', 'legal'],
      ['gallery', 'gallery'],
    ]);

    const pageFromHash = hashMap.get(hash);
    if (pageFromHash) {
      return pageFromHash;
    }
  }

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const page = aliases.get(pathname);
  
  // Log pour déboguer (à retirer en production si nécessaire)
  if (!page && pathname !== '/') {
    console.warn(`Route non trouvée: ${pathname}, redirection vers home`);
  }
  
  return page || 'home';
};

export const syncLegacyHashRoute = () => {
  const hash = window.location.hash.replace('#', '');

  if (!hash) {
    return;
  }

  const page = getPageFromLocation();
  const nextPath = getPathForPage(page);
  window.history.replaceState({}, '', nextPath);
};

export const navigateToPage = (page: PageType) => {
  const nextPath = getPathForPage(page);

  if (window.location.pathname !== nextPath) {
    window.history.pushState({}, '', nextPath);
  }
};

// Gestionnaire de clic pour les vrais liens <a href="…"> internes :
// navigation sans rechargement, sauf si l'utilisateur veut ouvrir
// le lien dans un nouvel onglet (Ctrl/Cmd/Maj/Alt ou clic du milieu).
export const handleInternalLinkClick = (
  event: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number; preventDefault: () => void },
  go: () => void,
) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  go();
};

// Navigue vers une page depuis un composant qui n'a pas accès à `onNavigate` :
// App écoute `popstate` et affiche la page correspondant à la nouvelle adresse.
export const goToPage = (page: PageType) => {
  navigateToPage(page);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
};
