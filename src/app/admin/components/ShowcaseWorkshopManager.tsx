
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection, useMemoFirebase, FirestorePermissionError, errorEmitter } from '@/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import type { ShowcaseWorkshop } from '@/lib/types';
import { Loader2, PlusCircle, Trash2, Edit } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const workshopSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  instructor: z.string().min(1, 'Instructor is required'),
  category: z.enum(['Fabrication', 'Electronics', 'Software']),
});

type WorkshopFormValues = z.infer<typeof workshopSchema>;

function WorkshopForm({ workshop, onSave, onCancel }: { workshop?: ShowcaseWorkshop; onSave: (data: Omit<ShowcaseWorkshop, 'id'>) => Promise<void>; onCancel: () => void; }) {
  const form = useForm<WorkshopFormValues>({
    resolver: zodResolver(workshopSchema),
    defaultValues: {
      title: workshop?.title || '',
      description: workshop?.description || '',
      instructor: workshop?.instructor || '',
      category: workshop?.category || 'Software',
    }
  });

  const handleSubmit = (data: WorkshopFormValues) => {
    onSave(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem>
            <FormLabel>Title</FormLabel>
            <FormControl><Input {...field} placeholder="Workshop Title" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="instructor" render={({ field }) => (
          <FormItem>
            <FormLabel>Instructor</FormLabel>
            <FormControl><Input {...field} placeholder="Instructor Name" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="category" render={({ field }) => (
          <FormItem>
            <FormLabel>Category</FormLabel>
             <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Fabrication">Fabrication</SelectItem>
                  <SelectItem value="Electronics">Electronics</SelectItem>
                  <SelectItem value="Software">Software</SelectItem>
                </SelectContent>
              </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="description" render={({ field }) => (
          <FormItem>
            <FormLabel>Description</FormLabel>
            <FormControl><Textarea {...field} placeholder="A brief summary of the workshop." /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        
        <DialogFooter>
            <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
               {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
               Save Workshop
            </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export function ShowcaseWorkshopManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [editingWorkshop, setEditingWorkshop] = useState<ShowcaseWorkshop | undefined>(undefined);

  const workshopsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'showcaseWorkshops');
  }, [firestore]);

  const { data: workshops, isLoading } = useCollection<ShowcaseWorkshop>(workshopsQuery);

  const handleSaveWorkshop = async (data: Omit<ShowcaseWorkshop, 'id'>) => {
    if (!firestore) return;
    try {
      if (editingWorkshop) {
        const workshopRef = doc(firestore, 'showcaseWorkshops', editingWorkshop.id);
        await updateDoc(workshopRef, data);
        toast({ title: "Success", description: "Workshop updated successfully." });
      } else {
        await addDoc(collection(firestore, 'showcaseWorkshops'), data);
        toast({ title: "Success", description: "Workshop created successfully." });
      }
      setDialogOpen(false);
      setEditingWorkshop(undefined);
    } catch (error) {
      console.error("Error saving workshop:", error);
      const permissionError = new FirestorePermissionError({
        path: editingWorkshop ? `showcaseWorkshops/${editingWorkshop.id}` : 'showcaseWorkshops',
        operation: editingWorkshop ? 'update' : 'create',
        requestResourceData: data,
      });
      errorEmitter.emit('permission-error', permissionError);
    }
  };

  const handleDeleteWorkshop = async (id: string) => {
    if (!firestore || !window.confirm("Are you sure you want to delete this workshop?")) return;

    try {
      await deleteDoc(doc(firestore, 'showcaseWorkshops', id));
      toast({ title: "Success", description: "Workshop deleted successfully." });
    } catch (error) {
      console.error("Error deleting workshop:", error);
      const permissionError = new FirestorePermissionError({
        path: `showcaseWorkshops/${id}`,
        operation: 'delete',
      });
      errorEmitter.emit('permission-error', permissionError);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
          <CardTitle>Showcase Workshops</CardTitle>
          <CardDescription>Manage the workshops displayed on the public workshops page.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { if (!open) setEditingWorkshop(undefined); setDialogOpen(open); }}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingWorkshop(undefined); setDialogOpen(true); }}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Workshop
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{editingWorkshop ? 'Edit' : 'Add'} Showcase Workshop</DialogTitle>
              <DialogDescription>
                Fill in the details for the workshop you want to feature on the website.
              </DialogDescription>
            </DialogHeader>
            <WorkshopForm 
                workshop={editingWorkshop} 
                onSave={handleSaveWorkshop}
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
        {(!workshops || workshops.length === 0) && !isLoading && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No showcase workshops found. Add one to get started!</p>
          </div>
        )}
        <div className="space-y-4">
          {workshops?.map(ws => (
            <div key={ws.id} className="border rounded-lg p-4 flex items-center justify-between gap-4">
               <div className="overflow-hidden">
                  <p className="font-semibold truncate">{ws.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-1">{ws.instructor} - {ws.category}</p>
                </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button variant="outline" size="icon" onClick={() => { setEditingWorkshop(ws); setDialogOpen(true); }}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="icon" onClick={() => handleDeleteWorkshop(ws.id)}>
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

    