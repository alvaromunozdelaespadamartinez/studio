'use client';

import type { FbiaWorkflow } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '../ui/badge';
import { FileText, Award, Tag, Anchor, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface ComplianceReportProps {
  workflow: FbiaWorkflow;
}

export function ComplianceReport({ workflow }: ComplianceReportProps) {
  const { complianceAudit, selectedNiche } = workflow;

  if (!complianceAudit) {
    return (
        <Alert variant="destructive" className="mt-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Report Not Found</AlertTitle>
            <AlertDescription>The compliance report data is missing.</AlertDescription>
        </Alert>
    );
  }
  
  const getStatusBadge = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('low risk')) {
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">{status}</Badge>;
    }
    if (lowerStatus.includes('high risk') || lowerStatus.includes('restricted')) {
        return <Badge variant="destructive">{status}</Badge>;
    }
    return <Badge variant="secondary">{status}</Badge>;
  };

  return (
    <div className="mt-6 animate-fade-in space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><FileText />Compliance Audit Report</CardTitle>
                <CardDescription>For product: <span className="font-semibold text-foreground">{selectedNiche?.nicheName}</span></CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Overall Status:</span>
                    {getStatusBadge(complianceAudit.status)}
                </div>
            </CardContent>
        </Card>

      <Accordion type="multiple" defaultValue={['certifications', 'labeling', 'restrictions']} className="w-full">
        <AccordionItem value="certifications">
          <AccordionTrigger className="text-lg font-headline"><Award className="mr-2 text-primary" />Required Certifications</AccordionTrigger>
          <AccordionContent>
            {complianceAudit.requiredCertifications.length > 0 ? (
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Certification</TableHead>
                        <TableHead>Authority</TableHead>
                        <TableHead className="text-right">Est. Cost (USD)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {complianceAudit.requiredCertifications.map((cert) => (
                        <TableRow key={cert.certificationName}>
                            <TableCell className="font-medium">{cert.certificationName}</TableCell>
                            <TableCell>{cert.authority}</TableCell>
                            <TableCell className="text-right">{cert.estimatedCostUSD}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
                <p className="px-4 py-2 text-sm text-muted-foreground">No specific certifications were identified as mandatory.</p>
            )}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="labeling">
          <AccordionTrigger className="text-lg font-headline"><Tag className="mr-2 text-primary" />Mandatory Labeling</AccordionTrigger>
          <AccordionContent>
            {complianceAudit.mandatoryLabeling.length > 0 ? (
                <ul className="list-disc space-y-2 pl-6">
                    {complianceAudit.mandatoryLabeling.map((label, i) => <li key={i} className="text-sm">{label}</li>)}
                </ul>
            ) : (
                <p className="px-4 py-2 text-sm text-muted-foreground">No specific labeling requirements found.</p>
            )}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="restrictions">
          <AccordionTrigger className="text-lg font-headline"><Anchor className="mr-2 text-primary" />Import Restrictions</AccordionTrigger>
          <AccordionContent>
            {complianceAudit.importRestrictions.length > 0 ? (
                <ul className="list-disc space-y-2 pl-6">
                    {complianceAudit.importRestrictions.map((restriction, i) => <li key={i} className="text-sm">{restriction}</li>)}
                </ul>
            ) : (
                <p className="px-4 py-2 text-sm text-muted-foreground">No significant import restrictions were identified.</p>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
