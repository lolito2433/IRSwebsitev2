
import React, { useState } from 'react';
import { Section, Input, TextArea, Button, MultiSelect } from '../components/UI';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Contact = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [selectedStudies, setSelectedStudies] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStudies.length === 0) {
      alert("Veuillez sélectionner au moins un type d'étude.");
      return;
    }
    setSubmitted(true);
  };

  const getSelectPlaceholder = () => {
    const lang = t('nav.home'); // dummy check for current lang
    if (lang === 'Home') return 'Select one or more options...';
    if (lang === 'Inicio') return 'Seleccione una o más opciones...';
    if (lang === 'Startseite') return 'Bitte wählen Sie eine oder mehrere Optionen...';
    return 'Sélectionnez une ou plusieurs options...';
  };

  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-2">{t('contact.title')}</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl leading-relaxed font-medium">
            {t('contact.intro')}
          </p>
        </div>
      </header>

      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
          
          {/* Left Column: Institutional Info */}
          <div className="lg:col-span-5 space-y-12">
            
            <div className="space-y-10">
              <div>
                <h3 className="text-[0.7rem] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 border-b border-gray-100 pb-4">
                  {t('contact.infoTitle')}
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-irs-green-light rounded-sm flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-irs-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </div>
                    <div>
                      <p className="text-xl font-bold text-gray-900 leading-tight">irs.Quality</p>
                      <p className="text-gray-500 font-medium">{t('contact.hq')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-irs-green-light rounded-sm flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-irs-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-gray-900 leading-tight">contact@irsquality.com</p>
                      <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">{t('contact.expert')}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tenders Card - Professional & Boxed */}
              <div className="relative p-10 bg-gray-900 text-white rounded-sm overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-irs-green opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <span className="text-irs-green font-black text-[0.6rem] uppercase tracking-[0.4em] mb-4 block">
                    Institutional Support
                  </span>
                  <h4 className="text-2xl font-bold mb-4 tracking-tight">
                    {t('contact.tenderTitle')}
                  </h4>
                  <p className="text-gray-400 leading-relaxed text-[0.95rem] font-medium mb-6">
                    {t('contact.tenderText')}
                  </p>
                  <div className="flex items-center gap-3 text-irs-green font-bold text-[0.7rem] uppercase tracking-widest cursor-default">
                    <span className="w-8 h-[1px] bg-irs-green"></span>
                    E-procurement Ready
                  </div>
                </div>
              </div>
            </div>
            
            {/* Visual Balance */}
            <div className="hidden lg:block pt-10 opacity-20">
               <svg width="100%" height="80" viewBox="0 0 400 80" fill="none">
                 <path d="M0 40 Q100 0 200 40 T400 40" stroke="currentColor" strokeWidth="0.5" className="text-irs-green"/>
                 <circle cx="200" cy="40" r="3" fill="currentColor" className="text-irs-green"/>
               </svg>
            </div>
          </div>

          {/* Right Column: The Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-20 bg-[#F9FAFB] text-center border border-irs-green/10 flex flex-col items-center shadow-sm">
                <div className="w-20 h-20 bg-irs-green text-white rounded-full flex items-center justify-center mb-10 shadow-lg shadow-irs-green/20">
                   <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-3xl font-extrabold mb-6 text-gray-900 uppercase tracking-tight">{t('contact.formSuccess')}</h3>
                <p className="text-gray-600 text-lg font-medium leading-relaxed mb-12 max-w-md">{t('contact.formSuccessText')}</p>
                <Button className="px-16 py-5" onClick={() => setSubmitted(false)}>{t('contact.formCta')}</Button>
              </div>
            ) : (
              <div className="bg-white p-10 xl:p-16 border border-gray-100 shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-irs-green"></div>
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-gray-900 tracking-tight mb-2 uppercase">{t('nav.contact')}</h3>
                  <p className="text-gray-400 font-medium text-sm">{t('home.heroSubtitle')}</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-2">
                  <Input label={t('contact.formOrg')} required name="org" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Input label={t('contact.formName')} required name="name" />
                    <Input label={t('contact.formEmail')} type="email" required name="email" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Input label={t('contact.formPhone')} required name="phone" />
                    <MultiSelect 
                      label={t('contact.formSubject')} 
                      options={t('contact.subjects') as string[]} 
                      required 
                      placeholder={getSelectPlaceholder()}
                      onChange={setSelectedStudies}
                      maxSelected={4}
                    />
                  </div>
                  
                  <TextArea label={t('contact.formMsg')} required name="message" />
                  
                  <div className="flex items-start space-x-4 pt-8">
                    <input type="checkbox" required className="mt-1 h-5 w-5 text-irs-green border-gray-300 rounded focus:ring-irs-green shrink-0 cursor-pointer" />
                    <p className="text-[0.7rem] text-gray-500 leading-relaxed font-medium">
                      {t('contact.formConsent')} <Link to="/legal" className="underline text-irs-green font-bold">{t('nav.privacy')}</Link>.
                    </p>
                  </div>
                  
                  <div className="pt-10">
                    <Button type="submit" className="w-full py-6 text-base font-black tracking-[0.3em]">
                      {t('contact.btn')}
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
