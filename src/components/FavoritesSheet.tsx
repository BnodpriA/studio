
'use client';

import * as React from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Quote } from '@/types';
import QuoteCard from './QuoteCard';

interface FavoritesSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  favorites: Quote[];
  onToggleFavorite: (quote: Quote) => void;
}

export default function FavoritesSheet({
  isOpen,
  onOpenChange,
  favorites,
  onToggleFavorite,
}: FavoritesSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Star className="text-primary" />
            Your Favorite Quotes
          </SheetTitle>
          <SheetDescription>
            A collection of quotes you've saved.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-hidden">
          {favorites.length > 0 ? (
            <ScrollArea className="h-full pr-4">
              <div className="flex flex-col gap-4 py-4">
                {favorites.map((quote) => (
                  <QuoteCard
                    key={quote.id}
                    quote={quote}
                    isFavorite={true}
                    onToggleFavorite={() => onToggleFavorite(quote)}
                  />
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <Star className="h-16 w-16 text-muted-foreground/50" />
              <p className="text-muted-foreground">You have no favorite quotes yet.</p>
              <p className="text-sm text-muted-foreground/80">
                Click the heart icon on any quote to save it here.
              </p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
