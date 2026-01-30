
import React from 'react';
import { Section, Card, Button } from '../components/UI';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Icons = {
  Quant: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 36H36" />
      <path d="M4 36V4" strokeOpacity="0.2" />
      <path d="M8 30L16 22L24 28L34 14" strokeWidth="2" />
      <circle cx="8" cy="30" r="2" fill="currentColor" />
      <circle cx="16" cy="22" r="2" fill="currentColor" />
      <circle cx="24" cy="28" r="2" fill="currentColor" />
      <circle cx="34" cy="14" r="2" fill="currentColor" />
    </svg>
  ),
  Quali: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="20" cy="18" r="12" strokeDasharray="3 3" />
      <path d="M12 18H28M20 10V26" strokeOpacity="0.3" />
      <circle cx="20" cy="18" r="4" fill="currentColor" />
    </svg>
  ),
  Recruit: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="20" cy="20" r="16" />
      <circle cx="20" cy="20" r="6" strokeWidth="2" />
      <path d="M20 4V36M4 20H36" strokeOpacity="0.1" />
    </svg>
  ),
  Dialogue: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="14" cy="20" r="10" />
      <circle cx="26" cy="20" r="10" strokeOpacity="0.5" />
      <path d="M14 20L26 20" strokeOpacity="0.3" strokeDasharray="2 2" />
    </svg>
  ),
  Focus: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="20" cy="20" r="14" strokeDasharray="2 2" />
      <circle cx="20" cy="14" r="3" />
      <circle cx="14" cy="24" r="3" />
      <circle cx="26" cy="24" r="3" />
    </svg>
  ),
  Meetings: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 14h12M10 20h8" strokeOpacity="0.3" />
      <path d="M6 30V10a2 2 0 012-2h24a2 2 0 012 2v20a2 2 0 01-2 2H8a2 2 0 01-2-2z" />
      <path d="M22 26l4 4 8-8" strokeWidth="2" />
    </svg>
  ),
  HallTest: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 6h12v4H14z" />
      <path d="M10 10h20v24H10z" />
      <path d="M16 18h8M16 24h6M16 30h4" strokeOpacity="0.4" />
    </svg>
  ),
  CarClinic: () => (
    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 24h24v6H8z" />
      <path d="M10 24l4-8h12l4 8" />
      <circle cx="13" cy="30" r="3" fill="currentColor" />
      <circle cx="27" cy="30" r="3" fill="currentColor" />
    </svg>
  ),
};

export const Expertises = () => {
  const { t } = useLanguage();

  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-6">{t('expertises.title')}</h1>
          <p className="text-lg md:text-xl text-gray-800 max-w-4xl leading-relaxed font-medium">
            {t('expertises.intro')}
          </p>
        </div>
      </header>

      <Section title={t('expertises.globalTitle')} subtitle={t('expertises.globalSubtitle')}>
        <div className="max-w-4xl space-y-6 text-lg text-gray-800 font-medium leading-relaxed">
          <p>
            {t('expertises.globalText1')}
          </p>
          <p className="text-gray-900 font-bold border-l-4 border-irs-green pl-10 py-1">
            {t('expertises.globalText2')}
          </p>
        </div>
      </Section>

      <Section title={t('expertises.quantTitle')} bg="gray" subtitle={t('expertises.quantSubtitle')}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <p className="text-xl text-gray-800 leading-relaxed font-medium">
              {t('expertises.quantText')}
            </p>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 uppercase tracking-widest text-sm border-b border-gray-100 pb-2">{t('expertises.quantModesTitle')}</h4>
              <div className="grid grid-cols-2 gap-6">
                {(t('expertises.quantModes') as string[]).map(item => (
                  <div key={item} className="flex items-center space-x-3 text-gray-800 font-bold">
                    <div className="w-1.5 h-1.5 bg-irs-green rounded-full"></div>
                    <span className="text-[0.95rem]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Card 
            title={t('expertises.quantTitle')} 
            icon={<Icons.Quant />} 
            className="bg-white"
          >
            {t('expertises.quantCard')}
          </Card>
        </div>
      </Section>

      <Section title={t('expertises.qualiTitle')} subtitle={t('expertises.qualiSubtitle')}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card title="Focus groups" icon={<Icons.Focus />}>{t('expertises.qualiCard1')}</Card>
          <Card title="Réunions" icon={<Icons.Meetings />}>{t('expertises.qualiCard2')}</Card>
          <Card title="Hall tests" icon={<Icons.HallTest />}>{t('expertises.qualiCard3')}</Card>
          <Card title="Car clinics" icon={<Icons.CarClinic />}>{t('expertises.qualiCard4')}</Card>
        </div>
      </Section>

      <Section title={t('expertises.recruitTitle')} bg="gray">
        <div className="max-w-7xl flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 space-y-10">
            <p className="text-2xl font-bold text-irs-green leading-tight border-l-8 border-irs-green pl-10 py-3 bg-white shadow-sm">
              {t('expertises.recruitSubtitle')}
            </p>
            <div className="space-y-6 text-lg text-gray-800 leading-relaxed font-medium">
              <p>
                {t('expertises.recruitText')}
              </p>
            </div>
            <div className="pt-6">
              <Link to="/recrutement">
                <Button variant="outline" className="px-10 py-4 shadow-lg shadow-irs-green/5">{t('expertises.recruitBtn')}</Button>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
             <Card title={t('expertises.recruitTitle')} icon={<Icons.Recruit />}>
                {t('expertises.recruitCard')}
             </Card>
          </div>
        </div>
      </Section>

      <Section title={t('expertises.concertationTitle')} subtitle={t('expertises.concertationSubtitle')}>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex justify-center mb-6">
            <Icons.Dialogue />
          </div>
          <p className="text-3xl text-gray-900 font-extrabold leading-tight tracking-tight">
            {t('expertises.concertationText')}
          </p>
          <div className="flex justify-center pt-4">
            <Card title={t('expertises.concertationTitle')} className="max-w-xl">
               {t('expertises.concertationCard')}
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
};
