'use client';

import type { Niche } from '@/lib/types';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Shield, ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';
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
        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
          <ShieldCheck className="mr-1 h-3 w-3" /> Low Risk
        </Badge>
      );
    }
    if (score <= 66) {
      return (
        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300">
          <ShieldAlert className="mr-1 h-3 w-3" /> Medium Risk
        </Badge>
      );
    }
    return (
      <Badge variant="destructive">
        <ShieldAlert className="mr-1 h-3 w-3" /> High Risk
      </Badge>
    );
  };

  const image = placeholderImages.placeholderImages[Math.floor(Math.random() * placeholderImages.placeholderImages.length)];


  return (
    <Card className="flex flex-col animate-fade-in-up transition-transform duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="relative h-40 w-full overflow-hidden rounded-lg">
            <Image
                src={image.imageUrl}
                alt={niche.nicheName}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
             <div className="absolute bottom-2 right-2 flex items-center gap-2">
                {getRiskBadge(niche.riskScore)}
            </div>
        </div>
        <CardTitle className="pt-4 font-headline">{niche.nicheName}</CardTitle>
        <CardDescription className="line-clamp-3 h-[60px]">{niche.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter>
        <Button onClick={onSelect} className="w-full" disabled={isSelecting}>
           {isSelecting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Selecting...
              </>
            ) : (
              'Select This Niche'
            )}
        </Button>
      </CardFooter>
    </Card>
  );
}
