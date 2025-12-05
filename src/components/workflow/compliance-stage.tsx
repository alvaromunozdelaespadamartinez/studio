'use client';

import type { FbiaWorkflow } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { runComplianceAudit } from '@/app/actions';
import { ComplianceReport } from './compliance-report';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ClipboardCheck, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';

interface ComplianceStageProps {
  workflow: FbiaWorkflow;
}

const formSchema = z.object({
  productName: z.string().min(3, 'Product name must be at least 3 characters.'),
  productCategory: z.string().min(3, 'Product category is required.'),
  targetCountry: z.string().min(2, 'Please select a target country.'),
});

export function ComplianceStage({ workflow }: ComplianceStageProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isRunning, setIsRunning] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: workflow.selectedNiche?.nicheName || '',
      productCategory: '',
      targetCountry: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user) return;
    setIsRunning(true);
    const result = await runComplianceAudit(user.uid, workflow.id, values);
    if (result?.error) {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
      setIsRunning(false);
    }
  };

  if (workflow.status === 'running') {
    return (
      <Card className="mt-6 text-center animate-pulse shadow-lg rounded-xl">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
          <CardTitle className="font-headline mt-4 text-2xl">AI is Performing Compliance Audit</CardTitle>
        </CardHeader>
        <CardContent className="pb-8">
          <p className="text-lg text-muted-foreground">
            The AI is cross-referencing real-time regulatory databases for your product. This may take a moment.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (workflow.status === 'completed' && workflow.complianceAudit) {
    return <ComplianceReport workflow={workflow} />;
  }

  return (
    <Card className="mt-6 animate-fade-in shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
          <ClipboardCheck />
          Compliance Analysis
        </CardTitle>
        <CardDescription className='text-base'>
          Provide product details to run a regulatory compliance audit. The product name has been pre-filled from your niche selection.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="productName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Smart self-cleaning UV water bottle" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="productCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Category</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Electronics, Home Goods" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetCountry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Country</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="US">United States (US)</SelectItem>
                      <SelectItem value="CA">Canada (CA)</SelectItem>
                      <SelectItem value="UK">United Kingdom (UK)</SelectItem>
                      <SelectItem value="DE">Germany (DE)</SelectItem>
                      <SelectItem value="FR">France (FR)</SelectItem>
                      <SelectItem value="ES">Spain (ES)</SelectItem>
                      <SelectItem value="IT">Italy (IT)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isRunning} size='lg' className='bg-accent hover:bg-accent/90'>
                {isRunning && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Run Audit
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
