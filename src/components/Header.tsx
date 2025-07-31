
'use client';

import * as React from 'react';
import { Quote as QuoteIcon, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  favoritesCount: number;
  onShowFavorites: () => void;
}

export default function Header({ favoritesCount, onShowFavorites }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-4xl items-center justify-between">
        <div className="flex items-center gap-2">
          <QuoteIcon className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Quoterific</h1>
        </div>
        <Button variant="outline" size="sm" onClick={onShowFavorites}>
          <Star className="mr-2 h-4 w-4" />
          Favorites
          {favoritesCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {favoritesCount}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
}
