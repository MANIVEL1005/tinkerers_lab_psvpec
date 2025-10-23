
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface User {
    id: string;
    name: string;
}

interface AssignTaskProps {
    users: User[] | null;
}

export function AssignTask({ users }: AssignTaskProps) {
  const [description, setDescription] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleSubmit = async () => {
    if (!firestore || !description || !selectedUser) {
        toast({
            title: "Incomplete Information",
            description: "Please select a user and provide a task description.",
            variant: "destructive"
        });
        return;
    }
    setIsLoading(true);
    const taskData = {
        description,
        assignedTo: selectedUser,
        status: 'pending'
    };

    addDoc(collection(firestore, 'tasks'), taskData)
      .then(() => {
        toast({
            title: "Task Assigned!",
            description: "The task has been assigned to the user."
        });
        setDescription('');
        setSelectedUser('');
      })
      .catch((serverError) => {
        const permissionError = new FirestorePermissionError({
          path: 'tasks',
          operation: 'create',
          requestResourceData: taskData,
        });
        errorEmitter.emit('permission-error', permissionError);
        toast({
            title: "Error",
            description: "Could not assign task. Please try again.",
            variant: "destructive"
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assign a Task</CardTitle>
        <CardDescription>Assign a new task to a specific user.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedUser} onValueChange={setSelectedUser}>
          <SelectTrigger>
            <SelectValue placeholder="Select a user..." />
          </SelectTrigger>
          <SelectContent>
            {users ? users.map(user => (
              <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
            )) : <SelectItem value="loading" disabled>Loading users...</SelectItem>}
          </SelectContent>
        </Select>

        <Textarea 
          placeholder="Enter task description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="min-h-[100px]"
        />

        <Button onClick={handleSubmit} disabled={isLoading || !description || !selectedUser}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Assign Task
        </Button>
      </CardContent>
    </Card>
  );
}
