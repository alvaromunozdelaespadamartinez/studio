'use server';

import type { SuggestViableProductNichesOutput } from '@/ai/flows/suggest-viable-product-niches';
import type { PerformRegulatoryComplianceAuditOutput } from '@/ai/flows/perform-regulatory-compliance-audit';
import type { Timestamp } from 'firebase/firestore';

export type User = {
  uid: string;
  email: string | null;
  displayName: string | null;
  isAnonymous: boolean;
  photoURL?: string | null;
};

export type Niche = SuggestViableProductNichesOutput['niches'][0];
export type NicheAnalysis = SuggestViableProductNichesOutput;
export type ComplianceAudit = PerformRegulatoryComplianceAuditOutput;

export type WorkflowStage =
  | 'NICHE_IDENTIFICATION'
  | 'COMPLIANCE_ANALYSIS'
  | 'SOURCING_LOGISTICS'
  | 'FINANCIALS'
  | 'LAUNCH_PLAN'
  | 'COMPLETED';

export type WorkflowStatus = 'idle' | 'running' | 'completed' | 'error' | 'draft';

export interface FbiaWorkflow {
  id: string;
  userId: string;
  projectName: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  stage: WorkflowStage;
  status: WorkflowStatus;
  nicheAnalysis?: NicheAnalysis;
  selectedNiche?: Niche;
  complianceAudit?: ComplianceAudit;
  errorMessage?: string;
  tags?: string[];
}

export interface AmazonAuthState {
  id?: string; // state value
  userId: string;
  createdAt: Timestamp;
}
