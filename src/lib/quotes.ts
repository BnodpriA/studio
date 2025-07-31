
import type { Quote } from '@/types';

export const inspirationalQuotes: Quote[] = [
  { id: 'insp-1', text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { id: 'insp-2', text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { id: 'insp-3', text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { id: 'insp-4', text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
];

export const loveQuotes: Quote[] = [
  { id: 'love-1', text: "To be brave is to love someone unconditionally, without expecting anything in return.", author: "Madonna" },
  { id: 'love-2', text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
  { id: 'love-3', text: "I have decided to stick with love. Hate is too great a burden to bear.", author: "Martin Luther King Jr." },
  { id: 'love-4', text: "We accept the love we think we deserve.", author: "Stephen Chbosky" },
];

export const lifeQuotes: Quote[] = [
  { id: 'life-1', text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { id: 'life-2', text: "Get busy living or get busy dying.", author: "Stephen King" },
  { id: 'life-3', text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { id: 'life-4', text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
];

export const humorQuotes: Quote[] = [
  { id: 'humor-1', text: "I'm sick of following my dreams, man. I'm just going to ask where they're going and hook up with ’em later.", author: "Mitch Hedberg" },
  { id: 'humor-2', text: "The only thing that separates us from the animals is our ability to accessorize.", author: "Olivia, Steel Magnolias" },
  { id: 'humor-3', text: "I find television very educating. Every time somebody turns on the set, I go into the other room and read a book.", author: "Groucho Marx" },
  { id: 'humor-4', text: "I haven't spoken to my wife in years. I didn't want to interrupt her.", author: "Rodney Dangerfield" },
];

export type QuoteCategory = 'Inspiration' | 'Love' | 'Life' | 'Humor';

export const QUOTES_BY_CATEGORY: Record<QuoteCategory, Quote[]> = {
  'Inspiration': inspirationalQuotes,
  'Love': loveQuotes,
  'Life': lifeQuotes,
  'Humor': humorQuotes,
};
