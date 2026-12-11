import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { fr } from '@fumadocs/language/fr';
import { i18n } from '@/lib/i18n';

export const translations = i18n.translations().extend(uiTranslations()).preset('fr', fr());

export function baseOptions(locale: string = i18n.defaultLanguage): BaseLayoutProps {
  return {
    nav: {
      title: 'KwikTalk',
      url: locale === i18n.defaultLanguage ? '/' : `/${locale}`,
    },
    links: [{ text: 'Admin', url: '/login' }],
  };
}
