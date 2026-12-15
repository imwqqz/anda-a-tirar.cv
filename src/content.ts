import enUS from './lang/en_US.json';
import esAR from './lang/es_AR.json';

export type Locale = 'es' | 'en';

export interface ChatMessage {
  name: string;
  time: string;
  initials: string;
  message: string;
}

export interface ComparisonSection {
  title: string;
  tagline: string;
  chat: ChatMessage[];
  lead?: string;
  quote?: string;
  paragraphs: string[];
  aside?: string;
  listLead: string;
  list: string[];
  closing: string;
}

export interface Copy {
  title: string;
  description: string;
  hero: {
    negation: string;
    punch: string;
    typewriter: string[];
    subtitle: string;
    leadBefore: string;
    leadQuote: string;
    leadAfter: string;
    leadEmoji: string;
  };
  sections: {
    doomscroll: ComparisonSection;
    memes: ComparisonSection;
    apply: ComparisonSection;
  };
  languageLabel: string;
  footer: {
    disclaimer: string;
    statusLine: string;
    creditBefore: string;
    creditAfter: string;
    languagesLead: string;
  };
}

export const content = {
  es: esAR,
  en: enUS,
} satisfies Record<Locale, Copy>;
