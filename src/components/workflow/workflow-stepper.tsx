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
  { id: 'NICHE_IDENTIFICATION', name: 'Niche ID', icon: Lightbulb },
  { id: 'COMPLIANCE_ANALYSIS', name: 'Compliance', icon: ClipboardCheck },
  { id: 'SOURCING_LOGISTICS', name: 'Sourcing', icon: Package },
  { id: 'FINANCIALS', name: 'Financials', icon: DollarSign },
  { id: 'LAUNCH_PLAN', name: 'Launch', icon: Rocket },
];

export function WorkflowStepper({ currentStage }: WorkflowStepperProps) {
  const currentStageIndex = STAGES.findIndex((s) => s.id === currentStage);

  return (
    <div className="w-full">
      <ol className="grid grid-cols-5 items-start">
        {STAGES.map((stage, index) => {
          const isCompleted = index < currentStageIndex;
          const isCurrent = index === currentStageIndex;
          const Icon = stage.icon;

          return (
            <li
              key={stage.id}
              className={cn(
                "flex flex-col items-center justify-start gap-2 text-center relative",
                index !== STAGES.length - 1 && "pr-8",
                index !== STAGES.length -1 && "after:content-[''] after:absolute after:top-[1.375rem] after:left-1/2 after:w-full after:h-1 after:border-b-4 after:z-0",
                isCompleted || isCurrent ? 'after:border-primary' : 'after:border-border'
              )}
            >
              <div className="relative z-10 flex flex-col items-center">
                 <div
                  className={cn(
                    'flex items-center justify-center w-11 h-11 rounded-full ring-4 transition-all duration-300',
                    isCompleted ? 'bg-primary ring-primary/30' : '',
                    isCurrent ? 'bg-background ring-primary scale-110' : '',
                    !isCompleted && !isCurrent ? 'bg-muted ring-border' : ''
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
                  ) : (
                    <Icon
                      className={cn(
                        'w-5 h-5',
                        isCurrent ? 'text-primary' : 'text-muted-foreground'
                      )}
                    />
                  )}
                </div>
                 <p className={cn(
                    "font-semibold text-center mt-2 text-xs md:text-sm transition-colors duration-300",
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
