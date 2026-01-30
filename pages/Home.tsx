import React from 'react';
import { Section, Button, Card, MeshGraphic } from '../components/UI';
import { EXPERTISES } from '../constants';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Icons = {
  Quant: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Quali: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m16-10a4 4 0 11-8 0 4 4 0 018 0zm-3-7V3m-2 1v-1m-4 0v1m-2-1v1" /></svg>,
  Recruit: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  Dialogue: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994(1.994)-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>,
};

export const Home = () => {
  const { t } = useLanguage();
  
  const getExpertiseTranslation = (id: string) => {
    switch(id) {
      case 'exp-quant': return t('expertises.quantTitle');
      case 'exp-qual': return t('expertises.qualiTitle');
      case 'exp-recruit': return t('expertises.recruitTitle');
      case 'exp-concert': return t('expertises.concertationTitle');
      default: return '';
    }
  };

  const getExpertiseDesc = (id: string) => {
    switch(id) {
      case 'exp-quant': return t('expertises.quantSubtitle');
      case 'exp-qual': return t('expertises.qualiSubtitle');
      case 'exp-recruit': return t('expertises.recruitSubtitle');
      case 'exp-concert': return t('expertises.concertationSubtitle');
      default: return '';
    }
  };

  const stats = [
    { value: '+9 800', label: t('stats.recruitment') },
    { value: '+35 000', label: t('stats.surveys') },
    { value: '920', label: t('stats.interviewers') },
    { value: 'Europe', label: t('stats.presence') },
  ];

  return (
    <>
      {/* Hero Section */}
      <header className="page-header relative overflow-hidden flex items-center bg-blueprint border-b border-gray-100 min-h-[70vh]">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12 px-6 relative z-10">
          <div className="lg:w-full w-full flex flex-col items-start text-left">
            <div className="accent-line mb-8"></div>
            <h1 className="h1-institutional mb-10">
              {(t('home.heroTitle') as string[]).map((line, idx, arr) => (
                <span 
                  key={idx} 
                  className={`block leading-[1.1] whitespace-nowrap ${idx === arr.length - 1 ? 'text-[#8cb887] font-light mt-4' : 'mb-2'}`}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-12 max-w-2xl font-medium text-left">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <Link to="/expertises" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto">{t('home.heroCta1')}</Button>
              </Link>
              <Link to="/participer" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto">{t('home.heroCta2')}</Button>
              </Link>
            </div>
          </div>
          
          <div className="hidden xl:flex justify-end items-center absolute right-0 opacity-10 pointer-events-none">
            <MeshGraphic className="scale-[1.5]" />
          </div>
        </div>
      </header>

      {/* Expertise Section */}
      <Section title={t('home.expertisesTitle')} subtitle={t('home.expertisesSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {EXPERTISES.map((exp, idx) => (
            <Card key={idx} title={getExpertiseTranslation(exp.id)} icon={
              idx === 0 ? <Icons.Quant /> : 
              idx === 1 ? <Icons.Quali /> : 
              idx === 2 ? <Icons.Recruit /> : <Icons.Dialogue />
            }>
              {getExpertiseDesc(exp.id)}
            </Card>
          ))}
        </div>
      </Section>

      {/* Why Section */}
      <Section title={t('home.whyTitle')} bg="gray" subtitle={t('home.whySubtitle')}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <ul className="space-y-8">
              {(t('home.whyItems') as any as string[]).map((item) => (
                <li key={item} className="flex items-start space-x-6 text-2xl text-gray-800 font-bold leading-tight group">
                  <div className="mt-2 w-10 h-[2px] bg-irs-green/20 group-hover:bg-irs-green transition-all duration-300 shrink-0"></div>
                  <span className="group-hover:translate-x-2 transition-transform duration-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 relative">
            <div className="absolute inset-0 bg-blueprint opacity-50 pointer-events-none"></div>
            {stats.map((stat) => (
              <div key={stat.label} className="p-8 sm:p-10 bg-white border border-gray-100 shadow-xl flex flex-col justify-center relative z-10 hover:-translate-y-2 transition-transform duration-500 min-h-[160px]">
                <div className="text-4xl sm:text-5xl font-extrabold text-irs-green mb-3 tracking-tighter font-serif whitespace-nowrap overflow-visible">
                  {stat.value}
                </div>
                <div className="text-[0.65rem] font-black text-gray-400 uppercase tracking-[0.2em] leading-relaxed">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Trust Section */}
      <Section className="text-center" bg="blueprint">
        <div className="max-w-4xl mx-auto">
          <span className="accent-line mx-auto block mb-8"></span>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8 tracking-tight uppercase leading-none">{t('home.trustTitle')}</h2>
          <p className="text-2xl text-gray-800 mb-16 font-medium leading-relaxed">
            {t('home.trustSubtitle')}
          </p>
          <Link to="/references">
            <Button variant="outline" className="px-16 py-5 text-base">{t('home.trustCta')}</Button>
          </Link>
        </div>
      </Section>

      {/* Institutional Footer CTA */}
      <section className="bg-[#1a3317] py-32 md:py-40 px-6 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight uppercase leading-tight">{t('home.ctaTitle')}</h2>
          <p className="text-2xl mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed font-medium">{t('home.ctaSubtitle')}</p>
          <Link to="/participer">
            <Button variant="secondary" className="px-16 py-6 font-black text-lg bg-white text-irs-green hover:shadow-2xl transition-all duration-500 uppercase tracking-[0.3em]">{t('home.ctaBtn')}</Button>
          </Link>
        </div>
        <MeshGraphic className="absolute -top-20 -right-20 opacity-10 scale-150 rotate-45" />
        <MeshGraphic className="absolute -bottom-20 -left-20 opacity-10 scale-150 -rotate-12" />
      </section>
    </>
  );
};