'use client';

import { useState } from 'react';
import type { User, FbiaWorkflow } from '@/lib/types';
import { useWorkflows } from '@/hooks/use-workflows';
import { WorkflowCard } from './workflow-card';
import { WorkflowView } from '../workflow/workflow-view';
import { NewWorkflowDialog } from './new-workflow-dialog';
import { Skeleton } from '../ui/skeleton';
import { FileQuestion } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { DashboardCharts } from './dashboard-charts';

interface DashboardProps {
  user: User;
}

export function Dashboard({ user }: DashboardProps) {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null);
  const { workflows, loading, error } = useWorkflows(user.uid);

  const selectedWorkflow = workflows.find((w) => w.id === selectedWorkflowId) || null;

  if (selectedWorkflow) {
    return <WorkflowView workflow={selectedWorkflow} onBack={() => setSelectedWorkflowId(null)} />;
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-56 rounded-xl" />
          ))}
        </div>
      );
    }

    if (error) {
        return (
            <Alert variant="destructive" className="bg-destructive/10">
                <FileQuestion className="h-4 w-4" />
                <AlertTitle>Error Loading Projects</AlertTitle>
                <AlertDescription>
                    We couldn't load your projects at this time. Please refresh the page or try again later.
                </AlertDescription>
            </Alert>
        );
    }

    if (workflows.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/20 bg-card/30 py-20 text-center">
            <div className='p-4 bg-primary/10 rounded-full mb-4'>
                <FileQuestion className="mx-auto h-10 w-10 text-primary" />
            </div>
            <h3 className="mt-4 text-2xl font-bold font-headline text-foreground">No Projects Yet</h3>
            <p className="mt-2 text-base text-muted-foreground">Get started by creating a new FBIA workflow.</p>
             <div className="mt-6">
                <NewWorkflowDialog userId={user.uid} />
            </div>
        </div>
      );
    }

    return (
      <>
        <DashboardCharts workflows={workflows} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {workflows.map((workflow) => (
            <WorkflowCard
              key={workflow.id}
              workflow={workflow}
              onSelect={() => setSelectedWorkflowId(workflow.id)}
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight font-headline text-foreground">My FBIA Workflows</h1>
          <p className="mt-1 text-lg text-muted-foreground">Manage and track your Amazon FBA product launch projects.</p>
        </div>
        {workflows.length > 0 && <NewWorkflowDialog userId={user.uid} />}
      </div>
      {renderContent()}
    </div>
  );
}
