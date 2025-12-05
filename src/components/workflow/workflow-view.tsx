'use client';

import type { FbiaWorkflow } from '@/lib/types';
import { WorkflowHeader } from './workflow-header';
import { NicheSelectionStage } from './niche-selection-stage';
import { ComplianceStage } from './compliance-stage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Package, DollarSign, Rocket, Construction } from 'lucide-react';
import { WorkflowStepper } from './workflow-stepper';
import { Separator } from '../ui/separator';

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
        const stageDetails = {
            SOURCING_LOGISTICS: { icon: <Package />, name: 'Sourcing & Logistics' },
            FINANCIALS: { icon: <DollarSign />, name: 'Financials' },
            LAUNCH_PLAN: { icon: <Rocket />, name: 'Launch Plan' },
            COMPLETED: { icon: <Rocket />, name: 'Launch Plan' },
        }[workflow.stage];

        return (
          <Card className="mt-6 animate-fade-in shadow-lg rounded-xl">
            <CardHeader className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
                    <Construction className="h-8 w-8 text-accent" />
                </div>
              <CardTitle className="flex items-center justify-center gap-2 font-headline text-2xl">
                {stageDetails.name} - Under Construction
              </CardTitle>
              <CardDescription className="text-base">
                This part of the workflow is currently in development.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Stay tuned for updates on Sourcing, Financials, and Launch Planning! The next steps in your FBA journey are coming soon.
              </p>
            </CardContent>
          </Card>
        );
      default:
        return <div>Unknown stage</div>;
    }
  };

  return (
    <div className="animate-fade-in space-y-8">
      <WorkflowHeader workflow={workflow} onBack={onBack} />
      <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
        <WorkflowStepper currentStage={workflow.stage} />
      </div>
      <Separator />
      {renderStageContent()}
    </div>
  );
}
