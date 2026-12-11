import type { Node, Root } from 'fumadocs-core/page-tree';

/** Sections of the docs reserved for admin accounts. */
export const ADMIN_SECTIONS = ['administration', 'super-admin'];

// Matches `/docs/<section>`, `/en/docs/<section>`, `/llms.mdx/...`, `/og/docs/<section>`.
const DOCS_PATH = /(?:^|\/)(?:llms\.mdx\/|og\/)?(?:(?:fr|en)\/)?docs\/([^/?#.]+)/;

export function isAdminPath(pathname: string): boolean {
  const section = DOCS_PATH.exec(pathname)?.[1];
  return !!section && ADMIN_SECTIONS.includes(section);
}

function filterNode(node: Node): Node | null {
  if (node.type === 'page') return isAdminPath(node.url) ? null : node;

  if (node.type === 'folder') {
    if (node.index && isAdminPath(node.index.url)) return null;

    const children = node.children
      .map(filterNode)
      .filter((child): child is Node => child !== null);

    return children.length === 0 ? null : { ...node, children };
  }

  return node;
}

/** Copy of the page tree without the admin sections. */
export function filterAdminTree(tree: Root): Root {
  return {
    ...tree,
    children: tree.children
      .map(filterNode)
      .filter((child): child is Node => child !== null),
  };
}

/** Removes admin pages from llms.txt / llms-full.txt output. */
export function filterLlmsText(text: string): string {
  return text
    .split(/\n(?=# )/)
    .filter((block) => {
      if (!block.startsWith('# ')) return true;
      const url = /^# .*?\((\/[^)\s]+)\)/.exec(block.split('\n')[0])?.[1];
      return !url || !isAdminPath(url);
    })
    .join('\n')
    .split('\n')
    .filter((line) => {
      const url = /\]\((\/[^)\s]+)\)/.exec(line)?.[1];
      return !url || !isAdminPath(url);
    })
    .join('\n');
}
