
import React from 'react';
import { Section } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

export const Legal = () => {
  const { t } = useLanguage();
  return (
    <>
      <header className="page-header relative overflow-hidden bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="accent-line mb-6"></div>
          <h1 className="h1-institutional mb-4">{t('nav.legal')}</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-4xl leading-relaxed font-medium">
            {t('nav.privacy')}
          </p>
        </div>
      </header>

      <Section>
        <div className="prose prose-slate max-w-4xl space-y-12 text-gray-700">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Mentions Légales</h3>
            <p>
              Le site est édité par irs.Quality, société spécialisée dans les études et sondages depuis 1988, dont le siège social est situé à Rennes. 
              Pour toute question relative au site, vous pouvez nous contacter via le formulaire de contact.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Politique de Confidentialité / RGPD</h3>
            <p className="mb-4">
              Chez irs.Quality, la protection de vos données personnelles est une priorité absolue. Nous respectons le Règlement Général sur la Protection des Données (RGPD).
            </p>
            <h4 className="font-bold mb-2">Utilisation des données</h4>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Recrutement citoyen :</strong> Les données collectées via le formulaire de participation servent exclusivement à la constitution de panels pour des études spécifiques. Elles ne sont jamais vendues ni utilisées à des fins commerciales.</li>
              <li><strong>Formulaire contact :</strong> Les données servent uniquement à répondre à vos demandes institutionnelles ou commerciales.</li>
            </ul>
            <h4 className="font-bold mb-2">Vos droits</h4>
            <p>
              Conformément à la réglementation, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Vous pouvez exercer ce droit à tout moment en nous contactant.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Gestion des Cookies</h3>
            <p>
              Nous utilisons des cookies techniques nécessaires au fonctionnement du site et des outils de mesure d'audience anonymes. Vous pouvez modifier vos préférences via la bannière de gestion des cookies présente sur le site.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">4. Stockage Sécurisé</h3>
            <p>
              Toute les données recueillies sont stockées sur des serveurs sécurisés en Europe. Nous appliquons des protocoles de sécurité stricts pour prévenir toute perte ou accès non autorisé.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};
