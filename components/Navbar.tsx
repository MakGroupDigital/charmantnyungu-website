
import React, { useState, useEffect } from 'react';
import { getPathForPage, handleInternalLinkClick, navigateToPage, PageType } from '../utils/navigation';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const immersiveUrl = '/immersive/index.html';

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavigation = (pageId: string) => {
    onNavigate(pageId);
    navigateToPage(pageId as Parameters<typeof navigateToPage>[0]);
    setTimeout(() => window.scrollTo(0, 0), 10);
    setMobileMenuOpen(false);
  };

  const handleContactNavigation = () => {
    setMobileMenuOpen(false);
    onNavigate('home');
    navigateToPage('home');
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const linkProps = (pageId: PageType) => ({
    href: getPathForPage(pageId),
    onClick: (event: React.MouseEvent<HTMLAnchorElement>) => handleInternalLinkClick(event, () => handleNavigation(pageId)),
  });

  const navLinks: { label: string; id: PageType }[] = [
    { label: 'Accueil', id: 'home' },
    { label: 'À Propos', id: 'about' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Projets', id: 'projects' },
    { label: 'Recherche', id: 'research' },
    { label: 'Cours', id: 'courses' },
    { label: 'Manifeste', id: 'manifeste' },
    { label: 'Tribune', id: 'tribune' },
    { label: 'Galerie', id: 'gallery' },
  ];

  return (
    <nav className="editorial-nav" aria-label="Navigation principale">
      <div className="editorial-nav-inner">
        <a className="editorial-brand" {...linkProps('home')}><img className="brand-signature" src="/cnk-signature.svg?v=3" alt="Charmant Nyungu K." /><small>Innovation & souveraineté numérique</small></a>
        <div className="editorial-desktop-links">{navLinks.slice(0, 5).map(link => <a key={link.id} {...linkProps(link.id)} aria-current={currentPage === link.id ? 'page' : undefined}>{link.label}</a>)}</div>
        <div className="editorial-nav-actions"><button className="nav-contact" onClick={handleContactNavigation}>Échangeons <span aria-hidden="true">↗</span></button><button className="editorial-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-expanded={mobileMenuOpen} aria-controls="editorial-menu">{mobileMenuOpen ? 'Fermer −' : 'Menu +'}</button></div>
      </div>
      {mobileMenuOpen && <div id="editorial-menu" className="editorial-menu">{navLinks.map(link => <a key={link.id} {...linkProps(link.id)} aria-current={currentPage === link.id ? 'page' : undefined}>{link.label}<span aria-hidden="true">↗</span></a>)}<a href={immersiveUrl}>Version immersive ↗</a></div>}
    </nav>
  );

};

export default Navbar;
