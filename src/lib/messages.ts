export interface ContactMessage {
  name: string;
  email: string;
  company: string;
  message: string;
  /** Hidden field: people never see it, bots fill it in. */
  _honey: string;
}

export async function sendMessage(message: ContactMessage): Promise<void> {
  const response = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
  if (!response.ok) throw new Error(`Message was not accepted (${response.status})`);
}
