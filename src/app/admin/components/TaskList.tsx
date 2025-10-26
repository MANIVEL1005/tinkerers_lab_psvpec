
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CheckCircle, ListTodo } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Timestamp } from 'firebase/firestore';
import { format } from 'date-fns';

interface Task {
    id: string;
    description: string;
    assignedTo: string;
    status: 'pending' | 'completed';
    completedAt?: Timestamp | Date | string;
}

interface User {
    id: string;
    name: string;
    email?: string;
}

interface TaskListProps {
    title: string;
    description: string;
    tasks: Task[] | null;
    users: User[] | null;
}

const statusConfig = {
    pending: { label: 'Pending', icon: <ListTodo className="h-4 w-4" />, color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30' },
    completed: { label: 'Completed', icon: <CheckCircle className="h-4 w-4" />, color: 'bg-green-500/20 text-green-500 border-green-500/30' },
};

export function TaskList({ title, description, tasks, users }: TaskListProps) {

  const getUserForTask = (userId: string) => {
    return users?.find(user => user.id === userId);
  }

  const getFormattedDate = (date: Task['completedAt']) => {
    if (!date) return '';
    const d = date instanceof Timestamp ? date.toDate() : new Date(date);
    return format(d, 'PP'); // e.g., "Sep 28, 2023"
  }

  const isLoading = !tasks || !users;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && (
            <>
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </>
        )}
        {!isLoading && tasks.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No tasks in this category.</p>
          </div>
        )}
        {!isLoading && tasks.map(task => {
          const user = getUserForTask(task.assignedTo);
          const completedDate = getFormattedDate(task.completedAt);
          return (
            <div key={task.id} className="border rounded-lg p-4 flex items-start justify-between gap-4">
              <div className="flex-grow">
                <p className="font-medium">{task.description}</p>
                 {user && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={`https://avatar.vercel.sh/${user.id}`} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{user.name}</span>
                    {task.status === 'completed' && completedDate && (
                        <>
                            <span className="mx-1">·</span>
                            <span>Completed on {completedDate}</span>
                        </>
                    )}
                  </div>
                )}
              </div>
              <Badge className={`flex-shrink-0 flex items-center gap-2 ${statusConfig[task.status].color}`}>
                {statusConfig[task.status].icon}
                <span>{statusConfig[task.status].label}</span>
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

    