
import React from 'react';
import PageMasthead from '../components/PageMasthead';
import expertiseDomains from '../data/expertiseDomains.json';

const Expertise: React.FC = () => {
  const domains = expertiseDomains;

  return (
    <div className="inner-page page-expertise">
      {/* Header */}
      <PageMasthead number={"02"} title={"Expertise"} signature={"Une expertise complète au service de l’innovation"} description={"L’approche de Charmant Nyungu K. relie la data science, l’ingénierie logicielle, la cybersécurité et la transformation organisationnelle pour construire des solutions intégrées et durables."} image={"/photos/IMG_7837.JPG"} />

      {/* Stratégie */}
      <section id="page-content" className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center border-b border-slate-100">
        <div>
           <h2 className="text-4xl font-bold mb-6 italic">La Stratégie par l'Action</h2>
           <p className="text-lg text-slate-600 leading-relaxed mb-8">
             Chaque domaine d'expertise est abordé avec une double approche : la vision stratégique pour définir la direction, et l'excellence technique pour garantir la réalisation. Mon objectif est de fournir des solutions robustes, sécurisées et alignées avec vos objectifs à long terme.
           </p>
           <img src="/photos/IMG_0866.jpg" className="rounded-2xl shadow-lg object-cover h-64 w-full" alt="Charmant Nyungu K. en action" loading="lazy" decoding="async" />
        </div>
        <div className="bg-slate-50 p-8 rounded-3xl grid grid-cols-2 gap-4">
           {[5, 7, 100, "∞"].map((val, i) => (
             <div key={i} className="bg-white p-6 rounded-2xl shadow-sm text-center border border-slate-100">
                <div className="text-3xl font-black text-amber-600 mb-1">{val}</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                  {i === 0 ? "Ans d'expertise" : i === 1 ? "Projets lancés" : i === 2 ? "Entreprises" : "Impact"}
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Domaines Détaillés */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-14 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Consultant en transformation digitale, IA et cybersécurité à Kinshasa, en RDC et en Afrique</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Basé à Kinshasa et à Dakar, Charmant Nyungu K. accompagne les institutions publiques, les entreprises et les projets d'envergure
            en République démocratique du Congo, au Sénégal et sur le continent : stratégie et souveraineté numérique, data science et
            intelligence artificielle, cybersécurité, conception de plateformes, stratégie digitale et formation des équipes.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map(d => (
            <div key={d.id} className="p-10 rounded-3xl bg-white border border-slate-200 hover:border-amber-500 transition-all group flex flex-col h-full">
              <div className="text-5xl font-black text-slate-100 group-hover:text-amber-50 transition-colors mb-6">{d.id}</div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 leading-tight">{d.title}</h3>
              <p className="text-slate-600 text-sm mb-8 flex-grow leading-relaxed">{d.desc}</p>
              <div className="pt-6 border-t border-slate-100">
                <ul className="space-y-2">
                   {d.points.map((p, i) => (
                     <li key={i} className="text-xs font-bold text-slate-500 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                       {p}
                     </li>
                   ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-24 bg-amber-600 text-white text-center">
         <div className="max-w-4xl mx-auto px-6">
           <h2 className="text-4xl font-bold mb-8 italic">Une expertise tournée vers l'avenir</h2>
           <p className="text-xl opacity-90 leading-relaxed font-light">
             L'expertise de Charmant Nyungu K. ne se limite pas à la technique. Elle s'étend à la vision stratégique, à la gouvernance et à la philosophie du changement, pour faire de la technologie un outil de dignité et d'émancipation.
           </p>
         </div>
      </section>
    </div>
  );
};

export default Expertise;
