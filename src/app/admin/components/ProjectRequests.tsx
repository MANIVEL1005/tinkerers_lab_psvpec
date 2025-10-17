
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface Project {
    id: string;
    title: string;
    description: string;
    submittedBy: string;
    status: 'pending' | 'approved' | 'rejected';
}

interface ProjectRequestsProps {
    projects: Project[] | null;
}

export function ProjectRequests({ projects }: ProjectRequestsProps) {
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleUpdateStatus = (id: string, status: 'approved' | 'rejected') => {
    if (!firestore) return;

    setLoading(prev => ({ ...prev, [id]: true }));
    const projectDocRef = doc(firestore, 'projects', id);
    const updateData = { status };

    updateDoc(projectDocRef, updateData)
      .then(() => {
        toast({
            title: `Project ${status}`,
            description: `The project has been ${status}.`
        });
      })
      .catch((serverError) => {
        const permissionError = new FirestorePermissionError({
          path: projectDocRef.path,
          operation: 'update',
          requestResourceData: updateData,
        });
        errorEmitter.emit('permission-error', permissionError);
        toast({
            title: 'Update Failed',
            description: 'Could not update the project status. Please try again.',
            variant: 'destructive',
        });
      })
      .finally(() => {
        setLoading(prev => ({ ...prev, [id]: false }));
      });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Submissions</CardTitle>
        <CardDescription>Review and approve or reject new project submissions.</CardDescription>
      </CardHeader>
      <CardContent>
        {(!projects || projects.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
                <p>No pending projects for review.</p>
            </div>
        )}
        <div className="space-y-4">
          {projects && projects.map(proj => (
            <div key={proj.id} className="border rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{proj.title}</p>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{proj.description}</p>
              </div>
              <div className="flex gap-2">
                <Button 
                    size="icon" 
                    variant="outline" 
                    className="text-green-500 hover:bg-green-500/10"
                    onClick={() => handleUpdateStatus(proj.id, 'approved')}
                    disabled={loading[proj.id]}
                >
                    {loading[proj.id] ? <Loader2 className="animate-spin" /> : <Check className="h-4 w-4" />}
                </Button>
                <Button 
                    size="icon" 
                    variant="outline" 
                    className="text-red-500 hover:bg-red-500/10"
                    onClick={() => handleUpdateStatus(proj.id, 'rejected')}
                    disabled={loading[proj.id]}
                >
                  {loading[proj.id] ? <Loader2 className="animate-spin" /> : <X className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
