import {
  LiaServiceError,
  askLiaWithGemini,
  type LiaHistoryEntry,
} from '../../src/server/liaPrompt.ts';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
};

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Método não permitido. Use POST.' }),
      {
        status: 405,
        headers: {
          ...JSON_HEADERS,
          Allow: 'POST',
        },
      }
    );
  }

  try {
    const rawBody = (await req.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;

    const message = typeof rawBody.message === 'string' ? rawBody.message : '';
    const history = Array.isArray(rawBody.history)
      ? (rawBody.history as LiaHistoryEntry[])
      : [];

    const result = await askLiaWithGemini(message, history);
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch (error: unknown) {
    if (error instanceof LiaServiceError) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: error.statusCode,
        headers: JSON_HEADERS,
      });
    }

    const msg =
      error instanceof Error
        ? error.message
        : 'Erro interno ao processar a solicitação da LIA.';
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}
