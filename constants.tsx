
import React from 'react';
import { NavItem, StatItem, ExpertiseCard, ReferenceItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Nos expertises', path: '/expertises' },
  { label: 'Recrutement citoyen', path: '/recrutement' },
  { label: 'Études & méthodologies', path: '/methodologies' },
  { label: 'Références', path: '/references' },
  { label: 'Participer à une étude', path: '/participer' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Contact', path: '/contact' },
];

export const STATS: StatItem[] = [
  { value: '+9 800', label: 'recrutements citoyens depuis 2022' },
  { value: '+35 000', label: 'enquêtes réalisées' },
  { value: '920', label: 'enquêteurs mobilisables' },
  { value: 'Europe', label: 'Présence nationale et européenne' },
];

export const EXPERTISES: ExpertiseCard[] = [
  {
    id: 'exp-quant',
    title: 'Études quantitatives',
    description: 'Enquêtes téléphoniques, face-à-face, online, appels mystère.',
    icon: 'bar-chart'
  },
  {
    id: 'exp-qual',
    title: 'Études qualitatives',
    description: 'Focus groups, hall tests, réunions de consommateurs, car clinics.',
    icon: 'users'
  },
  {
    id: 'exp-recruit',
    title: 'Recrutement citoyen',
    description: 'Tirage au sort, méthodes hybrides, diversité et représentativité des panels.',
    icon: 'search'
  },
  {
    id: 'exp-concert',
    title: 'Concertations',
    description: 'Assemblées citoyennes, panels participatifs, co-construction.',
    icon: 'message-square'
  }
];

export const REFERENCES: ReferenceItem[] = [
  { title: 'Panel Citoyen', institution: 'Commission Européenne', year: '2023', type: 'Recrutement Citoyen' },
  { title: 'Assemblée Citoyenne du Futur', institution: 'Ville de Marseille', year: '2022', type: 'Concertation' },
  { title: 'Étude Mobilité Durable', institution: 'Région Bretagne', year: '2023', type: 'Étude Quantitative' },
  { title: 'Concertation Énergie', institution: 'Ministère de la Transition Écologique', year: '2024', type: 'Dialogue Citoyen' },
  { title: 'Baromètre Santé', institution: 'Organisme Public National', year: '2022', type: 'Étude Mixte' },
  { title: 'Test Consommateurs', institution: 'Groupe Agroalimentaire', year: '2023', type: 'Étude Qualitative' },
];
