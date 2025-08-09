'use server';
/**
 * @fileOverview An AI agent for curating motivational quotes and their authors.
 *
 * - curateMotivationalQuote - A function that handles the curation process.
 * - CurateMotivationalQuoteInput - The input type for the curateMotivationalQuote function.
 * - CurateMotivationalQuoteOutput - The return type for the curateMotivationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurateMotivationalQuoteInputSchema = z.object({
  includeAuthor: z.boolean().describe('Whether to include the author with the quote.'),
});
export type CurateMotivationalQuoteInput = z.infer<typeof CurateMotivationalQuoteInputSchema>;

const CurateMotivationalQuoteOutputSchema = z.object({
  quote: z.string().describe('The motivational quote.'),
  author: z.string().optional().describe('The author of the quote, if available.'),
});
export type CurateMotivationalQuoteOutput = z.infer<typeof CurateMotivationalQuoteOutputSchema>;

export async function curateMotivationalQuote(input: CurateMotivationalQuoteInput): Promise<CurateMotivationalQuoteOutput> {
  return curateMotivationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'curateMotivationalQuotePrompt',
  input: {schema: CurateMotivationalQuoteInputSchema},
  output: {schema: CurateMotivationalQuoteOutputSchema},
  prompt: `You are an AI that specializes in curating motivational quotes.

  Generate a motivational quote. {{#if includeAuthor}}Also, provide the author of the quote.{{/if}}
  `,
});

const curateMotivationalQuoteFlow = ai.defineFlow(
  {
    name: 'curateMotivationalQuoteFlow',
    inputSchema: CurateMotivationalQuoteInputSchema,
    outputSchema: CurateMotivationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
