'use client';

import * as React from 'react';
import type { FbiaWorkflow, WorkflowStatus } from '@/lib/types';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { CheckCircle2, Loader2, AlertTriangle, Pencil } from 'lucide-react';

interface DashboardChartsProps {
  workflows: FbiaWorkflow[];
}

const statusOrder: WorkflowStatus[] = ['running', 'idle', 'draft', 'completed', 'error'];
const statusDetails: Record<WorkflowStatus, { label: string; icon: React.ReactNode; color: string }> = {
  running: { label: 'Running', icon: <Loader2 className="h-4 w-4" />, color: 'hsl(var(--chart-1))' },
  idle: { label: 'Idle', icon: <Pencil className="h-4 w-4" />, color: 'hsl(var(--chart-2))' },
  draft: { label: 'Draft', icon: <Pencil className="h-4 w-4" />, color: 'hsl(var(--chart-3))' },
  completed: { label: 'Completed', icon: <CheckCircle2 className="h-4 w-4" />, color: 'hsl(var(--chart-4))' },
  error: { label: 'Error', icon: <AlertTriangle className="h-4 w-4" />, color: 'hsl(var(--destructive))' },
};


export function DashboardCharts({ workflows }: DashboardChartsProps) {
  const chartData = React.useMemo(() => {
    const statusCounts = workflows.reduce(
      (acc, workflow) => {
        const status = workflow.status;
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      },
      {} as Record<WorkflowStatus, number>
    );

    return statusOrder
      .map((status) => ({
        status: statusDetails[status].label,
        count: statusCounts[status] || 0,
        fill: statusDetails[status].color,
      }))
      .filter((item) => item.count > 0);
  }, [workflows]);
  
  if (chartData.length === 0) {
    return null;
  }

  const chartConfig = Object.fromEntries(
    chartData.map(item => [item.status, { label: item.status, color: item.fill }])
  );


  return (
    <Card className="animate-fade-in shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Workflow Status Summary</CardTitle>
        <CardDescription>A quick overview of your current project statuses.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <ResponsiveContainer width="100%" height={200}>
             <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="status"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis allowDecimals={false}/>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="count" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
