
import React from 'react';
import { getPathForPage, handleInternalLinkClick, navigateToPage, PageType } from '../utils/navigation';

interface FooterProps {
  onNavigate: (p: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavigation = (pageId: PageType) => {
    onNavigate(pageId);
    navigateToPage(pageId);
    setTimeout(() => window.scrollTo(0, 0), 10);
  };

  const linkProps = (pageId: PageType) => ({
    href: getPathForPage(pageId),
    onClick: (event: React.MouseEvent<HTMLAnchorElement>) => handleInternalLinkClick(event, () => handleNavigation(pageId)),
  });

  const socialLinks = [
    { label: 'LinkedIn', href: 'https://cd.linkedin.com/in/charmant-nyungu-k-956970258' },
    { label: 'WhatsApp', href: 'https://wa.me/243835137837?text=Bonjour%20Charmant' },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(245,158,11,0.18),transparent_34%)]"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a {...linkProps('home')} className="mb-6 flex items-center gap-4 text-left text-white">
              <span className="footer-signature"><img src="/cnk-signature-ivory.svg?v=3" alt="Charmant Nyungu K." /><small>Innovation & souveraineté numérique</small></span>
            </a>
            <p className="text-white/62 max-w-sm mb-8 leading-relaxed">
              Bâtissons ensemble les fondations de l'Afrique de demain, un octet à la fois, une idée à la fois.
            </p>
            <div className="flex gap-6">
              {socialLinks.map(social => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer me" className="text-white/42 hover:text-amber-300 transition-colors text-[10px] uppercase font-bold tracking-widest">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Contact</h4>
            <ul className="space-y-4 text-white/62 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                consultant@charmantnyungu.com
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                Kinshasa / Dakar
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-600 font-black">WA</span>
                +243 835 137 837
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Navigation</h4>
            <ul className="space-y-3 text-white/62 text-sm font-medium">
              <li><a {...linkProps('about')} className="hover:text-amber-600 transition-colors">À Propos</a></li>
              <li><a {...linkProps('expertise')} className="hover:text-amber-600 transition-colors">Expertise</a></li>
              <li><a {...linkProps('projects')} className="hover:text-amber-600 transition-colors">Projets</a></li>
              <li><a {...linkProps('research')} className="hover:text-amber-600 transition-colors">Recherche</a></li>
              <li><a {...linkProps('courses')} className="hover:text-amber-600 transition-colors">Package cours complet</a></li>
              <li><a {...linkProps('manifeste')} className="hover:text-amber-600 transition-colors">Manifeste</a></li>
              <li><a {...linkProps('tribune')} className="hover:text-amber-600 transition-colors">Tribune</a></li>
              <li><a {...linkProps('gallery')} className="hover:text-amber-600 transition-colors">Galerie</a></li>
              <li><a {...linkProps('legal')} className="hover:text-amber-600 transition-colors">Mentions Légales</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/38 text-[10px] uppercase font-bold tracking-widest">
          <div>&copy; {new Date().getFullYear()} Charmant Nyungu K. - Tous droits réservés.</div>
          <div className="flex gap-4">
             <a {...linkProps('legal')}>Politique de Confidentialité</a>
             <a {...linkProps('legal')}>Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
