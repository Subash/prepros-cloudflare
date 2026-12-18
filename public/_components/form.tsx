import { useState, type FormEvent } from 'react';

export default function MessageForm({ endpoint }: { endpoint: string }) {
  const [result, setResult] = useState<string | null>('');
  const pending = result === null;

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setResult(await requestMessage(event.currentTarget));
  }

  return (
    <form action={endpoint} method="post" onSubmit={submitMessage}>
      <MessageFields pending={pending} />
      <p role="status">{pending ? 'Sending…' : result}</p>
    </form>
  );
}

function MessageFields({ pending }: { pending: boolean }) {
  return (
    <>
      <label htmlFor="message">Message</label>
      <div className="form-row">
        <input id="message" name="message" type="text" required />
        <button type="submit" disabled={pending}>Send</button>
      </div>
    </>
  );
}

async function requestMessage(form: HTMLFormElement) {
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
    const data: { message?: string; error?: string } = await response.json();
    return response.ok ? (data.message ?? '') : (data.error ?? 'The request failed.');
  } catch {
    return 'Could not reach the API. Try again.';
  }
}
