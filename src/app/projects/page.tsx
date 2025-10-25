
'use client';

import { useState, useMemo, useEffect } from "react";
import { ProjectCard } from "./components/project-card";
import { ProjectFilters } from "./components/project-filters";
import { AnimatePresence, motion } from "framer-motion";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from 'firebase/firestore';
import type { ShowcaseProject } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

function ProjectsPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [techFilter, setTechFilter] = useState("");
  const firestore = useFirestore();

  const projectsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'showcaseProjects');
  }, [firestore]);

  const { data: projects, isLoading } = useCollection<ShowcaseProject>(projectsQuery);

  const allTechnologies = useMemo(() => {
    if (!projects) return [];
    const techSet = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => techSet.add(t)));
    return Array.from(techSet).sort();
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    return projects.filter((project) => {
      const searchMatch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const techMatch = techFilter ? project.technologies.includes(techFilter) : true;
      return searchMatch && techMatch;
    });
  }, [projects, searchQuery, techFilter]);

  return (
    <>
      <ProjectFilters
        technologies={allTechnologies}
        onSearchChange={setSearchQuery}
        onTechChange={setTechFilter}
      />

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4">
                    <Skeleton className="h-56 w-full" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
            ))}
        </div>
      )}

      {!isLoading && (
        <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
            <AnimatePresence>
            {filteredProjects.map((project, i) => (
                <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                <ProjectCard project={project} />
                </motion.div>
            ))}
            </AnimatePresence>
        </motion.div>
      )}


      {!isLoading && filteredProjects.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-xl">No projects found.</p>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </>
  );
}

export default function ProjectsPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Our Projects
      </h1>
      <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
        Explore the innovative solutions and creative builds from the members of the Tinkerers Hub.
      </p>

      {isClient ? <ProjectsPageContent /> : (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4">
                    <Skeleton className="h-56 w-full" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
            ))}
        </div>
      )}
    </div>
  );
}
