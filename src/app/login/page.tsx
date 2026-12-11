import Link from 'next/link';
import { isAdmin } from '@/lib/auth';
import { logout } from './actions';
import { LoginForm } from './login-form';

export const metadata = {
  title: 'Accès administrateur',
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const admin = await isAdmin();
  const { next } = await searchParams;
  const scope = typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : '/docs';

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-sm flex-col justify-center gap-6 px-6">
      <div className="flex flex-col gap-1">
        <Link href="/docs" className="text-xs text-fd-muted-foreground hover:text-fd-foreground">
          ← Documentation
        </Link>
        <h1 className="text-xl font-semibold">Documentation administrateur</h1>
        <p className="text-sm text-fd-muted-foreground">
          Cette section est réservée aux comptes administrateur.
        </p>
      </div>

      {admin ? (
        <form action={logout} className="flex flex-col gap-3">
          <p className="text-sm">Vous êtes connecté.</p>
          <button
            type="submit"
            className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-fd-accent"
          >
            Se déconnecter
          </button>
        </form>
      ) : (
        <LoginForm next={scope} />
      )}
    </main>
  );
}
