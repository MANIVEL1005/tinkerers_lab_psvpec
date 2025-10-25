
'use client';

import { useState, useEffect, Suspense } from 'react';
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
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type UserFormValue = z.infer<typeof formSchema>;

function AdminLoginComponent() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  
  const [isCheckingUser, setIsCheckingUser] = useState(true);

  useEffect(() => {
    const checkAdminAndRedirect = async () => {
      if (isUserLoading || !firestore || !auth) {
        return; 
      }

      if (!user) {
        setIsCheckingUser(false);
        return;
      }

      // Check if the user is the owner
      if (user.email === 'abinamani123@gmail.com') {
        const from = searchParams.get('from') || '/admin';
        router.push(from);
        return; // Redirect immediately
      }

      // If not the owner, check the 'role' field
      let userIsAdmin = false;
      try {
        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().role === 'admin') {
          userIsAdmin = true;
        }
      } catch (error) {
        console.error("Error checking admin status:", error);
      }

      if (userIsAdmin) {
        const from = searchParams.get('from') || '/admin';
        router.push(from);
      } else {
        // If user is logged in but not an admin, sign them out from the admin login page
        await auth.signOut();
        setIsCheckingUser(false);
      }
    };

    checkAdminAndRedirect();
  }, [user, isUserLoading, firestore, auth, router, searchParams]);


  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: UserFormValue) => {
    if (!auth || !firestore) {
      toast({ title: "Error", description: "Firebase not initialized. Please try again.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
      const loggedInUser = userCredential.user;
      
      let userIsAdmin = false;
      // Check if the user is the owner
      if (loggedInUser.email === 'abinamani123@gmail.com') {
        userIsAdmin = true;
      } else {
        // If not the owner, check the 'role' field
        try {
          const userDocRef = doc(firestore, "users", loggedInUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists() && userDoc.data().role === 'admin') {
              userIsAdmin = true;
          }
        } catch (error) {
            console.error("Error checking admin doc during login:", error);
        }
      }

      if (userIsAdmin) {
        toast({
          title: 'Admin Login Successful!',
          description: "Welcome back, administrator.",
        });
        const from = searchParams.get('from') || '/admin';
        router.push(from);
      } else {
        await auth.signOut();
        toast({
          title: 'Login Failed',
          description: 'You do not have administrative privileges.',
          variant: 'destructive',
        });
      }
      
    } catch (error: any) {
      console.error('Admin login error:', error);
      let description = 'An unexpected error occurred. Please try again.';
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        description = 'Invalid email or password. Please try again.';
      }
      toast({
        title: 'Login Failed',
        description,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading || isCheckingUser) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto flex h-full items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">Admin Login</CardTitle>
            <CardDescription>
              Please enter your administrator credentials.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Login as Admin
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
    }>
      <AdminLoginComponent />
    </Suspense>
  )
}
