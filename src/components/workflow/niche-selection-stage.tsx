'use client';

import { useAuth } from '@/hooks/use-auth';
import type { FbiaWorkflow, Niche } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle, Lightbulb, Loader2 } from 'lucide-react';
import { NicheCard } from './niche-card';
import { selectNiche } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Skeleton } from '../ui/skeleton';

interface NicheSelectionStageProps {
  workflow: FbiaWorkflow;
}

export function NicheSelectionStage({ workflow }: NicheSelectionStageProps) {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isSelecting, setIsSelecting] = useState<string | null>(null);

    const handleSelectNiche = async (niche: Niche) => {
        if (!user) return;
        setIsSelecting(niche.nicheName);
        const result = await selectNiche(user.uid, workflow.id, niche);
        if (result?.error) {
            toast({
                title: 'Error Selecting Niche',
                description: result.error,
                variant: 'destructive',
            });
            setIsSelecting(null); // Allow user to try again
        } else {
             toast({
                title: 'Niche Selected!',
                description: `Proceeding to compliance analysis for "${niche.nicheName}".`,
            });
        }
    };
    
  if (workflow.status === 'running') {
    return (
      <Card className="mt-6 text-center animate-pulse shadow-lg rounded-xl">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
          <CardTitle className="font-headline mt-4 text-2xl">AI is Analyzing Niches</CardTitle>
        </CardHeader>
        <CardContent className="pb-8">
          <p className="text-lg text-muted-foreground">
            Our AI is crunching real-time market data to find low-risk, high-potential niches for you. This may take a moment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Skeleton className="h-80 rounded-xl" />
            <Skeleton className="h-80 rounded-xl md:opacity-50" />
            <Skeleton className="h-80 rounded-xl md:opacity-25" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (workflow.status === 'error' || !workflow.nicheAnalysis) {
    return (
      <Alert variant="destructive" className="mt-6 bg-destructive/10">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Niche Analysis Failed</AlertTitle>
        <AlertDescription>{workflow.errorMessage || 'An unknown error occurred. Please try creating a new project.'}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="mt-6">
      <div className="mb-8 text-center animate-fade-in">
        <div className="inline-block p-3 bg-accent/10 rounded-full">
            <Lightbulb className="h-8 w-8 text-accent" />
        </div>
        <h3 className="mt-4 text-3xl font-bold font-headline">Choose Your Product Niche</h3>
        <p className="text-lg text-muted-foreground">The AI has identified these three opportunities. Select one to proceed.</p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {workflow.nicheAnalysis.niches.map((niche) => (
          <NicheCard 
            key={niche.nicheName} 
            niche={niche} 
            onSelect={() => handleSelectNiche(niche)}
            isSelecting={isSelecting === niche.nicheName}
          />
        ))}
      </div>
    </div>
  );
}
