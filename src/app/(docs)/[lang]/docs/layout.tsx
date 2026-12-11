import { filterAdminTree } from '@/lib/access';
import { isAdmin } from '@/lib/auth';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default async function Layout({ params, children }: LayoutProps<'/[lang]/docs'>) {
  const { lang } = await params;

  const tree = source.getPageTree(lang);

  return (
    <DocsLayout
      tree={(await isAdmin()) ? tree : filterAdminTree(tree)}
      {...baseOptions(lang)}
    >
      {children}
    </DocsLayout>
  );
}
