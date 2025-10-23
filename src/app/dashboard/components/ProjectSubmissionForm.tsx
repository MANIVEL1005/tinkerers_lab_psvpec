
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';


const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
});

type ProjectFormValue = z.infer<typeof formSchema>;

export function ProjectSubmissionForm({ userId }: { userId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<ProjectFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', description: '' },
  });

  const onSubmit = async (data: ProjectFormValue) => {
    if (!firestore) return;
    setIsLoading(true);

    const projectData = {
        ...data,
        submittedBy: userId,
        status: 'pending',
    };

    addDoc(collection(firestore, 'projects'), projectData)
      .then(() => {
        toast({
          title: 'Submission Received!',
          description: 'Your project has been submitted for review.',
        });
        form.reset();
      })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
            path: 'projects',
            operation: 'create',
            requestResourceData: projectData,
        });
        errorEmitter.emit('permission-error', permissionError);
        toast({
          title: 'Submission Failed',
          description: 'An error occurred while submitting your project. Please try again.',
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
        <CardTitle>Submit a New Project</CardTitle>
        <CardDescription>Share your innovative ideas with the community. Once approved, it will be listed on the projects page.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Automated Home Gardening System" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your project in detail. What problem does it solve? What technologies does it use?"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit for Review
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
