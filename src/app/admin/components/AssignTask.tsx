
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { sendTaskEmail } from '@/ai/flows/send-task-email';
import { useFirestore } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';


interface AssignTaskProps {
    users: UserProfile[] | null;
    onTaskAssigned: () => void;
}

export function AssignTask({ users, onTaskAssigned }: AssignTaskProps) {
  const [description, setDescription] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleSubmit = async () => {
    const selectedUser = users?.find(u => u.id === selectedUserId);
    if (!description || !selectedUser || !firestore) {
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

    try {
        await addDoc(collection(firestore, 'tasks'), taskData);

        toast({
            title: "Task Assigned!",
            description: "The task has been successfully assigned to the user."
        });

        onTaskAssigned();

        // Send email after task is successfully assigned
        sendTaskEmail({
            email: selectedUser.email,
            taskDescription: description,
        }).then(() => {
            toast({
                title: "Email Sent!",
                description: `An email notification has been sent to ${selectedUser.name}.`
            });
        }).catch((emailError) => {
            console.error("Failed to send email:", emailError);
            toast({
              title: "Email Failed",
              description: "Task was assigned, but the email notification could not be sent.",
              variant: "destructive",
            });
        });

        setDescription('');
        setSelectedUserId('');

    } catch (error) {
        console.error("Error assigning task: ", error);
        toast({
            title: "Assignment Failed",
            description: "Could not assign the task. Please try again.",
            variant: "destructive"
        });
    }

    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assign a Task</CardTitle>
        <CardDescription>Assign a new task to a specific user. They will be notified via email.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedUserId} onValueChange={setSelectedUserId} disabled={!users || users.length === 0}>
          <SelectTrigger>
            <SelectValue placeholder="Select a user..." />
          </SelectTrigger>
          <SelectContent>
            {users && users.length > 0 ? users.map(user => (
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
