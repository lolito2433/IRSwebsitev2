
import React from 'react';
import { Section } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

export const References = () => {
  const { t } = useLanguage();

  const referencesList = t('references.list') as any[];
  const referenceTypes = t('references.types');

  const getTranslatedType = (idx: number) => {
    const keys = ['recruitment', 'concertation', 'quant', 'dialogue', 'mixed', 'qual'];
    return referenceTypes[keys[idx % keys.length]];
  };

  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-6">{t('references.title')}</h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-4xl leading-relaxed font-medium">
            {t('references.intro')}
          </p>
          
          {/* Reference Widgets below text */}
          <div className="flex flex-wrap gap-4 mt-12">
            {(t('references.tags') as string[]).map((tag, idx) => (
              <div 
                key={tag} 
                className="animate-green-pulse px-6 py-3 bg-white text-irs-green text-[0.7rem] font-bold uppercase tracking-[0.25em] border border-irs-green/20 rounded-sm shadow-sm flex items-center gap-3 transition-all duration-300 hover:text-irs-green hover:border-irs-green hover:shadow-[0_0_15px_rgba(45,90,39,0.3)] cursor-default"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-irs-green/40 group-hover:bg-irs-green"></div>
                {tag}
              </div>
            ))}
          </div>
        </div>
      </header>

      <Section title="Missions" bg="gray" subtitle={t('references.subtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {referencesList.map((ref, idx) => (
            <div key={idx} className="p-10 bg-white border border-gray-100 hover:border-irs-green transition-all duration-300 shadow-sm flex flex-col h-full group">
              <div className="flex justify-between items-start mb-6">
                <span className="text-[0.6rem] font-bold text-irs-green uppercase tracking-[0.2em] bg-irs-green/5 px-3 py-1 rounded-sm border border-irs-green/10 transition-colors duration-300 group-hover:border-irs-green/30 group-hover:text-irs-green group-hover:bg-irs-green/5">
                  {getTranslatedType(idx)}
                </span>
                <span className="text-[0.7rem] font-bold text-gray-400 tracking-wider">{ref.year}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-irs-green transition-colors tracking-tight">{ref.title}</h3>
              <p className="text-gray-600 font-bold mb-auto text-base leading-snug">{ref.institution}</p>
              <div className="mt-10 flex items-center gap-3 text-irs-green font-bold text-[0.65rem] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 hover:text-irs-green cursor-pointer">
                {t('common.details')}
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="text-center bg-white border-t border-gray-100">
         <div className="max-w-2xl mx-auto py-12">
           <h2 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight uppercase leading-none">{t('common.certified')}</h2>
           <p className="text-gray-700 font-medium text-lg leading-relaxed mb-12">
             {t('common.certifiedDesc')}
           </p>
           <div className="h-1 w-24 bg-irs-green mx-auto transition-all duration-500 group-hover:w-48"></div>
         </div>
      </Section>
    </>
  );
};
