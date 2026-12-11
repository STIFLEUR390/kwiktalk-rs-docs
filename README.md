# kwiktalk-rs-docs

This is a Next.js application generated with
[Create Fumadocs](https://github.com/fuma-nama/fumadocs).

Run development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open http://localhost:3000 with your browser to see the result.

## Explore

In the project, you can see:

- `lib/source.ts`: Code for content source adapter, [`loader()`](https://fumadocs.dev/docs/headless/source-api) provides the interface to access your content.
- `lib/layout.shared.tsx`: Shared options for layouts, optional but preferred to keep.

| Route                     | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `app/(home)`              | The route group for your landing page and other pages. |
| `app/docs`                | The documentation layout and pages.                    |
| `app/api/search/route.ts` | The Route Handler for search.                          |

### Fumadocs MDX

Collections are defined with the [Macro API](https://fumadocs.dev/docs/mdx/macro) in `lib/source.ts`.

Read the [Introduction](https://fumadocs.dev/docs/mdx) for further details.

## Admin-only docs

The `administration` and `super-admin` sections are protected by a login form at `/login`
(listed in `ADMIN_SECTIONS` in `lib/access.ts`). Everything else stays public.

The gate lives in `proxy.ts`; search, the AI chat tool, `llms.txt`, `llms-full.txt` and the
sidebar tree are filtered for anonymous visitors as well.

Credentials come from environment variables (see `.env.example`), never from client code:

```bash
DOCS_ADMIN_EMAIL=admin@kwiktalk.nl
DOCS_ADMIN_PASSWORD=change-me
DOCS_AUTH_SECRET=openssl rand -hex 32
```

The session cookie is an HMAC of the admin email (`lib/auth-token.ts`), `httpOnly`, 8 hours.

## AI chat

`/api/chat` talks to any OpenAI-compatible endpoint (OpenRouter, Ollama, freellmapi…) through
`@ai-sdk/openai-compatible`. Configure it with environment variables (see `.env.example`):

```bash
BASE_URL=http://127.0.0.1:31415/v1
API_KEY=...
MODEL=auto      # or auto:fast, or an explicit model id
```

The default base URL points at the local freellmapi instance; `MODEL=auto` picks a capable model
(`auto:fast` is quicker but tends to keep searching instead of answering).

## Learn More

To learn more about Next.js and Fumadocs, take a look at the following
resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js
  features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Fumadocs](https://fumadocs.dev) - learn about Fumadocs
