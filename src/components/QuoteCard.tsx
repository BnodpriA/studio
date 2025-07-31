
'use client';

import * as React from 'react';
import { Heart, Share2, Twitter, Copy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { Quote } from '@/types';
import { cn } from '@/lib/utils';

interface QuoteCardProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  className?: string;
}

export default function QuoteCard({ quote, isFavorite, onToggleFavorite, className }: QuoteCardProps) {
  const { toast } = useToast();

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(`"${quote.text}" - ${quote.author}`);
    toast({
      title: 'Copied to clipboard!',
      description: 'The quote is now ready to paste.',
    });
  };

  const handleShareOnX = () => {
    const text = encodeURIComponent(`"${quote.text}" - ${quote.author}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  return (
    <Card className={cn('group relative w-full overflow-hidden transition-shadow duration-300 hover:shadow-lg', className)}>
      <CardContent className="p-6">
        <blockquote className="space-y-4">
          <p className="text-lg font-medium leading-relaxed text-foreground">
            &ldquo;{quote.text}&rdquo;
          </p>
          <footer className="text-right text-sm text-muted-foreground">
            &mdash; {quote.author}
          </footer>
        </blockquote>
      </CardContent>
      <div className="absolute right-2 top-2 flex scale-95 gap-1 opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
        <Button
          variant="ghost"
          size="icon"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={onToggleFavorite}
          className="h-8 w-8"
        >
          <Heart className={cn('h-4 w-4', isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground')} />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Share quote" className="h-8 w-8">
              <Share2 className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={handleCopyToClipboard}>
              <Copy className="mr-2 h-4 w-4" />
              <span>Copy to Clipboard</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleShareOnX}>
              <Twitter className="mr-2 h-4 w-4" />
              <span>Share on X</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
  );
}
