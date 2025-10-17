
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

interface Task {
    description: string;
    status: 'pending' | 'completed';
}

export function AssignedTasks({ userId }: { userId: string }) {
    const firestore = useFirestore();
    const tasksQuery = useMemoFirebase(() => {
        if (!firestore || !userId) return null;
        return query(collection(firestore, 'tasks'), where('assignedTo', '==', userId));
    }, [firestore, userId]);

    const { data: tasks, isLoading } = useCollection<Task>(tasksQuery);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Tasks</CardTitle>
        <CardDescription>Here are the tasks assigned to you by an admin. Keep up the great work!</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
        )}
        {!isLoading && (!tasks || tasks.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <p>You have no tasks assigned.</p>
          </div>
        )}
        {!isLoading && tasks && tasks.length > 0 && (
          <ul className="space-y-3">
            {tasks.map((task, index) => (
              <li key={index} className="flex items-center justify-between rounded-md border p-4">
                <p className={task.status === 'completed' ? 'text-muted-foreground line-through' : ''}>
                    {task.description}
                </p>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${task.status === 'completed' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                    {task.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
