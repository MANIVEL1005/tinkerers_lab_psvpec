'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ListTodo } from 'lucide-react';

interface Task {
    id: string;
    description: string;
    status: 'pending' | 'completed';
}

const statusConfig = {
    pending: { label: 'Pending', icon: <ListTodo className="h-4 w-4" />, color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30' },
    completed: { label: 'Completed', icon: <CheckCircle className="h-4 w-4" />, color: 'bg-green-500/20 text-green-500 border-green-500/30' },
};

export function AssignedTasks({ userId }: { userId: string }) {
    const firestore = useFirestore();
    const { toast } = useToast();

    const tasksQuery = useMemoFirebase(() => {
        if (!firestore || !userId) return null;
        return query(collection(firestore, 'tasks'), where('assignedTo', '==', userId));
    }, [firestore, userId]);

    const { data: tasks, isLoading } = useCollection<Task>(tasksQuery);

    const handleStatusChange = (taskId: string, currentStatus: 'pending' | 'completed') => {
        if (!firestore) return;

        const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
        const taskDocRef = doc(firestore, 'tasks', taskId);
        
        const updateData: { status: string; completedAt?: any } = { status: newStatus };
        if (newStatus === 'completed') {
            updateData.completedAt = serverTimestamp();
        }

        updateDoc(taskDocRef, updateData)
            .then(() => {
                toast({
                    title: "Task Status Updated",
                    description: `Task marked as ${newStatus}.`,
                });
            })
            .catch(serverError => {
                const permissionError = new FirestorePermissionError({
                    path: taskDocRef.path,
                    operation: 'update',
                    requestResourceData: updateData,
                });
                errorEmitter.emit('permission-error', permissionError);
                toast({
                    title: "Update Failed",
                    description: "Could not update the task status. Please try again.",
                    variant: "destructive",
                });
            });
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Tasks</CardTitle>
        <CardDescription>Here are the tasks assigned to you by an admin. Mark them as completed when you are done.</CardDescription>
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
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between rounded-md border p-4">
                <Label htmlFor={`task-switch-${task.id}`} className={`flex-grow pr-4 ${task.status === 'completed' ? 'text-muted-foreground line-through' : ''}`}>
                    {task.description}
                </Label>
                <div className="flex items-center space-x-4">
                    <Switch
                        id={`task-switch-${task.id}`}
                        checked={task.status === 'completed'}
                        onCheckedChange={() => handleStatusChange(task.id, task.status)}
                        aria-label={`Mark task as ${task.status === 'pending' ? 'completed' : 'pending'}`}
                    />
                     <Badge className={`flex items-center gap-2 ${statusConfig[task.status].color}`}>
                        {statusConfig[task.status].icon}
                        <span>{statusConfig[task.status].label}</span>
                    </Badge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
