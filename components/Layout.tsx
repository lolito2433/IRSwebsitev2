
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { Language } from '../types';
import { Button } from './UI';
import { useLanguage } from '../context/LanguageContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCookies, setShowCookies] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setShowCookies(true);
    window.scrollTo(0, 0);
  }, [location]);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowCookies(false);
  };

  // Maps path to translation key
  const getNavKey = (path: string) => {
    if (path === '/a-propos') return 'apropos';
    return path.replace('/', '');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-gray-100">
        <div className="max-w-[95rem] mx-auto px-6 h-24 flex items-center justify-between">
          <Link to="/" className="text-4xl font-extrabold tracking-tighter text-gray-900 group shrink-0 mr-12 transition-transform duration-300 hover:scale-105">
            <span className="text-irs-green">irs.</span>Quality
          </Link>

          {/* Desktop Menu - Optimized for single line */}
          <div className="hidden lg:flex items-center flex-nowrap space-x-4 xl:space-x-6">
            {NAV_ITEMS.map((item) => {
              const isParticipate = item.path === '/participer';
              const isActive = location.pathname === item.path;
              const key = getNavKey(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-[0.9rem] xl:text-[0.95rem] font-medium transition-all duration-200 whitespace-nowrap ${
                    isParticipate 
                      ? 'text-irs-green hover:text-irs-green/80' 
                      : isActive 
                        ? 'text-irs-green font-bold' 
                        : 'text-gray-500 hover:text-irs-green'
                  }`}
                >
                  {t(`nav.${key}`)}
                </Link>
              );
            })}

            {/* Language Switcher - Dropdown on Hover */}
            <div className="relative group border-l pl-4 xl:pl-6 border-gray-200 ml-2 h-24 flex items-center">
              <button className="flex items-center space-x-2 text-[0.7rem] font-bold text-irs-green border-2 border-gray-900 rounded-md px-3 py-1.5 bg-white transition-colors hover:bg-gray-50">
                <span>{language}</span>
                <svg className="w-2.5 h-2.5 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown content */}
              <div className="absolute top-[100%] right-0 pt-0 hidden group-hover:block min-w-[80px] z-[60]">
                <div className="bg-white border border-gray-100 shadow-xl rounded-b-md py-1 overflow-hidden transform origin-top animate-in fade-in slide-in-from-top-1 duration-200">
                  {(['FR', 'EN', 'DE', 'ES'] as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLanguage(l)}
                      className={`w-full text-left px-4 py-2.5 text-[0.7rem] font-bold transition-colors flex items-center justify-between ${
                        language === l 
                          ? 'text-irs-green bg-gray-50' 
                          : 'text-gray-400 hover:text-irs-green hover:bg-gray-50'
                      }`}
                    >
                      {l}
                      {language === l && <div className="w-1 h-1 bg-irs-green rounded-full"></div>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Content */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-100 py-6 px-6 space-y-5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-lg font-medium ${
                  location.pathname === item.path ? 'text-irs-green' : 'text-gray-700'
                }`}
              >
                {t(`nav.${getNavKey(item.path)}`)}
              </Link>
            ))}
            <div className="flex gap-4 pt-4 border-t border-gray-100">
               {(['FR', 'EN', 'DE', 'ES'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => { setLanguage(l); setIsMenuOpen(false); }}
                  className={`text-sm font-bold px-3 py-2 rounded ${
                    language === l ? 'bg-gray-100 text-irs-green border border-gray-900' : 'text-gray-400'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-3xl font-bold mb-6 tracking-tight"><span className="text-irs-green">irs.</span>Quality</h3>
            <p className="max-w-md mb-6 leading-relaxed text-gray-300">
              {t('footer.desc')}
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">{t('footer.navTitle')}</h4>
            <ul className="space-y-3">
              <li><Link to="/expertises" className="hover:text-white transition-colors">{t('nav.expertises')}</Link></li>
              <li><Link to="/references" className="hover:text-white transition-colors">{t('nav.references')}</Link></li>
              <li><Link to="/participer" className="hover:text-white transition-colors">{t('nav.participer')}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">{t('footer.infoTitle')}</h4>
            <ul className="space-y-3">
              <li><Link to="/legal" className="hover:text-white transition-colors">{t('nav.legal')}</Link></li>
              <li><Link to="/legal" className="hover:text-white transition-colors">{t('nav.privacy')}</Link></li>
              <li><button onClick={() => setShowCookies(true)} className="hover:text-white transition-colors text-left">{t('nav.cookies')}</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} irs.Quality. {t('footer.rights')}</p>
          <p className="mt-4 md:mt-0 italic font-medium text-gray-300">{t('footer.slogan')}</p>
        </div>
      </footer>

      {/* Cookie Banner */}
      {showCookies && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-[60] p-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 mb-1">{t('cookies.title')}</h4>
              <p className="text-sm text-gray-600">
                {t('cookies.desc')}
              </p>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={acceptCookies} className="text-sm px-4 py-2">{t('cookies.customize')}</Button>
              <Button variant="secondary" onClick={acceptCookies} className="text-sm px-4 py-2">{t('cookies.refuse')}</Button>
              <Button onClick={acceptCookies} className="text-sm px-4 py-2">{t('cookies.accept')}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
