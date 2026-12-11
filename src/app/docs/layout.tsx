import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { filterAdminTree } from '@/lib/access';
import { isAdmin } from '@/lib/auth';
import { source } from '@/lib/source';
import { DocsLayout } from '@/components/ai/layout';
import { baseOptions, translations } from '@/lib/layout.shared';

export default async function Layout({ children }: LayoutProps<'/docs'>) {
  const tree = source.getPageTree('fr');

  return (
    <RootProvider i18n={i18nProvider(translations, 'fr')}>
      <DocsLayout
        tree={(await isAdmin()) ? tree : filterAdminTree(tree)}
        {...baseOptions('fr')}
      >
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
