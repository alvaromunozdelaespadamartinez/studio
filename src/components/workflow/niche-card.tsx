'use client';

import type { Niche } from '@/lib/types';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

interface NicheCardProps {
  niche: Niche;
  onSelect: () => void;
  isSelecting: boolean;
}

export function NicheCard({ niche, onSelect, isSelecting }: NicheCardProps) {
  const getRiskBadge = (score: number) => {
    if (score <= 33) {
      return (
        <Badge variant="secondary" className="border-green-300/50 bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-200 dark:border-green-500/50">
          <ShieldCheck className="mr-1.5 h-4 w-4 text-green-700 dark:text-green-400" /> Low Risk
        </Badge>
      );
    }
    if (score <= 66) {
      return (
        <Badge variant="secondary" className="border-yellow-300/50 bg-yellow-100 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-200 dark:border-yellow-500/50">
          <ShieldAlert className="mr-1.5 h-4 w-4 text-yellow-700 dark:text-yellow-400" /> Medium Risk
        </Badge>
      );
    }
    return (
      <Badge variant="destructive" className="border-red-400/50 bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-200 dark:border-red-500/50">
        <ShieldAlert className="mr-1.5 h-4 w-4 text-red-700 dark:text-red-400" /> High Risk
      </Badge>
    );
  };

  const imageIndex = Math.abs(niche.nicheName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)) % placeholderImages.placeholderImages.length;
  const image = placeholderImages.placeholderImages[imageIndex];

  return (
    <Card className="flex flex-col animate-fade-in-up rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 dark:hover:shadow-primary/10">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
            <Image
                src={image.imageUrl}
                alt={niche.nicheName}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
             <div className="absolute bottom-3 right-3 flex items-center gap-2">
                {getRiskBadge(niche.riskScore)}
            </div>
        </div>
      </CardHeader>
       <CardContent className="flex-grow p-4">
         <CardTitle className="font-headline text-xl">{niche.nicheName}</CardTitle>
        <CardDescription className="mt-2 line-clamp-3 h-[60px] text-base">{niche.description}</CardDescription>
       </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={onSelect} className="w-full bg-accent hover:bg-accent/90" disabled={isSelecting}>
           {isSelecting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Selecting...
              </>
            ) : (
              'Select & Continue'
            )}
        </Button>
      </CardFooter>
    </Card>
  );
}
