
'use client';

import { FileText, FlaskConical, Users, CheckCircle, XCircle, ListTodo, Bot, UserCheck } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProjectRequests } from './ProjectRequests';
import { LabRequests } from './LabRequests';
import { AssignTask } from './AssignTask';
import { TaskList } from './TaskList';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, Timestamp } from 'firebase/firestore';
import { useMemo, useCallback } from 'react';
import { subDays } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import type { UserProfile, Project, LabAccessRequest, Task } from '@/lib/types';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import { Loader2 } from 'lucide-react';

export function AdminDashboard() {
  const { isCheckingAdmin } = useAuthGuard({ requireAdmin: true });
  const firestore = useFirestore();

  const usersCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
  const projectsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'projects') : null, [firestore]);
  const labRequestsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'labAccessRequests') : null, [firestore]);
  const tasksCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'tasks') : null, [firestore]);

  const { data: usersData, isLoading: usersLoading, refetch: refetchUsers } = useCollection<UserProfile>(usersCollectionRef);
  const { data: projectsData, isLoading: projectsLoading, refetch: refetchProjects } = useCollection<Project>(projectsCollectionRef);
  const { data: labRequestsData, isLoading: labRequestsLoading, refetch: refetchLabRequests } = useCollection<LabAccessRequest>(labRequestsCollectionRef);
  const { data: tasksData, isLoading: tasksLoading, refetch: refetchTasks } = useCollection<Task>(tasksCollectionRef);
  
  const handleDataUpdate = useCallback(() => {
    refetchProjects();
    refetchLabRequests();
    refetchTasks();
  }, [refetchProjects, refetchLabRequests, refetchTasks]);


  const users = usersData ?? [];
  const projects = projectsData ?? [];
  const labRequests = labRequestsData ?? [];
  const tasks = tasksData ?? [];

  const usersMap = useMemo(() => {
    return new Map(users.map(user => [user.id, user]));
  }, [users]);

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
      const completedDate = t.completedAt instanceof Timestamp ? t.completedAt.toDate() : new Date(t.completedAt as string);
      return completedDate >= threeDaysAgo;
    });
  }, [tasks]);
  
  const completedTasksCount = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  
  const activeUsersCount = useMemo(() => users.filter(u => u.isVerified).length, [users]);
  const totalUsersCount = users.length;
  
  const isLoading = isCheckingAdmin || usersLoading || projectsLoading || labRequestsLoading || tasksLoading;

  if (isCheckingAdmin) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Verifying permissions...</p>
      </div>
    );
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
            <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Statistics View</h2>
            <p className="text-muted-foreground">Key metrics for the Tinkerers Hub.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Users" value={isLoading ? undefined : totalUsersCount} icon={<Users />} />
            <StatCard title="Active Users" value={isLoading ? undefined : activeUsersCount} icon={<UserCheck />} />
            <StatCard title="Pending Projects" value={isLoading ? undefined : pendingProjects.length} icon={<FileText />} />
            <StatCard title="Pending Lab Access" value={isLoading ? undefined : pendingLabRequests.length} icon={<FlaskConical />} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Approved Projects" value={isLoading ? undefined : approvedProjectsCount} icon={<CheckCircle className="text-green-500" />} />
            <StatCard title="Rejected Projects" value={isLoading ? undefined : rejectedProjectsCount} icon={<XCircle className="text-red-500" />} />
            <StatCard title="Approved Lab Access" value={isLoading ? undefined : approvedLabRequestsCount} icon={<CheckCircle className="text-green-500" />} />
            <StatCard title="Rejected Lab Access" value={isLoading ? undefined : rejectedLabRequestsCount} icon={<XCircle className="text-red-500" />} />
        </div>
         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Assigned Tasks" value={isLoading ? undefined : totalTasks} icon={<ListTodo />} />
            <StatCard title="Completed Tasks" value={isLoading ? undefined : completedTasksCount} icon={<CheckCircle className="text-green-500" />} />
        </div>
        
        <Separator />
        
        <div className="space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Decision Making</h2>
            <div className="grid gap-8 lg:grid-cols-2">
                <ProjectRequests projects={isLoading ? [] : pendingProjects} onUpdate={handleDataUpdate} />
                <LabRequests requests={isLoading ? [] : pendingLabRequests} usersMap={usersMap} onUpdate={handleDataUpdate} />
            </div>
        </div>

        <Separator />
            
        <div className="space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Assign Task</h2>
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 items-start">
              <AssignTask users={users} onTaskAssigned={handleDataUpdate} />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <TaskList title="Assigned Tasks" description="These tasks are currently in progress." tasks={isLoading ? [] : pendingTasks} usersMap={usersMap} />
              <TaskList title="Completed Tasks (Last 3 Days)" description="Tasks completed recently." tasks={isLoading ? [] : completedTasks} usersMap={usersMap} />
            </div>
        </div>
      </div>
    </div>
  );
}
