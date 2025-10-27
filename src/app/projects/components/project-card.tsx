import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { ShowcaseProject } from "@/lib/types";

interface ProjectCardProps {
  project: ShowcaseProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="group block">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative w-full h-56">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover"
              data-ai-hint={project.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6">
          <CardTitle className="mb-2 text-xl">{project.title}</CardTitle>
          <p className="text-muted-foreground line-clamp-2">{project.description}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <Badge key={tech} variant="secondary">{tech}</Badge>
          ))}
          {project.technologies.length > 3 && (
            <Badge variant="secondary">+{project.technologies.length - 3} more</Badge>
          )}
        </CardFooter>
        <div className="px-6 pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center text-primary font-semibold">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
            </div>
        </div>
      </Card>
    </Link>
  );
}

    