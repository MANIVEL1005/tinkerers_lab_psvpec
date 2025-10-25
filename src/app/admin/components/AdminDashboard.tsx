
'use client';

import { FileText, FlaskConical, Users, ThumbsUp, CheckCircle, XCircle, ListTodo, Presentation, Bot } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProjectRequests } from './ProjectRequests';
import { LabRequests } from './LabRequests';
import { AssignTask } from './AssignTask';
import { TaskList } from './TaskList';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, where, Timestamp } from 'firebase/firestore';
import { useMemo, useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { subDays } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { ShowcaseProjectManager } from './ShowcaseProjectManager';
import { ShowcaseWorkshopManager } from './ShowcaseWorkshopManager';

export function AdminDashboard() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

  useEffect(() => {
    const checkAdmin = async () => {
      // Don't check until firebase user object is loaded
      if (isUserLoading || !firestore) return;

      if (user) {
        try {
          if (user.email === 'abinamani123@gmail.com') {
            setIsAdmin(true);
          } else {
            const userDocRef = doc(firestore, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists() && userDoc.data().role === 'admin') {
              setIsAdmin(true);
            } else {
              setIsAdmin(false);
            }
          }
        } catch (error) {
          console.error("Error checking admin status:", error);
          setIsAdmin(false);
        } finally {
            setIsCheckingAdmin(false);
        }
      } else {
         // If there's no user and we're not loading, they are not an admin.
         setIsAdmin(false);
         setIsCheckingAdmin(false);
      }
    };
    checkAdmin();
  }, [user, firestore, isUserLoading]);

  // Queries now depend on isCheckingAdmin as well. They will only run when we are sure about the admin status.
  const usersQuery = useMemoFirebase(() => {
    if (isCheckingAdmin || !isAdmin || !firestore) return null;
    return collection(firestore, 'users');
  }, [firestore, isAdmin, isCheckingAdmin]);

  const projectsQuery = useMemoFirebase(() => {
    if (isCheckingAdmin || !isAdmin || !firestore) return null;
    return collection(firestore, 'projects');
  }, [firestore, isAdmin, isCheckingAdmin]);

  const labRequestsQuery = useMemoFirebase(() => {
    if (isCheckingAdmin || !isAdmin || !firestore) return null;
    return collection(firestore, 'labAccessRequests');
  }, [firestore, isAdmin, isCheckingAdmin]);
  
  const tasksQuery = useMemoFirebase(() => {
    if (isCheckingAdmin || !isAdmin || !firestore) return null;
    return collection(firestore, 'tasks');
  }, [firestore, isAdmin, isCheckingAdmin]);

  const { data: usersData, isLoading: usersLoading, error: usersError } = useCollection(usersQuery);
  const { data: projectsData, isLoading: projectsLoading, error: projectsError } = useCollection(projectsQuery);
  const { data: labRequestsData, isLoading: labRequestsLoading, error: labRequestsError } = useCollection(labRequestsQuery);
  const { data: tasksData, isLoading: tasksLoading, error: tasksError } = useCollection(tasksQuery);

  const users = useMemo(() => usersData ?? [], [usersData]);
  const projects = useMemo(() => projectsData ?? [], [projectsData]);
  const labRequests = useMemo(() => labRequestsData ?? [], [labRequestsData]);
  const tasks = useMemo(() => tasksData ?? [], [tasksData]);

  const pendingProjects = useMemo(() => projects.filter(p => p.status === 'pending'), [projects]);
  const approvedProjectsCount = useMemo(() => projects.filter(p => p.status === 'approved').length, [projects]);
  const rejectedProjectsCount = useMemo(() => projects.filter(p => p.status === 'rejected').length, [projects]);

  const pendingLabRequests = useMemo(() => labRequests.filter(r => r.status === 'pending'), [labRequests]);
  const approvedLabRequestsCount = useMemo(() => labRequests.filter(r => r.status === 'approved').length, [labRequests]);
  const rejectedLabRequestsCount = useMemo(() => labRequests.filter(r => r.status === 'rejected').length, [labRequests]);
  
  const pendingTasks = useMemo(() => tasks.filter(t => t.status === 'pending'), [tasks]);
  const completedTasks = useMemo(() => {
    const threeDaysAgo = subDays(new Date(), 3);
    return tasks.filter(t => {
        if (t.status !== 'completed' || !t.completedAt) return false;
        const completedDate = t.completedAt instanceof Timestamp ? t.completedAt.toDate() : new Date(t.completedAt);
        return completedDate >= threeDaysAgo;
    });
  }, [tasks]);

  const completedTasksCount = completedTasks.length;
  const totalTasks = tasks.length;

  const activeUsersCount = useMemo(() => users.filter(u => u.isVerified).length, [users]);
  const totalUsersCount = users.length;
  
  const anyError = usersError || projectsError || labRequestsError || tasksError;
  // The main loading state now correctly waits for the admin check to finish.
  const isLoading = isCheckingAdmin || (isAdmin && (usersLoading || projectsLoading || labRequestsLoading || tasksLoading));


  if (isCheckingAdmin) {
     return (
       <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Verifying permissions...</p>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return (
       <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">You do not have permission to view this page.</p>
        </div>
      </div>
    )
  }
  
  if (anyError) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Something went wrong</h1>
          <p className="text-muted-foreground">There was an error loading the dashboard data. It's likely a permission issue. Please check the security rules.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Oversee and manage all hub activities.</p>
      </div>

       <Separator />

      <div className="space-y-8">
        <div className="space-y-2">
            <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> User & Submission Management</h2>
            <p className="text-muted-foreground">Manage user submissions and internal tasks.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <StatCard title="Total Users" value={isLoading ? undefined : totalUsersCount} icon={<Users />} />
            <StatCard title="Active Users" value={isLoading ? undefined : activeUsersCount} icon={<ThumbsUp />} />
            <StatCard title="Pending Projects" value={isLoading ? undefined : pendingProjects.length} icon={<FileText />} />
            <StatCard title="Pending Lab Access" value={isLoading ? undefined : pendingLabRequests.length} icon={<FlaskConical />} />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-8">
                <ProjectRequests projects={isLoading ? [] : pendingProjects} />
                <div className="grid gap-4 grid-cols-2">
                    <StatCard title="Approved Projects" value={isLoading ? undefined : approvedProjectsCount} icon={<CheckCircle className="text-green-500" />} />
                    <StatCard title="Rejected Projects" value={isLoading ? undefined : rejectedProjectsCount} icon={<XCircle className="text-red-500"/>} />
                </div>
            </div>
            <div className="space-y-8">
                <LabRequests requests={isLoading ? [] : pendingLabRequests} users={users ?? []} />
                <div className="grid gap-4 grid-cols-2">
                    <StatCard title="Approved Lab Access" value={isLoading ? undefined : approvedLabRequestsCount} icon={<CheckCircle className="text-green-500" />} />
                    <StatCard title="Rejected Lab Access" value={isLoading ? undefined : rejectedLabRequestsCount} icon={<XCircle className="text-red-500" />} />
                </div>
            </div>
        </div>
            
        <div className="space-y-8">
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 items-start">
            <AssignTask users={users ?? []} />
            <div className="grid gap-4 grid-cols-2 h-fit">
                <StatCard title="Assigned Tasks" value={isLoading ? undefined : totalTasks} icon={<ListTodo />} />
                <StatCard title="Completed Tasks" value={isLoading ? undefined : completedTasksCount} icon={<CheckCircle className="text-green-500"/>} />
            </div>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
            <TaskList title="Assigned Tasks" description="These tasks are currently in progress." tasks={isLoading ? [] : pendingTasks} users={users ?? []} />
            <TaskList title="Completed Tasks" description="These tasks have been marked as completed by users." tasks={isLoading ? [] : completedTasks} users={users ?? []} />
            </div>
        </div>
      </div>
      
       <Separator />

       <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold flex items-center gap-2"><Presentation /> Website Content Management</h2>
                <p className="text-muted-foreground">Manage the public-facing projects and workshops on the website.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-1">
                <ShowcaseProjectManager />
            </div>

            <div className="grid gap-8 lg:grid-cols-1">
                <ShowcaseWorkshopManager />
            </div>
       </div>


    </div>
  );
}

    