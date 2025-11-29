import { ArrowLeft, Lightbulb, ClipboardCheck, Package, DollarSign, Rocket, CheckCircle2, Workflow as WorkflowIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { FbiaWorkflow, WorkflowStage } from '@/lib/types';

interface WorkflowHeaderProps {
  workflow: FbiaWorkflow;
  onBack: () => void;
}

const stageDetails: Record<WorkflowStage, { name: string; icon: React.ReactNode }> = {
    NICHE_IDENTIFICATION: { name: 'Niche Identification', icon: <Lightbulb className="h-4 w-4" /> },
    COMPLIANCE_ANALYSIS: { name: 'Compliance Analysis', icon: <ClipboardCheck className="h-4 w-4" /> },
    SOURCING_LOGISTICS: { name: 'Sourcing & Logistics', icon: <Package className="h-4 w-4" /> },
    FINANCIALS: { name: 'Financials', icon: <DollarSign className="h-4 w-4" /> },
    LAUNCH_PLAN: { name: 'Launch Plan', icon: <Rocket className="h-4 w-4" /> },
    COMPLETED: { name: 'Completed', icon: <CheckCircle2 className="h-4 w-4" /> },
};


export function WorkflowHeader({ workflow, onBack }: WorkflowHeaderProps) {
  const detail = stageDetails[workflow.stage] ?? { name: 'Unknown Stage', icon: <WorkflowIcon className="h-4 w-4" /> };

  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          <span className="sr-only">Back</span>
        </Button>
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">{workflow.projectName}</h2>
          <p className="text-muted-foreground">Viewing your project workflow.</p>
        </div>
      </div>
      <Badge variant="outline" className="flex items-center gap-2 px-3 py-1.5 text-sm">
        {detail.icon}
        {detail.name}
      </Badge>
    </div>
  );
}
