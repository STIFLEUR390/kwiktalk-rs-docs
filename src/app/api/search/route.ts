import { createFromSource } from 'fumadocs-core/search/server';
import { isAdminPath } from '@/lib/access';
import { isAdmin } from '@/lib/auth';
import { source } from '@/lib/source';

const search = createFromSource(source);

export async function GET(request: Request) {
  const response = await search.GET(request);
  if (await isAdmin()) return response;

  const results: { url: string }[] = await response.json();
  return Response.json(results.filter((result) => !isAdminPath(result.url)));
}
