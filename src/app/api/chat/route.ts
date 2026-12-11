import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  stepCountIs,
  streamText,
  tool,
  toUIMessageStream,
  type InferToolOutput,
} from 'ai';
import { z } from 'zod';
import { isAdminPath } from '@/lib/access';
import { isAdmin } from '@/lib/auth';
import { source } from '@/lib/source';
import { Document, type DocumentData } from 'flexsearch';
import type { ChatUIMessage, SearchTool } from '../../../components/ai/search';

interface CustomDocument extends DocumentData {
  url: string;
  title: string;
  description: string;
  content: string;
}
const searchServers = new Map<boolean, Promise<Document<CustomDocument>>>();

/** Anonymous visitors get an index without the admin pages. */
function getSearchServer(includeAdmin: boolean) {
  let server = searchServers.get(includeAdmin);
  if (!server) {
    server = createSearchServer(includeAdmin);
    searchServers.set(includeAdmin, server);
  }
  return server;
}

async function createSearchServer(includeAdmin: boolean) {
  const search = new Document<CustomDocument>({
    document: {
      id: 'url',
      index: ['title', 'description', 'content'],
      store: true,
    },
  });

  const docs = await chunkedAll(
    source.getPages()
      .filter((page) => includeAdmin || !isAdminPath(page.url))
      .map(async (page) => {
      if (!('getText' in page.data)) return null;

      return {
        title: page.data.title,
        description: page.data.description,
        url: page.url,
        content: await page.data.getText('processed'),
      } as CustomDocument;
    }),
  );

  for (const doc of docs) {
    if (doc) search.add(doc);
  }

  return search;
}

async function chunkedAll<O>(promises: Promise<O>[]): Promise<O[]> {
  const SIZE = 50;
  const out: O[] = [];
  for (let i = 0; i < promises.length; i += SIZE) {
    out.push(...(await Promise.all(promises.slice(i, i + SIZE))));
  }
  return out;
}

const provider = createOpenAICompatible({
  name: 'kwiktalk',
  baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:31415/v1',
  apiKey: process.env.API_KEY,
});

/** System prompt, you can update it to provide more specific information */
const systemPrompt = [
  'You are an AI assistant for a documentation site.',
  'Use the `search` tool to retrieve relevant docs context before answering when needed.',
  'Search at most twice, then answer with what you have. Never call the tool after that.',
  'A user message may begin with [Client Context], the page they are reading. For questions about "this page", search its title.',
  'The `search` tool returns raw JSON results from documentation. Use those results to ground your answer and cite sources as markdown links using the document `url` field when available.',
  'If you cannot find the answer in search results, say you do not know and suggest a better search query.',
].join('\n');

export async function POST(req: Request, ctx: RouteContext<"/api/chat">) {
  const reqJson = await req.json();

  const result = streamText({
    model: provider.chatModel(process.env.MODEL ?? 'auto:fast'),
    stopWhen: stepCountIs(5),
    // force an answer instead of endless searching
    prepareStep: ({ stepNumber }) => (stepNumber >= 2 ? { activeTools: [] } : {}),
    tools: {
      search: createSearchTool(await isAdmin()),
    },
    instructions: systemPrompt,
    messages: await convertToModelMessages<ChatUIMessage>(reqJson.messages ?? [], {
      convertDataPart(part) {
        if (part.type === 'data-client')
          return {
            type: 'text',
            text: `[Client Context: ${JSON.stringify(part.data)}]`,
          };
      },
    }),
    toolChoice: 'auto',
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}

function createSearchTool(includeAdmin: boolean) {
  return tool({
    description: 'Search the docs content and return raw JSON results.',
    inputSchema: z.object({
      query: z.string(),
      limit: z.number().int().min(1).max(100).default(10),
    }),
    async execute({ query, limit }): Promise<InferToolOutput<SearchTool>> {
      return await (await getSearchServer(includeAdmin)).searchAsync(query, {
        limit,
        merge: true,
        enrich: true,
      });
    },
  }) satisfies SearchTool;
}