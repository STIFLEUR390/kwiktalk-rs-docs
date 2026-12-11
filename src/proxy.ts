import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';
import { isAdminPath } from '@/lib/access';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth-token';
import { docsRoute } from '@/lib/shared';

const { rewrite: rewriteDocs } = rewritePath(
  `${docsRoute}{/*path}`,
  `/llms.mdx${docsRoute}{/*path}.md`,
);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // admin docs: HTML redirects to the login form, raw assets and `.md` are 404
  if (isAdminPath(pathname) && !verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value)) {
    if (/[.](md|txt|webp|json)$/.test(pathname) || pathname.startsWith('/llms.') || pathname.startsWith('/og/')) {
      return new NextResponse(null, { status: 404 });
    }

    const login = new URL('/login', request.nextUrl);
    login.searchParams.set('next', pathname);
    return NextResponse.redirect(login);
  }

  // files like `/docs/page.md` are served by the rewrites of the Next.js config
  const result =
    isMarkdownPreferred(request) && !/\.(md|txt)$/.test(pathname) && rewriteDocs(pathname);

  if (result) {
    return NextResponse.rewrite(new URL(result, request.nextUrl), {
      // this URL has two representations, selected by `Accept`
      headers: { Vary: 'Accept' },
    });
  }

  return NextResponse.next();
}
