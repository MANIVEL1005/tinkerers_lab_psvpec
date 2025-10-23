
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
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type UserFormValue = z.infer<typeof formSchema>;

export default function AdminLoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingUser, setIsCheckingUser] = useState(true);
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    const checkAdminAndRedirect = async () => {
      if (user && firestore) {
        // 1. Check custom claims first.
        let userIsAdmin = false;
        try {
          const idTokenResult = await user.getIdTokenResult();
          if (idTokenResult.claims.admin === true) {
            userIsAdmin = true;
          }
        } catch (error) {
          console.error("Error getting ID token result:", error);
        }
        
        // 2. Fallback to firestore role
        if (!userIsAdmin) {
            const userDocRef = doc(firestore, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists() && userDoc.data().role === 'admin') {
                userIsAdmin = true;
            }
        }

        if (userIsAdmin) {
          router.push('/admin');
        } else {
          // If the user is logged in but not an admin, sign them out from this context
          if (auth) {
            await auth.signOut();
          }
          setIsCheckingUser(false);
        }
      } else if (!isUserLoading) {
         setIsCheckingUser(false);
      }
    };
    if(!isUserLoading) {
      checkAdminAndRedirect();
    }
  }, [user, isUserLoading, firestore, router, auth]);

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
       // 1. Check custom claims first.
      try {
        const idTokenResult = await loggedInUser.getIdTokenResult();
        if (idTokenResult.claims.admin === true) {
          userIsAdmin = true;
        }
      } catch (error) {
         console.error("Error getting ID token result during login:", error);
      }

      // 2. Fallback to firestore role
      if (!userIsAdmin) {
        const userDocRef = doc(firestore, "users", loggedInUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().role === 'admin') {
            userIsAdmin = true;
        }
      }

      if (userIsAdmin) {
        toast({
          title: 'Admin Login Successful!',
          description: "Welcome back, administrator.",
        });
        router.push('/admin');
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
      if (error.code === 'auth/invalid-credential') {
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
