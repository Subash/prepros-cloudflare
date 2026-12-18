interface Env {
  ASSETS: Fetcher;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== '/api/message') {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'POST') {
      return Response.json(
        { error: 'Method not allowed.' },
        { status: 405, headers: { Allow: 'POST' } },
      );
    }

    const form = await request.formData().catch(() => null);
    return messageResponse(form?.get('message'));
  },
};

function messageResponse(value: unknown): Response {
  const message = typeof value === 'string' ? value.trim() : '';

  if (!message) {
    return Response.json({ error: 'Enter a message.' }, { status: 400 });
  }

  return Response.json({ message: `“${message}” from worker` });
}
