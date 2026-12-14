import fr from '@/messages/fr.json';
import en from '@/messages/en.json';
import ar from '@/messages/ar.json';
import type { Locale } from './config';

export type Messages = typeof fr;

const MESSAGE_MAP: Record<Locale, Messages> = {
  fr,
  en,
  ar,
};

export function getMessages(locale: Locale): Messages {
  return MESSAGE_MAP[locale] ?? fr;
}
