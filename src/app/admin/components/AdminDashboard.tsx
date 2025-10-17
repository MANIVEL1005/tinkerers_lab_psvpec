
'use client';

import { FileText, FlaskConical, Users, CheckCircle, XCircle, Clock, ListTodo, ThumbsUp } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProjectRequests } from './ProjectRequests';
import { LabRequests } from './LabRequests';
import { AssignTask } from './AssignTask';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export function AdminDashboard() {
  const firestore = useFirestore();
  
  const usersQuery = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
  const projectsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'projects') : null, [firestore]);
  const labRequestsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'labAccessRequests') : null, [firestore]);
  const tasksQuery = useMemoFirebase(() => firestore ? collection(firestore, 'tasks') : null, [firestore]);

  const { data: users } = useCollection(usersQuery);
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
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Oversee and manage all hub activities.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <StatCard title="Total Users" value={users?.length ?? 0} icon={<Users />} />
        <StatCard title="Active Users" value={users?.filter(u => u.isVerified).length ?? 0} icon={<ThumbsUp />} />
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
        
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-8">
            <AssignTask users={users} />
        </div>
        <div className="grid gap-4 grid-cols-2 h-fit">
            <StatCard title="Assigned Tasks" value={taskCounts.pending} icon={<ListTodo />} />
            <StatCard title="Completed Tasks" value={taskCounts.completed} icon={<CheckCircle className="text-green-500"/>} />
        </div>
      </div>
    </div>
  );
}
