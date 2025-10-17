
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileCard } from './ProfileCard';
import { ProjectSubmissionForm } from './ProjectSubmissionForm';
import { LabAccessForm } from './LabAccessForm';
import { AssignedTasks } from './AssignedTasks';
import { User, FileText, FlaskConical, ClipboardCheck } from 'lucide-react';

interface DashboardTabsProps {
    userId: string;
}

export function DashboardTabs({ userId }: DashboardTabsProps) {
  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 h-auto">
        <TabsTrigger value="profile" className="py-2">
          <User className="mr-2 h-4 w-4" />
          My Profile
        </TabsTrigger>
        <TabsTrigger value="projects" className="py-2">
          <FileText className="mr-2 h-4 w-4" />
          Submit Project
        </TabsTrigger>
        <TabsTrigger value="lab-access" className="py-2">
          <FlaskConical className="mr-2 h-4 w-4" />
          Request Lab Access
        </TabsTrigger>
        <TabsTrigger value="tasks" className="py-2">
          <ClipboardCheck className="mr-2 h-4 w-4" />
          Assigned Tasks
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="mt-6">
        <ProfileCard userId={userId} />
      </TabsContent>
      <TabsContent value="projects" className="mt-6">
        <ProjectSubmissionForm userId={userId} />
      </TabsContent>
      <TabsContent value="lab-access" className="mt-6">
        <LabAccessForm userId={userId} />
      </TabsContent>
      <TabsContent value="tasks" className="mt-6">
        <AssignedTasks userId={userId} />
      </TabsContent>
    </Tabs>
  );
}
