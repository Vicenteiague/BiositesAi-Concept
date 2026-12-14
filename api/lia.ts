import {
  LiaServiceError,
  askLiaWithGemini,
  type LiaHistoryEntry,
} from '../src/server/liaPrompt.ts';

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
}

interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Método não permitido. Use POST.' });
    return;
  }

  try {
    const rawBody =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as Record<string, unknown>)
        : ((req.body ?? {}) as Record<string, unknown>);

    const message = typeof rawBody.message === 'string' ? rawBody.message : '';
    const history = Array.isArray(rawBody.history)
      ? (rawBody.history as LiaHistoryEntry[])
      : [];

    const result = await askLiaWithGemini(message, history);
    res.status(200).json(result);
  } catch (error: unknown) {
    if (error instanceof LiaServiceError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    const msg =
      error instanceof Error
        ? error.message
        : 'Erro interno ao processar a solicitação da LIA.';
    res.status(500).json({ error: msg });
  }
}
