
'use server';

import { generateQuote, type GenerateQuoteInput } from '@/ai/flows/generate-quote';
import type { Quote } from '@/types';

export async function generateQuoteAction(data: GenerateQuoteInput): Promise<Quote> {
  try {
    const result = await generateQuote({ theme: data.theme });
    if (!result || !result.quote) {
      throw new Error('Failed to generate quote.');
    }

    return {
      id: `ai-${data.theme}-${Date.now()}`,
      text: result.quote,
      author: 'AI',
    };
  } catch (error) {
    console.error('Error generating quote:', error);
    throw new Error("Sorry, we couldn't generate a quote at this time.");
  }
}
