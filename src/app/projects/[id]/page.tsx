
'use client';
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from 'firebase/firestore';
import type { ShowcaseProject } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { newShowcaseProjects } from "@/lib/new-project-data";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  
  const projectFromStatic = newShowcaseProjects.find(p => p.id === params.id);

  const projectDocRef = useMemoFirebase(() => {
      if (!firestore || !params.id || projectFromStatic) return null;
      return doc(firestore, 'showcaseProjects', params.id);
  }, [firestore, params.id, projectFromStatic]);

  const { data: projectFromDB, isLoading } = useDoc<ShowcaseProject>(projectDocRef);

  const project = projectFromStatic || projectFromDB;
  
  const isPageLoading = !projectFromStatic && isLoading;


  if (isPageLoading) {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <Skeleton className="h-12 w-3/4 mb-4" />
                <Skeleton className="h-8 w-1/4 mb-8" />
                <Skeleton className="w-full aspect-video rounded-lg mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        <Skeleton className="h-8 w-1/2" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-5/6" />
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-3/4" />
                        <div className="flex flex-wrap gap-3">
                            <Skeleton className="h-8 w-20" />
                            <Skeleton className="h-8 w-24" />
                            <Skeleton className="h-8 w-16" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>

        {project.author && (
            <div className="flex items-center gap-4 mb-8">
            <Avatar>
                <AvatarImage src={project.author.avatarUrl} alt={project.author.name} />
                <AvatarFallback>{project.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-lg">{project.author.name}</span>
            </div>
        )}

        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 border border-primary/20 shadow-lg shadow-primary/10">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            data-ai-hint={project.imageHint}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-4">About the Project</h2>
                 <div className="prose prose-invert max-w-none text-muted-foreground text-lg space-y-4">
                    <p>{project.longDescription}</p>
                </div>
            </div>
            <div>
                 <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
                 <div className="flex flex-wrap gap-3">
                    {project.technologies.map(tech => (
                        <Badge key={tech} className="text-sm px-4 py-2 bg-primary/20 text-primary border-primary/30">
                            {tech}
                        </Badge>
                    ))}
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}

    

    