'use client';

import { cn } from '@/lib/utils';
import {
  CheckCircle2,
  Lightbulb,
  ClipboardCheck,
  Package,
  DollarSign,
  Rocket,
} from 'lucide-react';
import type { WorkflowStage } from '@/lib/types';

interface WorkflowStepperProps {
  currentStage: WorkflowStage;
}

const STAGES: {
  id: WorkflowStage;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'NICHE_IDENTIFICATION', name: 'Niche', icon: Lightbulb },
  { id: 'COMPLIANCE_ANALYSIS', name: 'Compliance', icon: ClipboardCheck },
  { id: 'SOURCING_LOGISTICS', name: 'Sourcing', icon: Package },
  { id: 'FINANCIALS', name: 'Financials', icon: DollarSign },
  { id: 'LAUNCH_PLAN', name: 'Launch', icon: Rocket },
];

export function WorkflowStepper({ currentStage }: WorkflowStepperProps) {
  const currentStageIndex = STAGES.findIndex((s) => s.id === currentStage);

  return (
    <div className="w-full">
      <ol className="flex items-center w-full">
        {STAGES.map((stage, index) => {
          const isCompleted = index < currentStageIndex;
          const isCurrent = index === currentStageIndex;
          const Icon = stage.icon;

          return (
            <li
              key={stage.id}
              className={cn(
                "flex w-full items-center",
                index !== STAGES.length - 1 && "after:content-[''] after:w-full after:h-1 after:border-b after:border-4 after:inline-block",
                isCompleted || isCurrent ? 'after:border-primary' : 'after:border-border'
              )}
            >
              <div className="flex flex-col items-center">
                 <div
                  className={cn(
                    'flex items-center justify-center w-12 h-12 rounded-full ring-4 lg:w-14 lg:h-14',
                    isCompleted ? 'bg-primary ring-primary/50' : '',
                    isCurrent ? 'bg-primary/20 ring-primary' : '',
                    !isCompleted && !isCurrent ? 'bg-muted ring-border' : ''
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-primary-foreground lg:w-8 lg:h-8" />
                  ) : (
                    <Icon
                      className={cn(
                        'w-6 h-6 lg:w-7 lg:h-7',
                        isCurrent ? 'text-primary' : 'text-muted-foreground'
                      )}
                    />
                  )}
                </div>
                 <p className={cn(
                    "font-semibold text-center mt-2 text-sm lg:text-base",
                     isCurrent ? 'text-primary' : 'text-muted-foreground'
                 )}>
                    {stage.name}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
