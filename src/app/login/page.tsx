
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type UserFormValue = z.infer<typeof formSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  const [resetEmail, setResetEmail] = useState('');
  const [isResetting, setIsResetting] = useState(false);


  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handlePasswordReset = async () => {
    if (!auth) {
      toast({ title: "Error", description: "Firebase not initialized.", variant: "destructive" });
      return;
    }
    if (!resetEmail) {
      toast({ title: "Email Required", description: "Please enter your email address.", variant: "destructive" });
      return;
    }
    setIsResetting(true);
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      toast({ title: "Password Reset Email Sent", description: "Check your inbox for a link to reset your password." });
    } catch (error: any) {
      console.error("Password reset error:", error);
      toast({ title: "Error", description: "Could not send password reset email. Please try again.", variant: "destructive" });
    } finally {
      setIsResetting(false);
    }
  };


  const onSubmit = async (data: UserFormValue) => {
    if (!auth) {
        toast({ title: "Error", description: "Firebase not initialized. Please try again.", variant: "destructive" });
        return;
    }
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      
       toast({
          title: 'Login Successful!',
          description: "You've been successfully logged in.",
       });
       router.push('/dashboard');
      
    } catch (error: any)
{
      console.error('Login error:', error);
      let description = 'An unexpected error occurred. Please try again.';
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        description = 'Incorrect credentials. Please try again.';
      } else if (error.code === 'auth/user-disabled') {
        description = 'Your account has been disabled.';
      } else if (error.code === 'auth/invalid-email') {
        description = 'Please enter a valid email address.';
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
  
  if (!isClient) {
    return null; // Render nothing on the server
  }

  return (
    <div className="container mx-auto flex h-full items-center justify-center px-4 py-12">
      {!user ? (
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription>
              Welcome back! Please enter your details to sign in.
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
                        <Input placeholder="you@example.com" {...field} />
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
                        <div className="flex items-center justify-between">
                            <FormLabel>Password</FormLabel>
                             <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="link" type="button" className="p-0 h-auto text-xs text-primary/80">
                                  Forgot password?
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Reset Password</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Enter your email address below and we&apos;ll send you a link to reset your password.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <Input 
                                  type="email" 
                                  placeholder="you@example.com" 
                                  value={resetEmail}
                                  onChange={(e) => setResetEmail(e.target.value)}
                                />
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={handlePasswordReset} disabled={isResetting}>
                                    {isResetting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Send Reset Link
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                        </div>
                      <FormControl>
                        <Input type="password" placeholder="********" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Login
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                      Don&apos;t have an account?{' '}
                      <Link
                      href="/register"
                      className="font-medium text-primary underline-offset-4 hover:underline"
                      >
                      Register
                      </Link>
                  </p>
              </form>
            </Form>
             <p className="mt-6 text-center text-xs text-muted-foreground">
              Are you an admin?{' '}
              <Link
                href="/admin/login"
                className="font-medium text-primary/80 underline-offset-4 hover:underline hover:text-primary"
              >
                Admin Login
              </Link>
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Redirecting to dashboard...</p>
        </div>
      )}
    </div>
  );
}
