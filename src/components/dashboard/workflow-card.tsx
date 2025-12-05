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
import { Lightbulb, ClipboardCheck, Package, DollarSign, Rocket, CheckCircle2, AlertTriangle, Loader2, Workflow, Trash2, Pencil, Tag } from 'lucide-react';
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
import { cn } from '@/lib/utils';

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
    COMPLETED: <CheckCircle2 className="h-5 w-5" />,
};

const stageNames: Record<WorkflowStage, string> = {
    NICHE_IDENTIFICATION: 'Niche ID',
    COMPLIANCE_ANALYSIS: 'Compliance',
    SOURCING_LOGISTICS: 'Sourcing',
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
    if (result?.error) {
      toast({
        title: 'Error',
        description: 'Failed to delete project.',
        variant: 'destructive',
      });
       setIsDeleting(false);
    } else {
      toast({
        title: 'Project Deleted',
        description: `"${workflow.projectName}" has been removed.`,
      });
    }
  };

  const getStatus = () => {
    if (workflow.status === 'running') {
      return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"><Loader2 className="mr-1 h-3 w-3 animate-spin" /> Running</Badge>;
    }
    if (workflow.status === 'error') {
      return <Badge variant="destructive"><AlertTriangle className="mr-1 h-3 w-3" /> Error</Badge>;
    }
    if (workflow.status === 'draft') {
        return <Badge variant="outline" className="border-dashed"><Pencil className="mr-1 h-3 w-3" /> Draft</Badge>;
    }
    if (workflow.stage === 'COMPLETED') {
      return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"><CheckCircle2 className="mr-1 h-3 w-3"/>Completed</Badge>;
    }
    return <Badge variant="outline" className="bg-background">Idle</Badge>;
  };

  const isDisabled = workflow.status === 'running';
  const hasError = workflow.status === 'error';
  
  return (
    <Card 
      className={cn(
        "flex flex-col justify-between transition-all duration-300 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 dark:hover:shadow-primary/10",
        isDisabled ? "cursor-not-allowed bg-card/50" : "cursor-pointer",
        hasError ? "border-destructive/50 hover:border-destructive" : ""
      )}
      onClick={() => !isDisabled && onSelect()}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
            <div className="text-muted-foreground">{stageIcons[workflow.stage] ?? <Workflow />}</div>
            {getStatus()}
        </div>
        <CardTitle className="font-headline text-xl leading-tight pt-2">{workflow.projectName}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow pt-0 space-y-3">
         <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Stage: {stageNames[workflow.stage] ?? 'Unknown'}</span>
             <span>{workflow.createdAt ? formatDistanceToNow(workflow.createdAt.toDate(), { addSuffix: true }) : 'Just now'}</span>
        </div>
        {workflow.tags && workflow.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
                <Tag className="h-4 w-4 text-muted-foreground" />
                {workflow.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between bg-secondary/30 p-3 rounded-b-xl">
        <AlertDialog onOpenChange={(open) => open && event?.stopPropagation()}>
          <AlertDialogTrigger asChild>
            <Button 
                variant="ghost" 
                size="icon"
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                onClick={(e) => e.stopPropagation()} 
                disabled={isDeleting}
            >
              {isDeleting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Trash2 className="h-4 w-4" />}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent onClick={(e) => e.stopPropagation()}>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your project
                and all of its data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete Project
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button onClick={(e) => { e.stopPropagation(); onSelect(); }} disabled={isDisabled}>
            {hasError ? 'View Error' : 'View'}
        </Button>
      </CardFooter>
    </Card>
  );
}
