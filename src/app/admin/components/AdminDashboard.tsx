
'use client';

import { FileText, FlaskConical, Users, ThumbsUp, CheckCircle, XCircle, ListTodo, Presentation, Bot, UserCheck, UserX } from 'lucide-react';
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
  const adminEmail = 'abinamani123@gmail.com'; // Hardcoded admin email

  useEffect(() => {
    const checkAdmin = async () => {
      if (!isUserLoading) {
        if (user?.email === adminEmail) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
        setIsCheckingAdmin(false);
      }
    };
    checkAdmin();
  }, [user, firestore, isUserLoading]);

  // Firestore Queries
  const usersQuery = useMemoFirebase(() => isAdmin && firestore ? collection(firestore, 'users') : null, [isAdmin, firestore]);
  const projectsQuery = useMemoFirebase(() => isAdmin && firestore ? collection(firestore, 'projects') : null, [isAdmin, firestore]);
  const labRequestsQuery = useMemoFirebase(() => isAdmin && firestore ? collection(firestore, 'labAccessRequests') : null, [isAdmin, firestore]);
  const tasksQuery = useMemoFirebase(() => isAdmin && firestore ? collection(firestore, 'tasks') : null, [isAdmin, firestore]);

  const { data: usersData, isLoading: usersLoading } = useCollection(usersQuery);
  const { data: projectsData, isLoading: projectsLoading } = useCollection(projectsQuery);
  const { data: labRequestsData, isLoading: labRequestsLoading } = useCollection(labRequestsQuery);
  const { data: tasksData, isLoading: tasksLoading } = useCollection(tasksQuery);

  const users = useMemo(() => usersData ?? [], [usersData]);
  const projects = useMemo(() => projectsData ?? [], [projectsData]);
  const labRequests = useMemo(() => labRequestsData ?? [], [labRequestsData]);
  const tasks = useMemo(() => tasksData ?? [], [tasksData]);

  // Memoized calculations for stats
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
  
  const completedTasksCount = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  
  const activeUsersCount = useMemo(() => users.filter(u => u.isVerified).length, [users]);
  const totalUsersCount = users.length;
  
  const isLoading = isCheckingAdmin || (isAdmin && (usersLoading || projectsLoading || labRequestsLoading || tasksLoading));

  if (isCheckingAdmin) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Verifying permissions...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">You do not have permission to view this page.</p>
        </div>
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
          <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> User & Submission Management</h2>
          <p className="text-muted-foreground">Manage user submissions and internal tasks.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Users" value={isLoading ? undefined : totalUsersCount} icon={<Users />} />
          <StatCard title="Active Users" value={isLoading ? undefined : activeUsersCount} icon={<UserCheck />} />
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
            <TaskList title="Completed Tasks (Last 3 Days)" description="Tasks completed recently." tasks={isLoading ? [] : completedTasks} users={users ?? []} />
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

    