'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, createAdminToken } from '@/lib/auth-token';
import { verifyCredentials } from '@/lib/auth';

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const scope = String(formData.get('next') ?? '');

  if (!verifyCredentials(email, password)) {
    return { error: 'Identifiants invalides.' };
  }

  (await cookies()).set(ADMIN_COOKIE, createAdminToken(email), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 8,
  });

  redirect(scope.startsWith('/') && !scope.startsWith('//') ? scope : '/docs');
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect('/docs');
}
