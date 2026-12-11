import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { source } from '@/lib/source';
import { DocsLayout } from '@/components/ai/layout';
import { baseOptions, translations } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <RootProvider i18n={i18nProvider(translations, 'fr')}>
      <DocsLayout tree={source.getPageTree('fr')} {...baseOptions('fr')}>
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
