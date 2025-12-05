'use client';

import { useState, useRef, useCallback } from 'react';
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
import { PlusCircle, Loader2, X, Tag } from 'lucide-react';
import { createAndRunNicheAnalysis } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';

interface NewWorkflowDialogProps {
  userId: string;
}

export function NewWorkflowDialog({ userId }: NewWorkflowDialogProps) {
  const [open, setOpen] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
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
    const result = await createAndRunNicheAnalysis(userId, projectName, tags);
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
      setTags([]);
      setTagInput('');
      setOpen(false);
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className='bg-accent hover:bg-accent/90 text-accent-foreground'>
          <PlusCircle className="mr-2 h-5 w-5" />
          New Workflow
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className='font-headline text-2xl'>Start New FBIA Workflow</DialogTitle>
          <DialogDescription>
            Give your new project a name to begin. The AI will immediately start identifying potential product niches.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="project-name">
              Project Name
            </Label>
            <Input
              id="project-name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Eco-Friendly Home Goods"
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            />
          </div>
           <div className="space-y-2">
            <Label htmlFor="project-tags">Tags (Optional)</Label>
             <Input
              id="project-tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder="Add a tag and press Enter"
            />
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map(tag => (
                <Badge key={tag} variant="secondary" className="pl-2 pr-1 text-sm">
                  {tag}
                  <button onClick={() => removeTag(tag)} className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20">
                    <X className="h-3 w-3"/>
                  </button>
                </Badge>
              ))}
            </div>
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
