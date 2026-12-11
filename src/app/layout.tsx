import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import './global.css';
import { Inter } from 'next/font/google';
import { translations } from '@/lib/layout.shared';
import { i18n } from '@/lib/i18n';

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider i18n={i18nProvider(translations, i18n.defaultLanguage)}>{children}</RootProvider>
      </body>
    </html>
  );
}
