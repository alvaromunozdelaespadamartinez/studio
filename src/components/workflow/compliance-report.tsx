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
import { FileText, Award, Tag, Anchor, AlertTriangle, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface ComplianceReportProps {
  workflow: FbiaWorkflow;
}

export function ComplianceReport({ workflow }: ComplianceReportProps) {
  const { complianceAudit, selectedNiche } = workflow;

  if (!complianceAudit) {
    return (
        <Alert variant="destructive" className="mt-6 bg-destructive/10">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Report Not Found</AlertTitle>
            <AlertDescription>The compliance report data is missing or corrupted. Please try running the audit again.</AlertDescription>
        </Alert>
    );
  }
  
  const getStatusBadge = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('low risk')) {
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-base py-1 px-3 dark:bg-green-900/50 dark:text-green-300">{status}</Badge>;
    }
    if (lowerStatus.includes('high risk') || lowerStatus.includes('restricted')) {
        return <Badge variant="destructive" className="text-base py-1 px-3">{status}</Badge>;
    }
    return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 text-base py-1 px-3 dark:bg-yellow-900/50 dark:text-yellow-300">{status}</Badge>;
  };
  
  const renderList = (items: string[], emptyMessage: string) => {
    if (items.length > 0) {
      return (
        <ul className="list-disc space-y-3 pl-6">
            {items.map((item, i) => <li key={i} className="text-base text-foreground/90">{item}</li>)}
        </ul>
      )
    }
    return (
      <div className="flex items-center gap-3 px-2 py-2 text-base text-muted-foreground rounded-md bg-secondary/50">
        <Info className="h-5 w-5"/> 
        <p>{emptyMessage}</p>
      </div>
    );
  }


  return (
    <div className="mt-6 animate-fade-in space-y-6">
        <Card className="shadow-lg rounded-xl">
            <CardHeader className="bg-secondary/30 rounded-t-xl">
                <CardTitle className="font-headline text-2xl flex items-center gap-3"><FileText />Compliance Audit Report</CardTitle>
                <CardDescription className="text-base">For product: <span className="font-semibold text-foreground">{selectedNiche?.nicheName}</span></CardDescription>
            </CardHeader>
            <CardContent className="p-6">
                <div className="flex items-center gap-3">
                    <span className="text-base text-muted-foreground">Overall Status:</span>
                    {getStatusBadge(complianceAudit.status)}
                </div>
            </CardContent>
        </Card>

      <Accordion type="multiple" defaultValue={['certifications', 'labeling', 'restrictions']} className="w-full space-y-4">
        <Card className="rounded-xl overflow-hidden">
          <AccordionItem value="certifications" className="border-b-0">
            <AccordionTrigger className="p-6 bg-secondary/50 hover:no-underline hover:bg-secondary/70">
              <h3 className="text-xl font-headline flex items-center gap-3"><Award className="text-accent" />Required Certifications</h3>
            </AccordionTrigger>
            <AccordionContent className="p-6">
              {complianceAudit.requiredCertifications.length > 0 ? (
                  <Table>
                      <TableHeader>
                          <TableRow>
                          <TableHead className="text-base">Certification</TableHead>
                          <TableHead className="text-base">Authority</TableHead>
                          <TableHead className="text-right text-base">Est. Cost (USD)</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {complianceAudit.requiredCertifications.map((cert) => (
                          <TableRow key={cert.certificationName}>
                              <TableCell className="font-medium text-base">{cert.certificationName}</TableCell>
                              <TableCell className="text-base">{cert.authority}</TableCell>
                              <TableCell className="text-right text-base">{cert.estimatedCostUSD}</TableCell>
                          </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              ) : (
                renderList([], "No specific certifications were identified as mandatory.")
              )}
            </AccordionContent>
          </AccordionItem>
        </Card>
        <Card className="rounded-xl overflow-hidden">
          <AccordionItem value="labeling" className="border-b-0">
            <AccordionTrigger className="p-6 bg-secondary/50 hover:no-underline hover:bg-secondary/70">
              <h3 className="text-xl font-headline flex items-center gap-3"><Tag className="text-accent" />Mandatory Labeling</h3>
            </AccordionTrigger>
            <AccordionContent className="p-6">
              {renderList(complianceAudit.mandatoryLabeling, "No specific labeling requirements found.")}
            </AccordionContent>
          </AccordionItem>
        </Card>
        <Card className="rounded-xl overflow-hidden">
          <AccordionItem value="restrictions" className="border-b-0">
            <AccordionTrigger className="p-6 bg-secondary/50 hover:no-underline hover:bg-secondary/70">
             <h3 className="text-xl font-headline flex items-center gap-3"><Anchor className="text-accent" />Import Restrictions</h3>
            </AccordionTrigger>
            <AccordionContent className="p-6">
              {renderList(complianceAudit.importRestrictions, "No significant import restrictions were identified.")}
            </AccordionContent>
          </AccordionItem>
        </Card>
      </Accordion>
    </div>
  );
}
