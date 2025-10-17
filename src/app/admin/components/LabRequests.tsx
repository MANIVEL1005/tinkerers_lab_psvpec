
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

interface Request {
    id: string;
    userId: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
}

interface LabRequestsProps {
    requests: Request[] | null;
}

export function LabRequests({ requests }: LabRequestsProps) {
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleUpdateStatus = (id: string, status: 'approved' | 'rejected') => {
    if (!firestore) return;

    setLoading(prev => ({...prev, [id]: true}));
    const requestDocRef = doc(firestore, 'labAccessRequests', id);
    const updateData = { status };
    
    updateDoc(requestDocRef, updateData)
        .then(() => {
            toast({
                title: `Request ${status}`,
                description: `The lab access request has been ${status}.`
            });
        })
        .catch(serverError => {
            const permissionError = new FirestorePermissionError({
                path: requestDocRef.path,
                operation: 'update',
                requestResourceData: updateData,
            });
            errorEmitter.emit('permission-error', permissionError);
            toast({
                title: 'Update Failed',
                description: 'Could not update the request status. Please try again.',
                variant: 'destructive',
            });
        })
        .finally(() => {
            setLoading(prev => ({...prev, [id]: false}));
        });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lab Access Requests</CardTitle>
        <CardDescription>Review and respond to lab access requests from users.</CardDescription>
      </CardHeader>
      <CardContent>
        {(!requests || requests.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No pending lab access requests.</p>
          </div>
        )}
        <div className="space-y-4">
            {requests && requests.map(req => (
                <div key={req.id} className="border rounded-lg p-4 flex items-center justify-between">
                    <div>
                        <p className="font-semibold">User: {req.userId.substring(0,6)}...</p>
                        <p className="text-sm text-muted-foreground mt-1">{req.reason}</p>
                    </div>
                    <div className="flex gap-2">
                        <Button 
                            size="icon" 
                            variant="outline" 
                            className="text-green-500 hover:bg-green-500/10"
                            onClick={() => handleUpdateStatus(req.id, 'approved')}
                            disabled={loading[req.id]}
                        >
                           {loading[req.id] ? <Loader2 className="animate-spin" /> : <Check className="h-4 w-4" />}
                        </Button>
                        <Button 
                            size="icon" 
                            variant="outline" 
                            className="text-red-500 hover:bg-red-500/10"
                            onClick={() => handleUpdateStatus(req.id, 'rejected')}
                             disabled={loading[req.id]}
                        >
                            {loading[req.id] ? <Loader2 className="animate-spin" /> : <X className="h-4 w-4" />}
                        </Button>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
