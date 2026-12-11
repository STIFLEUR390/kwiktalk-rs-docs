'use client';

import { useActionState } from 'react';
import { login, type LoginState } from './actions';

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="rounded-lg border bg-fd-background px-3 py-2 text-sm font-normal outline-none focus:ring-2 focus:ring-fd-primary/40"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Mot de passe
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="rounded-lg border bg-fd-background px-3 py-2 text-sm font-normal outline-none focus:ring-2 focus:ring-fd-primary/40"
        />
      </label>
      {state.error && <p className="text-sm text-fd-error">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-fd-primary px-3 py-2 text-sm font-medium text-fd-primary-foreground disabled:opacity-60"
      >
        {pending ? 'Connexion…' : 'Se connecter'}
      </button>
    </form>
  );
}
