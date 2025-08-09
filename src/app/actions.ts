'use server';

import {
  curateMotivationalQuote,
  type CurateMotivationalQuoteOutput,
} from '@/ai/flows/curate-motivational-quote';

export async function getQuote(): Promise<CurateMotivationalQuoteOutput> {
  try {
    const result = await curateMotivationalQuote({ includeAuthor: true });
    return result;
  } catch (e) {
    console.error('Error fetching quote:', e);
    // Rethrow a generic error to the client to avoid leaking implementation details.
    throw new Error('Failed to fetch a new quote from the AI. Please try again later.');
  }
}
