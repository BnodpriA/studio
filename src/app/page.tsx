
'use client';

import * as React from 'react';
import { BookText, Star } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { inspirationalQuotes, QuoteCategory } from '@/lib/quotes';
import type { Quote } from '@/types';
import Header from '@/components/Header';
import FavoritesSheet from '@/components/FavoritesSheet';
import QuoteGenerator from '@/components/QuoteGenerator';
import QuoteCard from '@/components/QuoteCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CategoryQuotes from '@/components/CategoryQuotes';

export default function QuoterificPage() {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [isFavoritesSheetOpen, setIsFavoritesSheetOpen] = React.useState(false);
  const [generatedQuote, setGeneratedQuote] = React.useState<Quote | null>(null);
  const [quoteOfTheDay, setQuoteOfTheDay] = React.useState<Quote | null>(null);

  React.useEffect(() => {
    const dayOfYear = Math.floor(
      (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    const dailyQuote = inspirationalQuotes[dayOfYear % inspirationalQuotes.length];
    setQuoteOfTheDay(dailyQuote);
  }, []);

  const handleToggleFavorite = (quote: Quote) => {
    if (isFavorite(quote.id)) {
      removeFavorite(quote.id);
    } else {
      addFavorite(quote);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header
        favoritesCount={favorites.length}
        onShowFavorites={() => setIsFavoritesSheetOpen(true)}
      />
      <FavoritesSheet
        isOpen={isFavoritesSheetOpen}
        onOpenChange={setIsFavoritesSheetOpen}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-8 md:px-6">
          <div className="grid gap-12">
            {quoteOfTheDay && (
              <section aria-labelledby="qotd-title">
                <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
                  <CardHeader className="bg-primary/10">
                    <CardTitle
                      id="qotd-title"
                      className="flex items-center gap-2 text-xl font-bold text-primary"
                    >
                      <Star className="h-5 w-5" />
                      Quote of the Day
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <QuoteCard
                      quote={quoteOfTheDay}
                      isFavorite={isFavorite(quoteOfTheDay.id)}
                      onToggleFavorite={() => handleToggleFavorite(quoteOfTheDay)}
                    />
                  </CardContent>
                </Card>
              </section>
            )}

            <section aria-labelledby="generate-quote-title">
              <h2
                id="generate-quote-title"
                className="mb-4 text-2xl font-bold tracking-tight text-foreground"
              >
                Generate Your Own Quote
              </h2>
              <QuoteGenerator onQuoteGenerated={setGeneratedQuote} />
              {generatedQuote && (
                <div className="mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <QuoteCard
                    quote={generatedQuote}
                    isFavorite={isFavorite(generatedQuote.id)}
                    onToggleFavorite={() => handleToggleFavorite(generatedQuote)}
                  />
                </div>
              )}
            </section>

            <section aria-labelledby="browse-categories-title">
              <h2
                id="browse-categories-title"
                className="mb-4 flex items-center gap-2 text-2xl font-bold tracking-tight text-foreground"
              >
                 <BookText className="h-6 w-6" />
                Browse by Category
              </h2>
              <CategoryQuotes isFavorite={isFavorite} onToggleFavorite={handleToggleFavorite} />
            </section>
          </div>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Quoterific. All rights reserved.</p>
      </footer>
    </div>
  );
}
