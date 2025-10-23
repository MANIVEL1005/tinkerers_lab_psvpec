
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const formSchema = z.object({
  reason: z.string().min(20, 'Please provide a detailed reason (at least 20 characters)'),
});

type LabAccessFormValue = z.infer<typeof formSchema>;

export function LabAccessForm({ userId }: { userId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<LabAccessFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: { reason: '' },
  });

  const onSubmit = (data: LabAccessFormValue) => {
    if (!firestore) return;
    setIsLoading(true);

    const requestData = {
        ...data,
        userId,
        status: 'pending',
    };
    
    addDoc(collection(firestore, 'labAccessRequests'), requestData)
      .then(() => {
        toast({
            title: 'Request Sent!',
            description: 'Your request for lab access has been submitted.',
        });
        form.reset();
      })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
            path: 'labAccessRequests',
            operation: 'create',
            requestResourceData: requestData,
        });
        errorEmitter.emit('permission-error', permissionError);
        toast({
            title: 'Submission Failed',
            description: 'An error occurred while submitting your request. Please try again.',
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
        <CardTitle>Request Lab Access</CardTitle>
        <CardDescription>Need to use the lab for your project? Fill out the form below. Access is granted on a case-by-case basis.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reason for Access</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Explain why you need lab access. Mention the project you'll be working on, the equipment you need, and the expected duration."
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
              Submit Request
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
