'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Loader2 } from 'lucide-react';
import { createAndRunNicheAnalysis } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface NewWorkflowDialogProps {
  userId: string;
}

export function NewWorkflowDialog({ userId }: NewWorkflowDialogProps) {
  const [open, setOpen] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  const handleCreate = async () => {
    if (!projectName.trim()) {
      toast({
        title: 'Project Name Required',
        description: 'Please enter a name for your new project.',
        variant: 'destructive',
      });
      return;
    }

    setIsCreating(true);
    const result = await createAndRunNicheAnalysis(userId, projectName);
    setIsCreating(false);

    if (result?.error) {
      toast({
        title: 'Error Creating Project',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Project Created!',
        description: `"${projectName}" is ready. The AI is now analyzing niches.`,
      });
      setProjectName('');
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className='bg-accent hover:bg-accent/90 text-accent-foreground'>
          <PlusCircle className="mr-2 h-5 w-5" />
          New Workflow
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className='font-headline text-2xl'>Start New FBIA Workflow</DialogTitle>
          <DialogDescription>
            Give your new project a name to begin. The AI will immediately start identifying potential product niches.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project-name" className="text-right">
              Name
            </Label>
            <Input
              id="project-name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Eco-Friendly Home Goods"
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isCreating}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={isCreating || !projectName.trim()} className='bg-accent hover:bg-accent/90 text-accent-foreground'>
            {isCreating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Project'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
