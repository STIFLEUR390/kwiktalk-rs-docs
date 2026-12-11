import { createHash, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth-token';

export async function isAdmin() {
  const jar = await cookies();
  return verifyAdminToken(jar.get(ADMIN_COOKIE)?.value);
}

export function verifyCredentials(email: string, password: string) {
  const expectedEmail = (process.env.DOCS_ADMIN_EMAIL ?? '').toLowerCase();
  const expectedPassword = process.env.DOCS_ADMIN_PASSWORD ?? '';
  if (!expectedEmail || !expectedPassword) return false;

  const digest = (value: string) => createHash('sha256').update(value).digest();
  return (
    email.toLowerCase() === expectedEmail &&
    timingSafeEqual(digest(password), digest(expectedPassword))
  );
}
