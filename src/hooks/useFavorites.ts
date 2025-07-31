
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Quote } from '@/types';

const FAVORITES_KEY = 'quoterific_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Quote[]>([]);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(FAVORITES_KEY);
      if (item) {
        setFavorites(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to parse favorites from localStorage', error);
      setFavorites([]);
    }
  }, []);

  const saveFavorites = (items: Quote[]) => {
    try {
      setFavorites(items);
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  };

  const addFavorite = useCallback((quote: Quote) => {
    const newFavorites = [...favorites, quote];
    saveFavorites(newFavorites);
  }, [favorites]);

  const removeFavorite = useCallback((quoteId: string) => {
    const newFavorites = favorites.filter((fav) => fav.id !== quoteId);
    saveFavorites(newFavorites);
  }, [favorites]);

  const isFavorite = useCallback((quoteId: string) => {
    return favorites.some((fav) => fav.id === quoteId);
  }, [favorites]);

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
