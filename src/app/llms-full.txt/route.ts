import { filterLlmsText } from '@/lib/access';
import { isAdmin } from '@/lib/auth';
import { docsLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const response = (await docsLlms.serve('/llms-full.txt'))!;
  if (await isAdmin()) return response;

  return new Response(filterLlmsText(await response.text()), { headers: response.headers });
}
