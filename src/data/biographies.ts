import { BiographyPerson } from '../types';
import { BIOGRAPHIES_PART_1 } from './biographiesPart1';
import { BIOGRAPHIES_PART_2 } from './biographiesPart2';
import { BIOGRAPHIES_BUSINESS } from './biographiesBusiness';

export const BIOGRAPHIES: BiographyPerson[] = [
  ...BIOGRAPHIES_PART_1,
  ...BIOGRAPHIES_BUSINESS,
  ...BIOGRAPHIES_PART_2,
];

export const BIOGRAPHY_CATEGORIES = [
  { en: 'All', uz: 'Barchasi' },
  { en: 'Entrepreneurs & Billionaires', uz: 'Tadbirkorlar va milliarderlar' },
  { en: 'Technology Pioneers', uz: 'Texnologiya kashshoflari' },
  { en: 'Investors', uz: 'Investorlar' },
  { en: 'Scientists & Inventors', uz: 'Olimlar va ixtirochilar' },
  { en: 'Philosophers & Thinkers', uz: 'Faylasuflar va mutafakkirlar' },
  { en: 'Leaders & Historical Figures', uz: 'Liderlar va tarixiy shaxslar' },
  { en: 'Athletes', uz: 'Sportchilar' },
  { en: 'Artists & Creators', uz: 'San’atkorlar va ijodkorlar' },
  { en: 'Modern Innovators', uz: 'Zamonaviy innovatorlar' },
];
