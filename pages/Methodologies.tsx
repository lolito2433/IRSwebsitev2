
import React from 'react';
import { Section } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const Icons = {
  Phone: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  FaceToFace: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Online: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Hybrid: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  )
};

export const Methodologies = () => {
  const { t } = useLanguage();

  const modes = [
    { key: 'phone', Icon: Icons.Phone },
    { key: 'face-to-face', Icon: Icons.FaceToFace },
    { key: 'online', Icon: Icons.Online },
    { key: 'hybrid', Icon: Icons.Hybrid }
  ];

  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-6">{t('methodologies.title')}</h1>
          <p className="text-xl md:text-2xl text-gray-800 max-w-4xl leading-relaxed font-medium">
            {t('methodologies.intro')}
          </p>
          <div className="mt-10 p-8 md:p-12 bg-irs-green/5 border-l-8 border-irs-green max-w-5xl italic font-serif text-xl md:text-3xl text-gray-800 leading-relaxed shadow-sm">
            {t('methodologies.quote')}
          </div>
        </div>
      </header>

      <Section title={t('methodologies.rigorTitle')} subtitle={t('methodologies.rigorSubtitle')}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Liste à puces à gauche */}
          <div className="bg-gray-50 p-10 border border-gray-100 space-y-8 shadow-inner">
            {(t('methodologies.deliveryItems') as any[]).map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start group">
                <div className="w-1.5 h-1.5 bg-irs-green rounded-full mt-2.5 group-hover:scale-150 transition-transform"></div>
                <div>
                  <h4 className="font-bold text-gray-900 uppercase tracking-widest text-xs mb-1">{item.label}</h4>
                  <p className="text-[0.95rem] text-gray-600 font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Bloc de texte à droite */}
          <div className="space-y-8 text-xl text-gray-800 leading-relaxed font-medium">
            <p>{t('methodologies.rigorText1')}</p>
            <p className="text-gray-900 font-bold">{t('methodologies.rigorText2')}</p>
          </div>
        </div>
      </Section>

      <Section title={t('methodologies.modesTitle')} bg="gray" subtitle={t('methodologies.modesSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(t('methodologies.modes') as any[]).map((mode, idx) => {
            const Icon = modes[idx].Icon;
            return (
              <div 
                key={idx} 
                className="group p-12 bg-white border border-gray-100 shadow-sm flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(45,90,39,0.1)] hover:border-irs-green/40 active:scale-95 cursor-default relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                
                <div className="mb-10 text-gray-400 group-hover:text-irs-green transition-colors duration-300 relative z-10">
                   <Icon />
                </div>
                
                <h3 className="text-[0.75rem] font-black mb-6 text-gray-900 tracking-[0.3em] uppercase relative z-10 group-hover:text-irs-green transition-colors">
                  {mode.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed text-[1rem] font-medium relative z-10">
                  {mode.desc}
                </p>
                
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-irs-green transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(45,90,39,0.5)]"></div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title={t('methodologies.deliveryTitle')} subtitle={t('methodologies.deliverySubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {(t('methodologies.cards') as any[]).map((card, idx) => (
            <div key={idx} className="p-10 border border-gray-100 bg-white hover:border-irs-green transition-all duration-500 shadow-sm flex flex-col items-start group">
              <div className="text-5xl font-serif text-irs-green/10 mb-8 font-bold group-hover:text-irs-green/20 transition-colors select-none">
                {`0${idx + 1}`}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">{card.title}</h4>
              <p className="text-gray-600 text-[1rem] font-medium leading-relaxed">{card.desc}</p>
              <div className="h-0.5 w-10 bg-irs-green/20 mt-8 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};
