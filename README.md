# kwiktalk-rs-docs

Documentation utilisateur de **KwikTalk** (WhatsApp pour équipes), en français et en anglais.
Site statique généré avec Next.js et [Fumadocs](https://fumadocs.dev), organisé par rôle
utilisateur : agent, owner/admin de workspace, viewer, super-admin.

## Contenu

| Section (`content/docs`) | Public                                                    |
| ------------------------ | --------------------------------------------------------- |
| `demarrage`              | Tous les rôles : compte, 2FA, tableau de bord             |
| `agent`                  | Agents : conversations, contacts, campagnes, chatbot, IA  |
| `administration`         | Owners et admins de workspace — **accès protégé**         |
| `facturation`            | Facturation et crédits                                    |
| `viewer`                 | Rôles en lecture seule                                    |
| `super-admin`            | Console plateforme — **accès protégé**                    |
| `reference`              | Référence : rôles, limites, API, glossaire                |

Chaque page existe en `*.mdx` (français) et `*.en.mdx` (anglais) ; la navigation est décrite
dans les fichiers `meta.json` / `meta.en.json`.

## Stack

Next.js 16 (App Router) · React 19 · Fumadocs 16 (MDX, UI, recherche) · TypeScript · Tailwind CSS v4 ·
Biome · AI SDK (`@ai-sdk/openai-compatible`) pour le chat.

## Démarrage

```bash
bun install
bun dev          # http://localhost:3000
```

Variables d'environnement : copier `.env.example` en `.env.local` (voir plus bas). Sans elles, le
site fonctionne, mais l'accès admin refuse toute connexion et le chat IA renvoie une erreur.

## Structure

```
content/docs/          pages MDX FR + EN, meta.json par dossier
src/app/(home)/        page d'accueil (cartes par rôle)
src/app/docs/          docs FR (/docs)
src/app/(docs)/[lang]/ docs EN (/en/docs)
src/app/login/         formulaire d'accès admin
src/app/api/search/    recherche (FlexSearch)
src/app/api/chat/      chat IA + outil de recherche
src/app/llms*.txt|mdx  exports texte pour LLM
src/app/og/docs/       images Open Graph (Takumi)
src/lib/source.ts      collections Fumadocs + i18n
src/lib/access.ts      sections protégées, filtrage arbre/recherche/llms
src/lib/auth*.ts       session admin (HMAC) et vérification des identifiants
src/proxy.ts           garde d'accès + négociation Markdown
```

## URL

- `/docs/<section>` en français, `/en/docs/<section>` en anglais
- `/docs/<page>.md` et `/llms.mdx/...` : version Markdown brute
- `/llms.txt`, `/llms-full.txt` : index texte pour les agents
- `/api/search`, `/api/chat` : recherche et assistant

## Accès admin

Les sections listées dans `ADMIN_SECTIONS` (`src/lib/access.ts`) sont réservées : `administration`
et `super-admin`. `src/proxy.ts` redirige le HTML vers `/login` et renvoie 404 pour les assets
(`.md`, `.webp`, `/og/...`). La recherche, l'outil du chat IA, `llms.txt`, `llms-full.txt` et
l'arbre du sidebar sont filtrés pour les visiteurs anonymes.

Identifiants et secret viennent de l'environnement, jamais du code client :

```bash
DOCS_ADMIN_EMAIL=admin@kwiktalk.nl
DOCS_ADMIN_PASSWORD=change-me
DOCS_AUTH_SECRET=$(openssl rand -hex 32)
```

Le cookie de session est un HMAC-SHA256 de l'email (`src/lib/auth-token.ts`), `httpOnly`, 8 heures.
Sans `DOCS_AUTH_SECRET`, aucune session n'est valide (fail-closed).

## Chat IA

`/api/chat` parle à n'importe quelle API compatible OpenAI via `@ai-sdk/openai-compatible` :

```bash
BASE_URL=http://127.0.0.1:31415/v1
API_KEY=...
MODEL=auto      # ou auto:fast, ou un identifiant de modèle explicite
```

L'assistant utilise un outil `search` sur l'index FlexSearch des docs ; l'index servi aux
visiteurs anonymes exclut les pages admin.

## Scripts

```bash
bun dev            # serveur de développement
bun run build      # build de production
bun run start      # serveur de production
bun run types:check # next typegen + tsc --noEmit
bun run lint       # Biome
bun run format     # Biome, écriture
```

## Déploiement

Toutes les variables ci-dessus doivent être définies dans l'environnement d'hébergement. Les pages
docs sont rendues dynamiquement (la navigation dépend de la session) ; l'accueil et les assets OG
restent statiques.

## Ressources

- [Next.js](https://nextjs.org/docs)
- [Fumadocs](https://fumadocs.dev)
- [AI SDK](https://ai-sdk.dev)
