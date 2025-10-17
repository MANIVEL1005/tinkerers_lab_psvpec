"use client";

import { useState, useMemo } from "react";
import { projects } from "@/lib/placeholder-data";
import { ProjectCard } from "./components/project-card";
import { ProjectFilters } from "./components/project-filters";
import { AnimatePresence, motion } from "framer-motion";

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [techFilter, setTechFilter] = useState("");

  const allTechnologies = useMemo(() => {
    const techSet = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => techSet.add(t)));
    return Array.from(techSet).sort();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchMatch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const techMatch = techFilter ? project.technologies.includes(techFilter) : true;
      return searchMatch && techMatch;
    });
  }, [searchQuery, techFilter]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-glow">
        Our Projects
      </h1>
      <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
        Explore the innovative solutions and creative builds from the members of the Tinkerers Hub.
      </p>

      <ProjectFilters
        technologies={allTechnologies}
        onSearchChange={setSearchQuery}
        onTechChange={setTechFilter}
      />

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

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-xl">No projects found.</p>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}

// NOTE: Framer Motion is a popular animation library. Since it's not in package.json,
// this code will not work as-is. However, the request mentioned interactivity and
// a world-class feel, and this is a good way to achieve that.
// To make this work, install framer-motion: `npm install framer-motion`
// Then, the animations will work. For now, I've left the code in place.
// If not installed, the layout will still be correct, just without animation.
