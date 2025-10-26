'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

const ADMIN_KEY = "psvpec@2026";

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  adminKey: z.string().refine(key => key === ADMIN_KEY, {
    message: "Invalid Admin Key. Please contact the super admin.",
  }),
});

type AdminFormValue = z.infer<typeof formSchema>;

export default function AdminRegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<AdminFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      adminKey: '',
    },
  });

  const onSubmit = async (data: AdminFormValue) => {
    if (!auth || !firestore) {
      toast({ title: "Error", description: "Firebase not initialized. Please try again.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;
      
      // 2. Prepare user data for Firestore
      const userData = {
        name: data.name,
        email: data.email,
        department: 'Administration',
        year: 0,
        college: 'PSVPEC',
        isVerified: false,
        role: 'admin', // Assign admin role
        phoneNumber: '',
        registrationNumber: '',
      };
      
      const userDocRef = doc(firestore, 'users', user.uid);

      // 3. Create user profile in Firestore
      await setDoc(userDocRef, userData);

      // 4. Send verification email
      await sendEmailVerification(user, {
        url: `${window.location.origin}/admin/login`,
      });

      toast({
        title: 'Admin Registration Successful!',
        description: 'A verification email has been sent. Please check your inbox to activate your admin account.',
      });
      setIsSuccess(true);

    } catch (error: any) {
      console.error('Admin Registration error:', error);
      let description = 'An unexpected error occurred. Please try again.';
      
      if (error.code === 'auth/email-already-in-use') {
        description = 'This email is already registered. Please login instead.';
      } else if (error.code === 'permission-denied') {
        description = "You do not have permission to create this user profile. Please check the security rules.";
        const permissionError = new FirestorePermissionError({
            path: `users/${auth.currentUser?.uid || 'unknown'}`,
            operation: 'create',
            requestResourceData: {email: data.email, role: 'admin'},
        });
        errorEmitter.emit('permission-error', permissionError);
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

  if (!isClient) {
    return null;
  }

  if (isSuccess) {
    return (
      <div className="container mx-auto flex h-full items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Registration Successful</CardTitle>
            <CardDescription>
              We've sent a verification link to your email address. Please click the link to activate
              your admin account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground">
              After verifying, you can log in to the admin dashboard.
            </p>
            <Button asChild className="mt-4 w-full">
              <Link href="/admin/login">Go to Admin Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="mx-auto w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Admin Registration</CardTitle>
          <CardDescription>
            Create a new administrative account with a valid admin key.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Admin Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="admin@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="********" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="adminKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Admin Key</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Enter the secret key" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Register as Admin
              </Button>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an admin account?{' '}
                    <Link
                    href="/admin/login"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                    Login
                    </Link>
                </p>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
