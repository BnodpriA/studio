
'use client';

import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QUOTES_BY_CATEGORY, QuoteCategory } from '@/lib/quotes';
import type { Quote } from '@/types';
import QuoteCard from './QuoteCard';

interface CategoryQuotesProps {
  isFavorite: (quoteId: string) => boolean;
  onToggleFavorite: (quote: Quote) => void;
}

export default function CategoryQuotes({ isFavorite, onToggleFavorite }: CategoryQuotesProps) {
  const categories = Object.keys(QUOTES_BY_CATEGORY) as QuoteCategory[];

  return (
    <Tabs defaultValue={categories[0]} className="w-full">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
        {categories.map((category) => (
          <TabsTrigger key={category} value={category}>
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
      {categories.map((category) => (
        <TabsContent key={category} value={category}>
          <div className="grid gap-4 pt-4 md:grid-cols-2">
            {QUOTES_BY_CATEGORY[category].map((quote) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                isFavorite={isFavorite(quote.id)}
                onToggleFavorite={() => onToggleFavorite(quote)}
              />
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
