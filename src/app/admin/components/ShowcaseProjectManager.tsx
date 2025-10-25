
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import type { ShowcaseProject } from '@/lib/types';
import { Loader2, PlusCircle, Trash2, Edit, X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

const projectSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Short description is required'),
  longDescription: z.string().min(1, 'Long description is required'),
  imageUrl: z.string().url('Must be a valid URL'),
  technologies: z.string().min(1, 'Enter at least one technology, comma-separated'),
  author: z.object({
      name: z.string().min(1, "Author's name is required"),
      avatarUrl: z.string().url("Must be a valid URL for author's avatar"),
  })
});

type ProjectFormValues = z.infer<typeof projectSchema>;

function ProjectForm({ project, onSave, onCancel }: { project?: ShowcaseProject; onSave: (data: ShowcaseProject) => void; onCancel: () => void; }) {
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project?.title || '',
      description: project?.description || '',
      longDescription: project?.longDescription || '',
      imageUrl: project?.imageUrl || '',
      technologies: project?.technologies.join(', ') || '',
      author: {
          name: project?.author?.name || '',
          avatarUrl: project?.author?.avatarUrl || '',
      }
    }
  });

  const handleSubmit = (data: ProjectFormValues) => {
    const finalData = {
      ...data,
      id: project?.id || '', // Keep original ID if editing
      technologies: data.technologies.split(',').map(t => t.trim()),
    };
    onSave(finalData);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto p-2">
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem>
            <FormLabel>Title</FormLabel>
            <FormControl><Input {...field} placeholder="Project Title" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
         <FormField control={form.control} name="imageUrl" render={({ field }) => (
          <FormItem>
            <FormLabel>Image URL</FormLabel>
            <FormControl><Input {...field} placeholder="https://example.com/image.jpg" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="description" render={({ field }) => (
          <FormItem>
            <FormLabel>Short Description</FormLabel>
            <FormControl><Textarea {...field} placeholder="A brief summary of the project." /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="longDescription" render={({ field }) => (
          <FormItem>
            <FormLabel>Long Description</FormLabel>
            <FormControl><Textarea {...field} placeholder="A detailed explanation of the project." className="min-h-32" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="technologies" render={({ field }) => (
          <FormItem>
            <FormLabel>Technologies (comma-separated)</FormLabel>
            <FormControl><Input {...field} placeholder="React, Firebase, IoT" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="author.name" render={({ field }) => (
          <FormItem>
            <FormLabel>Author Name</FormLabel>
            <FormControl><Input {...field} placeholder="John Doe" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="author.avatarUrl" render={({ field }) => (
          <FormItem>
            <FormLabel>Author Avatar URL</FormLabel>
            <FormControl><Input {...field} placeholder="https://example.com/avatar.jpg" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <DialogFooter className="sticky bottom-0 bg-background/95 py-4">
            <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Project</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export function ShowcaseProjectManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ShowcaseProject | undefined>(undefined);
  const [loadingAction, setLoadingAction] = useState(false);

  const projectsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'showcaseProjects');
  }, [firestore]);

  const { data: projects, isLoading } = useCollection<ShowcaseProject>(projectsQuery);

  const handleSaveProject = async (data: ShowcaseProject) => {
    if (!firestore) return;
    setLoadingAction(true);
    try {
      if (editingProject) {
        // Update existing project
        const projectRef = doc(firestore, 'showcaseProjects', editingProject.id);
        await updateDoc(projectRef, data);
        toast({ title: "Success", description: "Project updated successfully." });
      } else {
        // Create new project
        await addDoc(collection(firestore, 'showcaseProjects'), data);
        toast({ title: "Success", description: "Project created successfully." });
      }
      setDialogOpen(false);
      setEditingProject(undefined);
    } catch (error) {
      console.error("Error saving project:", error);
      toast({ title: "Error", description: "Could not save the project.", variant: "destructive" });
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!firestore || !window.confirm("Are you sure you want to delete this project?")) return;

    try {
      await deleteDoc(doc(firestore, 'showcaseProjects', id));
      toast({ title: "Success", description: "Project deleted successfully." });
    } catch (error) {
      console.error("Error deleting project:", error);
      toast({ title: "Error", description: "Could not delete the project.", variant: "destructive" });
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
          <CardTitle>Showcase Projects</CardTitle>
          <CardDescription>Manage the projects displayed on the public projects page.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingProject(undefined)}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Edit' : 'Add'} Showcase Project</DialogTitle>
              <DialogDescription>
                Fill in the details for the project you want to feature on the website.
              </DialogDescription>
            </DialogHeader>
            <ProjectForm 
                project={editingProject} 
                onSave={handleSaveProject}
                onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        )}
        {(!projects || projects.length === 0) && !isLoading && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No showcase projects found. Add one to get started!</p>
          </div>
        )}
        <div className="space-y-4">
          {projects?.map(proj => (
            <div key={proj.id} className="border rounded-lg p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Image src={proj.imageUrl} alt={proj.title} width={64} height={48} className="rounded-md object-cover aspect-[4/3]" />
                <div>
                  <p className="font-semibold">{proj.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-1">{proj.description}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={() => { setEditingProject(proj); setDialogOpen(true); }}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="icon" onClick={() => handleDeleteProject(proj.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
