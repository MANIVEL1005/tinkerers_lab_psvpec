
'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, FlaskConical, Users, CheckCircle, XCircle, ListTodo, Bot, UserCheck, LogOut } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProjectRequests } from './ProjectRequests';
import { LabRequests } from './LabRequests';
import { AssignTask } from './AssignTask';
import { TaskList } from './TaskList';
import { Separator } from '@/components/ui/separator';
import type { UserProfile, Project, LabAccessRequest, Task } from '@/lib/types';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Button } from '@/components/ui/button';


export function AdminDashboard() {
    const firestore = useFirestore();
    const router = useRouter();

    const usersQuery = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
    const projectsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'projects') : null, [firestore]);
    const labRequestsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'labAccessRequests') : null, [firestore]);
    const tasksQuery = useMemoFirebase(() => firestore ? collection(firestore, 'tasks') : null, [firestore]);

    const { data: users, isLoading: loadingUsers } = useCollection<UserProfile>(usersQuery);
    const { data: projects, isLoading: loadingProjects, refetch: refetchProjects } = useCollection<Project>(projectsQuery);
    const { data: labRequests, isLoading: loadingLabRequests, refetch: refetchLabRequests } = useCollection<LabAccessRequest>(labRequestsQuery);
    const { data: tasks, isLoading: loadingTasks, refetch: refetchTasks } = useCollection<Task>(tasksQuery);
    
    const usersMap = useMemo(() => {
        if (!users) return new Map();
        return new Map(users.map(user => [user.id, user]));
    }, [users]);

    const pendingProjects = useMemo(() => projects?.filter(p => p.status === 'pending') || [], [projects]);
    const approvedProjectsCount = useMemo(() => projects?.filter(p => p.status === 'approved').length || 0, [projects]);
    const rejectedProjectsCount = useMemo(() => projects?.filter(p => p.status === 'rejected').length || 0, [projects]);

    const pendingLabRequests = useMemo(() => labRequests?.filter(r => r.status === 'pending') || [], [labRequests]);
    const approvedLabRequestsCount = useMemo(() => labRequests?.filter(r => r.status === 'approved').length || 0, [labRequests]);
    const rejectedLabRequestsCount = useMemo(() => labRequests?.filter(r => r.status === 'rejected').length || 0, [labRequests]);

    const pendingTasks = useMemo(() => tasks?.filter(t => t.status === 'pending') || [], [tasks]);
    const completedTasks = useMemo(() => tasks?.filter(t => t.status === 'completed') || [], [tasks]);
    
    const totalUsersCount = users?.length ?? 0;
    const activeUsersCount = useMemo(() => users?.filter(u => u.isVerified).length || 0, [users]);

    const handleUpdate = () => {
        refetchProjects();
        refetchLabRequests();
        refetchTasks();
    };

    const handleAdminLogout = () => {
        localStorage.removeItem('isAdminLoggedIn');
        router.push('/admin/login');
    };

    const isLoading = loadingUsers || loadingProjects || loadingLabRequests || loadingTasks;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Oversee and manage all hub activities from a single place.</p>
                </div>
                <Button variant="outline" onClick={handleAdminLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </div>

            <Separator />

            <div className="space-y-8">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Statistics View</h2>
                    <p className="text-muted-foreground">Key metrics for the Tinkerers Hub. {isLoading ? '(Loading...)' : '(Live Data)'}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Total Users" value={totalUsersCount} icon={<Users />} />
                    <StatCard title="Active Users" value={activeUsersCount} icon={<UserCheck />} />
                    <StatCard title="Pending Projects" value={pendingProjects.length} icon={<FileText />} />
                    <StatCard title="Pending Lab Access" value={pendingLabRequests.length} icon={<FlaskConical />} />
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Approved Projects" value={approvedProjectsCount} icon={<CheckCircle className="text-green-500" />} />
                    <StatCard title="Rejected Projects" value={rejectedProjectsCount} icon={<XCircle className="text-red-500" />} />
                    <StatCard title="Approved Lab Access" value={approvedLabRequestsCount} icon={<CheckCircle className="text-green-500" />} />
                    <StatCard title="Rejected Lab Access" value={rejectedLabRequestsCount} icon={<XCircle className="text-red-500" />} />
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Assigned Tasks" value={tasks?.length ?? 0} icon={<ListTodo />} />
                    <StatCard title="Completed Tasks" value={completedTasks.length} icon={<CheckCircle className="text-green-500" />} />
                </div>
                
                <Separator />
                
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Decision Making</h2>
                    <div className="grid gap-8 lg:grid-cols-2">
                        <ProjectRequests projects={pendingProjects} onUpdate={handleUpdate} />
                        <LabRequests requests={pendingLabRequests} usersMap={usersMap} onUpdate={handleUpdate} />
                    </div>
                </div>

                <Separator />
                    
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Assign Task</h2>
                    <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 items-start">
                        <AssignTask users={users} onTaskAssigned={handleUpdate} />
                    </div>
                    <div className="grid gap-8 lg:grid-cols-2">
                        <TaskList title="Assigned Tasks" description="These tasks are currently in progress." tasks={pendingTasks} usersMap={usersMap} />
                        <TaskList title="Completed Tasks" description="Tasks that have been completed by users." tasks={completedTasks} usersMap={usersMap} />
                    </div>
                </div>
            </div>
        </div>
    );
}
