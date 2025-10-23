
'use client';

import { FileText, FlaskConical, Users, ThumbsUp, CheckCircle, XCircle, ListTodo } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProjectRequests } from './ProjectRequests';
import { LabRequests } from './LabRequests';
import { AssignTask } from './AssignTask';
import { TaskList } from './TaskList';
import { useFirestore, useCollection, useMemoFirebase, useUser, useDoc } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

export function AdminDashboard() {
  const firestore = useFirestore();
  const { user } = useUser();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  
  const { data: userProfile } = useDoc(userDocRef);
  const isAdmin = userProfile?.role === 'admin';
  
  // Only query for users if the user is confirmed to be an admin
  const usersQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return collection(firestore, 'users');
  }, [firestore, isAdmin]);

  const projectsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'projects') : null, [firestore]);
  const labRequestsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'labAccessRequests') : null, [firestore]);
  const tasksQuery = useMemoFirebase(() => firestore ? collection(firestore, 'tasks') : null, [firestore]);

  const { data: users, isLoading: usersLoading } = useCollection(usersQuery);
  const { data: projects } = useCollection(projectsQuery);
  const { data: labRequests } = useCollection(labRequestsQuery);
  const { data: tasks } = useCollection(tasksQuery);

  const projectCounts = {
    pending: projects?.filter(p => p.status === 'pending').length ?? 0,
    approved: projects?.filter(p => p.status === 'approved').length ?? 0,
    rejected: projects?.filter(p => p.status === 'rejected').length ?? 0,
  };

  const labRequestCounts = {
    pending: labRequests?.filter(r => r.status === 'pending').length ?? 0,
    approved: labRequests?.filter(r => r.status === 'approved').length ?? 0,
    rejected: labRequests?.filter(r => r.status === 'rejected').length ?? 0,
  };
  
  const taskCounts = {
      pending: tasks?.filter(t => t.status === 'pending').length ?? 0,
      completed: tasks?.filter(t => t.status === 'completed').length ?? 0,
  };

  const totalTasks = (tasks?.length ?? 0);
  const pendingTasks = tasks?.filter(t => t.status === 'pending') ?? [];
  const completedTasks = tasks?.filter(t => t.status === 'completed') ?? [];

  const activeUsersCount = users?.filter(u => u.isVerified).length ?? 0;
  const totalUsersCount = users?.length ?? 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Oversee and manage all hub activities.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <StatCard title="Total Users" value={usersLoading ? '...' : totalUsersCount} icon={<Users />} />
        <StatCard title="Active Users" value={usersLoading ? '...' : activeUsersCount} icon={<ThumbsUp />} />
        <StatCard title="Pending Projects" value={projectCounts.pending} icon={<FileText />} />
        <StatCard title="Pending Lab Access" value={labRequestCounts.pending} icon={<FlaskConical />} />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-8">
            <ProjectRequests projects={projects?.filter(p => p.status === 'pending')} />
            <div className="grid gap-4 grid-cols-2">
                <StatCard title="Approved Projects" value={projectCounts.approved} icon={<CheckCircle className="text-green-500" />} />
                <StatCard title="Rejected Projects" value={projectCounts.rejected} icon={<XCircle className="text-red-500"/>} />
            </div>
        </div>
        <div className="space-y-8">
            <LabRequests requests={labRequests?.filter(r => r.status === 'pending')} />
            <div className="grid gap-4 grid-cols-2">
                <StatCard title="Approved Lab Access" value={labRequestCounts.approved} icon={<CheckCircle className="text-green-500" />} />
                <StatCard title="Rejected Lab Access" value={labRequestCounts.rejected} icon={<XCircle className="text-red-500" />} />
            </div>
        </div>
      </div>
        
      <div className="space-y-8">
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 items-start">
          <AssignTask users={users} />
          <div className="grid gap-4 grid-cols-2 h-fit">
              <StatCard title="Assigned Tasks" value={totalTasks} icon={<ListTodo />} />
              <StatCard title="Completed Tasks" value={taskCounts.completed} icon={<CheckCircle className="text-green-500"/>} />
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <TaskList title="Assigned Tasks" description="These tasks are currently in progress." tasks={pendingTasks} users={users} />
          <TaskList title="Completed Tasks" description="These tasks have been marked as completed by users." tasks={completedTasks} users={users} />
        </div>
      </div>

    </div>
  );
}
