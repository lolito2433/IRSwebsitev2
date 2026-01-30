
import React, { useState } from 'react';
import { Section, Input, TextArea, Button, Card, Select } from '../components/UI';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Participate = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fields = t('participate.fields');

  const getSelectPlaceholder = () => {
    const lang = t('nav.home'); // dummy check for current lang
    if (lang === 'Home') return 'Select an option...';
    if (lang === 'Inicio') return 'Seleccione una opción...';
    if (lang === 'Startseite') return 'Bitte wählen...';
    return 'Sélectionnez une option...';
  };

  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-3">{t('participate.title')}</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-4xl leading-relaxed font-medium">
            {t('participate.intro')}
          </p>
        </div>
      </header>

      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
          
          {/* Left Column: Engagement & Guarantees */}
          <div className="lg:col-span-5 space-y-12">
            
            <div className="space-y-12">
              <div className="space-y-8">
                <h3 className="text-[0.7rem] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 border-b border-gray-100 pb-4">
                  {t('participate.whyTitle')}
                </h3>
                <ul className="space-y-6">
                  {(t('participate.whyItems') as string[]).map((txt, i) => (
                    <li key={i} className="flex items-start gap-6 group">
                      <div className="w-12 h-12 bg-irs-green-light rounded-sm flex items-center justify-center shrink-0 group-hover:bg-irs-green group-hover:text-white transition-colors duration-300">
                        <span className="text-sm font-black">{i + 1}</span>
                      </div>
                      <span className="text-lg font-bold text-gray-800 leading-tight pt-2">{txt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Guarantees Box - Professional & Reassuring */}
              <div className="relative p-10 bg-gray-900 text-white rounded-sm overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-irs-green opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <span className="text-irs-green font-black text-[0.6rem] uppercase tracking-[0.4em] mb-4 block">
                    Engagement Qualité
                  </span>
                  <h4 className="text-2xl font-bold mb-6 tracking-tight">
                    {t('participate.guaranteesTitle')}
                  </h4>
                  <ul className="space-y-4 text-[0.9rem] text-gray-400 font-medium">
                    {(t('participate.guarantees') as string[]).map((g, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <svg className="w-4 h-4 text-irs-green shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                        {g}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-gray-800 flex items-center gap-3 text-irs-green font-bold text-[0.65rem] uppercase tracking-widest">
                    <span className="w-6 h-[1px] bg-irs-green"></span>
                    RGPD Compliant
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Balance Element */}
            <div className="hidden lg:block pt-10 opacity-10">
               <svg width="100%" height="60" viewBox="0 0 400 60" fill="none">
                 <rect x="0" y="28" width="400" height="1" fill="currentColor" className="text-irs-green"/>
                 <circle cx="200" cy="28" r="4" fill="currentColor" className="text-irs-green"/>
                 <circle cx="20" cy="28" r="2" fill="currentColor" className="text-irs-green"/>
                 <circle cx="380" cy="28" r="2" fill="currentColor" className="text-irs-green"/>
               </svg>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-20 bg-[#F9FAFB] text-center border border-irs-green/10 flex flex-col items-center shadow-sm">
                <div className="w-20 h-20 bg-irs-green text-white rounded-full flex items-center justify-center mb-10 shadow-lg shadow-irs-green/20">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-3xl font-extrabold mb-6 text-gray-900 uppercase tracking-tight">{t('participate.formTitle')}</h3>
                <p className="text-gray-600 text-lg mb-12 font-medium leading-relaxed max-w-md mx-auto">{t('participate.formText')}</p>
                <Button variant="outline" onClick={() => setSubmitted(false)} className="px-16 py-5 font-bold">{t('participate.formCta')}</Button>
              </div>
            ) : (
              <div className="bg-white p-10 xl:p-16 border border-gray-100 shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-irs-green"></div>
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-gray-900 tracking-tight mb-2 uppercase">{t('participer.formSubTitle') || 'Inscription Citoyenne'}</h3>
                  <p className="text-gray-400 font-medium text-sm">{t('footer.slogan')}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <Input label={fields.firstName} required />
                    <Input label={fields.lastName} required />
                  </div>
                  
                  <Input label={fields.email} type="email" required />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <Input label={fields.phone} required />
                    <Input label={fields.location} required />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <Input label={fields.age} type="number" required />
                    <Select 
                      label={fields.participation} 
                      options={t('participate.options') as string[]} 
                      placeholder={getSelectPlaceholder()} 
                      required
                    />
                  </div>
                  
                  <TextArea label={fields.message} required />
                  
                  <div className="flex items-start space-x-4 pt-8">
                    <input type="checkbox" required className="mt-1 h-5 w-5 text-irs-green border-gray-300 rounded focus:ring-irs-green shrink-0 cursor-pointer" />
                    <p className="text-[0.7rem] text-gray-500 leading-relaxed font-medium">
                      {t('participate.consent')} <Link to="/legal" className="underline text-irs-green font-bold">{t('nav.privacy')}</Link>.
                    </p>
                  </div>
                  
                  <div className="pt-10">
                    <Button type="submit" className="w-full py-6 text-base font-black tracking-[0.3em]">
                      {t('participate.btn')}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
};
