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
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      );
    }

    if (error) {
        return (
            <Alert variant="destructive">
                <FileQuestion className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                    Failed to load your projects. Please try again later.
                </AlertDescription>
            </Alert>
        );
    }

    if (workflows.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card/50 py-20 text-center">
            <FileQuestion className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold font-headline">No Projects Yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">Get started by creating a new FBIA workflow.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workflows.map((workflow) => (
          <WorkflowCard
            key={workflow.id}
            workflow={workflow}
            onSelect={() => setSelectedWorkflowId(workflow.id)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">My FBIA Workflows</h1>
          <p className="text-muted-foreground">Manage and track your Amazon FBA product launch projects.</p>
        </div>
        <NewWorkflowDialog userId={user.uid} />
      </div>
      {renderContent()}
    </div>
  );
}
