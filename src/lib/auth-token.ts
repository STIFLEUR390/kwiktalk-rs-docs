import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'kwiktalk_admin';

const secret = () => process.env.DOCS_AUTH_SECRET ?? '';
const adminEmail = () => (process.env.DOCS_ADMIN_EMAIL ?? '').toLowerCase();

function sign(value: string) {
  return createHmac('sha256', secret()).update(value).digest('hex');
}

export function createAdminToken(email: string) {
  const normalized = email.toLowerCase();
  return `${normalized}.${sign(normalized)}`;
}

/** Stateless check: the cookie cannot be forged without DOCS_AUTH_SECRET. */
export function verifyAdminToken(token: string | undefined | null) {
  if (!token || !secret()) return false;

  const separator = token.lastIndexOf('.');
  if (separator < 0) return false;

  const email = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!email || email !== adminEmail()) return false;

  const expected = sign(email);
  return (
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  );
}
