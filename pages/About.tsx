
import React from 'react';
import { Section, Card } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

export const About = () => {
  const { t } = useLanguage();

  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-4">{t('about.title')}</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-4xl leading-relaxed font-medium">
            {t('about.intro')}
          </p>
        </div>
      </header>

      <Section title={t('about.teamTitle')} subtitle={t('about.teamSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <p className="text-xl text-gray-700 leading-relaxed font-medium">
              {t('about.teamText')}
            </p>
            <div className="p-10 border-l-8 border-irs-green bg-[#F9FAFB] shadow-sm">
              <p className="text-2xl text-gray-900 leading-snug font-extrabold italic tracking-tight">
                {t('about.teamQuote')}
              </p>
            </div>
          </div>
          <div className="bg-[#F9FAFB] aspect-video flex flex-col items-center justify-center text-irs-green border border-gray-100 rounded-sm relative overflow-hidden group">
             <svg className="w-20 h-20 opacity-10 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011-1v5m-4 0h4" /></svg>
             <span className="mt-6 text-[0.65rem] uppercase tracking-[0.3em] font-black opacity-40">{t('common.irsExpertise')}</span>
             <div className="absolute inset-0 bg-irs-green opacity-0 group-hover:opacity-[0.02] transition-opacity"></div>
          </div>
        </div>
      </Section>

      <Section title={t('about.techTitle')} bg="gray" subtitle={t('about.techSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(t('about.techCards') as any[]).map((card, idx) => (
            <Card key={idx} title={card.title}>{card.desc}</Card>
          ))}
        </div>
      </Section>
    </>
  );
};
