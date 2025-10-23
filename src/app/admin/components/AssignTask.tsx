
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
import { sendTaskEmail } from '@/ai/flows/send-task-email';

interface User {
    id: string;
    name: string;
    email: string;
}

interface AssignTaskProps {
    users: User[] | null;
}

export function AssignTask({ users }: AssignTaskProps) {
  const [description, setDescription] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleSubmit = async () => {
    const selectedUser = users?.find(u => u.id === selectedUserId);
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
        assignedTo: selectedUser.id,
        status: 'pending'
    };

    const tasksCollectionRef = collection(firestore, 'tasks');

    addDoc(tasksCollectionRef, taskData)
        .then(async () => {
            toast({
                title: "Task Assigned!",
                description: "The task has been assigned to the user."
            });

            // Send email notification
            try {
              await sendTaskEmail({
                  email: selectedUser.email,
                  taskDescription: description,
              });

              toast({
                  title: "Email Sent!",
                  description: `An email notification has been sent to ${selectedUser.name}.`
              });
            } catch (emailError) {
              console.error("Failed to send email:", emailError);
              toast({
                title: "Email Failed",
                description: "Task was assigned, but the email notification could not be sent.",
                variant: "destructive",
              });
            }

            setDescription('');
            setSelectedUserId('');
        })
        .catch(serverError => {
            const permissionError = new FirestorePermissionError({
                path: tasksCollectionRef.path,
                operation: 'create',
                requestResourceData: taskData,
            });
            errorEmitter.emit('permission-error', permissionError);
             toast({
                title: 'Assignment Failed',
                description: 'Could not assign task. Please check permissions.',
                variant: 'destructive',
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
        <CardDescription>Assign a new task to a specific user. They will be notified via email.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedUserId} onValueChange={setSelectedUserId}>
          <SelectTrigger>
            <SelectValue placeholder="Select a user..." />
          </SelectTrigger>
          <SelectContent>
            {users ? users.map(user => (
              <SelectItem key={user.id} value={user.id}>{user.name} ({user.email})</SelectItem>
            )) : <SelectItem value="loading" disabled>Loading users...</SelectItem>}
          </SelectContent>
        </Select>

        <Textarea 
          placeholder="Enter task description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="min-h-[100px]"
        />

        <Button onClick={handleSubmit} disabled={isLoading || !description || !selectedUserId}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Assign Task & Notify
        </Button>
      </CardContent>
    </Card>
  );
}
