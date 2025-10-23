
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface LabAccessRequest {
    id: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
}

const statusConfig = {
    pending: { label: 'Pending', icon: <Clock className="h-4 w-4" />, color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30' },
    approved: { label: 'Approved', icon: <CheckCircle className="h-4 w-4" />, color: 'bg-green-500/20 text-green-500 border-green-500/30' },
    rejected: { label: 'Rejected', icon: <XCircle className="h-4 w-4" />, color: 'bg-red-500/20 text-red-500 border-red-500/30' },
};


export function LabAccessStatus({ userId }: { userId: string }) {
    const firestore = useFirestore();
    
    const requestsQuery = useMemoFirebase(() => {
        if (!firestore || !userId) return null;
        return query(collection(firestore, 'labAccessRequests'), where('userId', '==', userId));
    }, [firestore, userId]);

    const { data: requests, isLoading } = useCollection<LabAccessRequest>(requestsQuery);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Lab Access Requests</CardTitle>
        <CardDescription>Track the status of your lab access requests here.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        )}
        {!isLoading && (!requests || requests.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <p>You have not made any lab access requests.</p>
          </div>
        )}
        {!isLoading && requests && requests.length > 0 && (
          <ul className="space-y-3">
            {requests.map((request) => (
              <li key={request.id} className="flex items-center justify-between rounded-md border p-4">
                <p className="font-semibold line-clamp-1">{request.reason}</p>
                 <Badge className={`flex items-center gap-2 ${statusConfig[request.status].color}`}>
                    {statusConfig[request.status].icon}
                    <span>{statusConfig[request.status].label}</span>
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
