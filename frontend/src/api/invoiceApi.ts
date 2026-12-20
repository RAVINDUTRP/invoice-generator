import type {
  BusinessConfig,
  IssueNumberResponse,
  NextNumberResponse,
} from '../types/invoice';

export async function fetchBusinessConfig(): Promise<BusinessConfig> {
  const res = await fetch('/api/config');
  if (!res.ok) {
    throw new Error('Failed to load business configuration.');
  }
  return res.json() as Promise<BusinessConfig>;
}

export async function fetchNextNumber(): Promise<string> {
  const res = await fetch('/api/next-number');
  if (!res.ok) {
    throw new Error('Failed to load next invoice number.');
  }
  const data = (await res.json()) as NextNumberResponse;
  return data.number;
}

export async function issueInvoiceNumber(): Promise<IssueNumberResponse> {
  const res = await fetch('/api/issue-number', { method: 'POST' });
  if (!res.ok) {
    throw new Error('Could not get an invoice number from the server.');
  }
  return res.json() as Promise<IssueNumberResponse>;
}

export async function revertInvoiceNumber(number: string): Promise<void> {
  await fetch('/api/revert-number', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ number }),
  });
}
