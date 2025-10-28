
'use client';

import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { UserProfile } from '@/lib/types';

export function ProfileCard({ userId }: { userId: string }) {
  const firestore = useFirestore();
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !userId) return null;
    return doc(firestore, 'users', userId);
  }, [firestore, userId]);
  
  const { data: userProfile, isLoading } = useDoc<UserProfile>(userDocRef);

  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
            </CardContent>
        </Card>
    )
  }

  if (!userProfile) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Profile Not Found</CardTitle>
                <CardDescription>We couldn't find your profile information.</CardDescription>
            </CardHeader>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Profile</CardTitle>
        <CardDescription>Your personal information. Contact an admin to update.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Name</p>
                <p>{userProfile.name}</p>
            </div>
            <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Email</p>
                <p>{userProfile.email}</p>
            </div>
            <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Year</p>
                <p>{userProfile.year || 'N/A'}</p>
            </div>
             <div className="space-y-1">
                <p className="font-medium text-muted-foreground">College Name</p>
                <p>{userProfile.collegeName || 'N/A'}</p>
            </div>
             <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Registration No.</p>
                <p>{userProfile.registrationNo || 'N/A'}</p>
            </div>
             <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Phone Number</p>
                <p>{userProfile.phoneNumber || 'N/A'}</p>
            </div>
            <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Role</p>
                <p className="capitalize">{userProfile.role}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
