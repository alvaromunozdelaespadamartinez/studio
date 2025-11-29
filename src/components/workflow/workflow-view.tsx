'use client';

import type { FbiaWorkflow } from '@/lib/types';
import { WorkflowHeader } from './workflow-header';
import { NicheSelectionStage } from './niche-selection-stage';
import { ComplianceStage } from './compliance-stage';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Package, DollarSign, Rocket } from 'lucide-react';

interface WorkflowViewProps {
  workflow: FbiaWorkflow;
  onBack: () => void;
}

export function WorkflowView({ workflow, onBack }: WorkflowViewProps) {
  const renderStageContent = () => {
    switch (workflow.stage) {
      case 'NICHE_IDENTIFICATION':
        return <NicheSelectionStage workflow={workflow} />;
      case 'COMPLIANCE_ANALYSIS':
        return <ComplianceStage workflow={workflow} />;
      case 'SOURCING_LOGISTICS':
      case 'FINANCIALS':
      case 'LAUNCH_PLAN':
      case 'COMPLETED':
        return (
          <Card className="mt-6 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                {workflow.stage === 'SOURCING_LOGISTICS' && <Package />}
                {workflow.stage === 'FINANCIALS' && <DollarSign />}
                {(workflow.stage === 'LAUNCH_PLAN' || workflow.stage === 'COMPLETED') && <Rocket />}
                Next Steps: {workflow.stage.replace(/_/g, ' ')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                This part of the workflow is currently under development. Stay tuned for updates on Sourcing, Financials, and Launch Planning!
              </p>
            </CardContent>
          </Card>
        );
      default:
        return <div>Unknown stage</div>;
    }
  };

  return (
    <div className="animate-fade-in">
      <WorkflowHeader workflow={workflow} onBack={onBack} />
      {renderStageContent()}
    </div>
  );
}
