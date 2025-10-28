'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile, signOut } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  year: z.string().min(1, 'Year is required'),
  collegeName: z.string().min(2, 'College name is required'),
  registrationNo: z.string().min(1, 'Registration number is required'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  terms: z.literal<boolean>(true, {
    errorMap: () => ({ message: "You must accept the terms and conditions" }),
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormValue = z.infer<typeof formSchema>;

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<RegisterFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: { 
        name: '', 
        year: '',
        collegeName: '',
        registrationNo: '',
        phoneNumber: '',
        email: '', 
        password: '', 
        confirmPassword: '', 
        terms: false 
    },
  });

  const onSubmit = async (data: RegisterFormValue) => {
    if (!firestore || !auth) {
        toast({ title: 'Error', description: 'Firebase not initialized', variant: 'destructive' });
        return;
    }

    setIsLoading(true);

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      try {
        // 2. Update Auth profile
        await updateProfile(user, { displayName: data.name });

        // 3. Create user profile in Firestore
        const userDocRef = doc(firestore, 'users', user.uid);
        const userProfile = {
            uid: user.uid,
            name: data.name,
            email: data.email,
            isVerified: false,
            role: 'user',
            year: data.year,
            collegeName: data.collegeName,
            registrationNo: data.registrationNo,
            phoneNumber: data.phoneNumber,
        };
        
        await setDoc(userDocRef, userProfile);
        
        // 4. Send verification email
        await sendEmailVerification(user);

        toast({
          title: 'Registration Successful!',
          description: 'Please check your email to verify your account before logging in.',
        });
        
        // Sign out the user until they verify their email
        await signOut(auth);
        
        router.push('/login');

      } catch (firestoreError) {
        // If Firestore or profile update fails, delete the created Auth user
        await user.delete();
        throw firestoreError;
      }
    } catch (error: any) {
      console.error(error);
      let description = 'An unexpected error occurred. Please try again.';
      if (error.code === 'auth/email-already-in-use') {
        description = 'This email is already registered. Please login instead.';
      }
       if (error instanceof FirestorePermissionError) {
        errorEmitter.emit('permission-error', error);
        description = "You don't have permission to create a user profile.";
      }
      toast({
        title: 'Registration Failed',
        description,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container flex min-h-screen items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create an Account</CardTitle>
          <CardDescription>Join the Tinkerers Hub community to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => ( <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="year" render={({ field }) => ( <FormItem><FormLabel>Year</FormLabel><FormControl><Input placeholder="e.g., 3rd Year" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="collegeName" render={({ field }) => ( <FormItem><FormLabel>College Name</FormLabel><FormControl><Input placeholder="e.g., Prince Shri Venkateshwara Padmavathy Engineering College" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="registrationNo" render={({ field }) => ( <FormItem><FormLabel>Registration No.</FormLabel><FormControl><Input placeholder="Your college registration number" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="phoneNumber" render={({ field }) => ( <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="Your phone number" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="password" render={({ field }) => ( <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="confirmPassword" render={({ field }) => ( <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem> )} />
              
              <FormField
                control={form.control}
                name="terms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Accept terms and conditions</FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Register
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Login here
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
