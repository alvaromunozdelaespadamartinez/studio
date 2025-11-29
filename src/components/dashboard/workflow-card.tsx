'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { FbiaWorkflow, WorkflowStage } from '@/lib/types';
import { Badge } from '../ui/badge';
import { Lightbulb, ClipboardCheck, Package, DollarSign, Rocket, CheckCircle2, AlertCircle, Loader2, Workflow } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { deleteWorkflow } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useState } from 'react';

interface WorkflowCardProps {
  workflow: FbiaWorkflow;
  onSelect: () => void;
}

const stageIcons: Record<WorkflowStage, React.ReactNode> = {
    NICHE_IDENTIFICATION: <Lightbulb className="h-5 w-5" />,
    COMPLIANCE_ANALYSIS: <ClipboardCheck className="h-5 w-5" />,
    SOURCING_LOGISTICS: <Package className="h-5 w-5" />,
    FINANCIALS: <DollarSign className="h-5 w-5" />,
    LAUNCH_PLAN: <Rocket className="h-5 w-5" />,
    COMPLETED: <CheckCircle2 className="h-5 w-5 text-green-500" />,
};

const stageNames: Record<WorkflowStage, string> = {
    NICHE_IDENTIFICATION: 'Niche Identification',
    COMPLIANCE_ANALYSIS: 'Compliance Analysis',
    SOURCING_LOGISTICS: 'Sourcing & Logistics',
    FINANCIALS: 'Financials',
    LAUNCH_PLAN: 'Launch Plan',
    COMPLETED: 'Completed',
};

export function WorkflowCard({ workflow, onSelect }: WorkflowCardProps) {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteWorkflow(workflow.userId, workflow.id);
    setIsDeleting(false);
    if (result?.error) {
      toast({
        title: 'Error',
        description: 'Failed to delete project.',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Success',
        description: 'Project deleted.',
      });
    }
  };

  const getStatus = () => {
    if (workflow.status === 'running') {
      return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"><Loader2 className="mr-1 h-3 w-3 animate-spin" /> Running</Badge>;
    }
    if (workflow.status === 'error') {
      return <Badge variant="destructive"><AlertCircle className="mr-1 h-3 w-3" /> Error</Badge>;
    }
    if (workflow.stage === 'COMPLETED') {
      return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Completed</Badge>;
    }
    return <Badge variant="outline">Idle</Badge>;
  };
  
  return (
    <Card className="flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl dark:hover:shadow-primary/20">
      <CardHeader>
        <div className="flex items-start justify-between">
            <div>
                <CardTitle className="font-headline text-xl">{workflow.projectName}</CardTitle>
                <CardDescription className="mt-1">
                {workflow.createdAt ? formatDistanceToNow(workflow.createdAt.toDate(), { addSuffix: true }) : 'Just now'}
                </CardDescription>
            </div>
            <div className="text-muted-foreground">{stageIcons[workflow.stage] ?? <Workflow />}</div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
         <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Stage:</span>
            <span className="font-medium">{stageNames[workflow.stage] ?? 'Unknown'}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Status:</span>
            {getStatus()}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm" disabled={isDeleting}>
              {isDeleting ? <Loader2 className="h-4 w-4 animate-spin"/> : 'Delete'}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your project
                "{workflow.projectName}".
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button onClick={onSelect} disabled={workflow.status === 'running' || workflow.status === 'error'}>View Workflow</Button>
      </CardFooter>
    </Card>
  );
}
