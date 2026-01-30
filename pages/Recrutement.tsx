
import React from 'react';
import { Section, Card, Button } from '../components/UI';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const RecruitIcon = () => (
  <svg className="w-20 h-20 text-irs-green opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);

export const Recrutement = () => {
  const { t } = useLanguage();
  
  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-6">{t('recrutement.title')}</h1>
          <p className="text-lg md:text-xl text-gray-800 max-w-4xl leading-relaxed font-medium">
            {t('recrutement.intro')}
          </p>
        </div>
      </header>

      <Section title={t('recrutement.approachTitle')} subtitle={t('recrutement.approachSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <p className="text-lg text-gray-800 leading-relaxed font-medium">
              {t('recrutement.approachText')}
            </p>
            <p className="text-gray-900 font-bold border-l-8 border-irs-green pl-8 py-3 bg-gray-50">
              {t('recrutement.approachQuote')}
            </p>
            <ul className="space-y-5 pt-4">
              {(t('recrutement.approachItems') as string[]).map((item) => (
                <li key={item} className="flex items-center space-x-6 text-xl text-gray-800 font-bold">
                  <div className="w-2.5 h-2.5 bg-irs-green rounded-full shrink-0 shadow-lg shadow-irs-green/20"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:flex justify-center items-center p-16 bg-[#F9FAFB] rounded-sm border border-gray-100 opacity-20">
             <svg width="200" height="200" viewBox="0 0 100 100" className="text-irs-green">
               <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" fill="none" />
               <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="0.5" />
               <circle cx="50" cy="50" r="4" fill="currentColor" />
               {[20, 80].map(x => [20, 80].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="currentColor" />))}
             </svg>
          </div>
        </div>
      </Section>

      <Section title={t('recrutement.methodTitle')} bg="gray" subtitle={t('recrutement.methodSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(t('recrutement.steps') as any[]).map((step, idx) => (
            <div key={idx} className="relative p-10 bg-white shadow-sm border border-gray-100 group hover:border-irs-green transition-all duration-500 flex flex-col items-start">
              <div className="text-5xl font-black text-irs-green/10 mb-8 group-hover:text-irs-green/20 transition-colors duration-500 select-none">
                {`0${idx + 1}`}
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 tracking-tight uppercase tracking-widest leading-tight">
                {step.title}
              </h3>
              <p className="text-gray-800 text-[0.9rem] leading-relaxed font-medium">
                {step.desc}
              </p>
              <div className="h-0.5 w-10 bg-irs-green/20 mt-8 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t('recrutement.missionTitle')} subtitle={t('recrutement.missionSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {(t('recrutement.missions') as any[]).map((m, i) => (
            <Card key={i} title={m.title}>{m.desc}</Card>
          ))}
        </div>
        <div className="flex justify-center pt-4">
          <Link to="/references">
            <Button variant="outline" className="px-12 py-5 shadow-lg shadow-irs-green/5">{t('recrutement.missionCta')}</Button>
          </Link>
        </div>
      </Section>
    </>
  );
};
