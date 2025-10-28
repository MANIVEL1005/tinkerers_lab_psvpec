
'use client';

import { FileText, FlaskConical, Users, CheckCircle, XCircle, ListTodo, Bot, UserCheck } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProjectRequests } from './ProjectRequests';
import { LabRequests } from './LabRequests';
import { AssignTask } from './AssignTask';
import { TaskList } from './TaskList';
import { Separator } from '@/components/ui/separator';
import type { UserProfile, Project, LabAccessRequest, Task } from '@/lib/types';


// --- Sample Static Data ---
const staticUsers: UserProfile[] = [
    { id: 'user-1', uid: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', isVerified: true, role: 'user' },
    { id: 'user-2', uid: 'user-2', name: 'Bob Williams', email: 'bob@example.com', isVerified: true, role: 'user' },
    { id: 'user-3', uid: 'user-3', name: 'Charlie Brown', email: 'charlie@example.com', isVerified: false, role: 'user' },
];

const staticProjects: Project[] = [
    { id: 'proj-1', title: 'AI-Powered Plant Care', description: 'A system to monitor and water plants automatically.', submittedBy: 'user-1', status: 'pending' },
    { id: 'proj-2', title: 'Smart Home Hub', description: 'A central hub to control all smart devices in a home.', submittedBy: 'user-2', status: 'pending' },
    { id: 'proj-3', title: 'E-Bike Conversion Kit', description: 'A kit to convert any bicycle into an electric bike.', submittedBy: 'user-1', status: 'approved' },
];

const staticLabRequests: LabAccessRequest[] = [
    { id: 'req-1', userId: 'user-1', reason: 'Need access to the oscilloscope for the AI Plant Care project.', status: 'pending' },
    { id: 'req-2', userId: 'user-2', reason: 'Requesting 3D printer access for Smart Home Hub prototype.', status: 'approved' },
];

const staticTasks: Task[] = [
    { id: 'task-1', description: 'Organize the component shelf in the electronics section.', assignedTo: 'user-1', status: 'pending' },
    { id: 'task-2', description: 'Calibrate the main 3D printer.', assignedTo: 'user-2', status: 'completed', completedAt: new Date(Date.now() - 86400000) }, // 1 day ago
    { id: 'task-3', description: 'Document the new soldering station safety procedures.', assignedTo: 'user-1', status: 'completed', completedAt: new Date(Date.now() - 172800000) }, // 2 days ago
];
// --- End of Sample Static Data ---

export function AdminDashboard() {
    const usersMap = new Map(staticUsers.map(user => [user.id, user]));

    const pendingProjects = staticProjects.filter(p => p.status === 'pending');
    const approvedProjectsCount = staticProjects.filter(p => p.status === 'approved').length;
    const rejectedProjectsCount = 0; // Static value

    const pendingLabRequests = staticLabRequests.filter(r => r.status === 'pending');
    const approvedLabRequestsCount = staticLabRequests.filter(r => r.status === 'approved').length;
    const rejectedLabRequestsCount = 0; // Static value

    const pendingTasks = staticTasks.filter(t => t.status === 'pending');
    const completedTasks = staticTasks.filter(t => t.status === 'completed');
    
    const completedTasksCount = completedTasks.length;
    const totalTasks = staticTasks.length;
    
    const activeUsersCount = staticUsers.filter(u => u.isVerified).length;
    const totalUsersCount = staticUsers.length;

    const handleUpdate = () => {
        // In a real app, this would refetch data. Here it does nothing.
        console.log("Action performed. In a real app, data would be updated.");
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">Oversee and manage all hub activities (Displaying Static Data).</p>
            </div>

            <Separator />

            <div className="space-y-8">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Bot /> Statistics View</h2>
                    <p className="text-muted-foreground">Key metrics for the Tinkerers Hub.</p>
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
                    <StatCard title="Assigned Tasks" value={totalTasks} icon={<ListTodo />} />
                    <StatCard title="Completed Tasks" value={completedTasksCount} icon={<CheckCircle className="text-green-500" />} />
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
                        <AssignTask users={staticUsers} onTaskAssigned={handleUpdate} />
                    </div>
                    <div className="grid gap-8 lg:grid-cols-2">
                        <TaskList title="Assigned Tasks" description="These tasks are currently in progress." tasks={pendingTasks} usersMap={usersMap} />
                        <TaskList title="Completed Tasks (Last 3 Days)" description="Tasks completed recently." tasks={completedTasks} usersMap={usersMap} />
                    </div>
                </div>
            </div>
        </div>
    );
}
