import { notFound } from "next/navigation";
import Image from "next/image";
import { projects } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-glow">{project.title}</h1>

        <div className="flex items-center gap-4 mb-8">
          <Avatar>
            <AvatarImage src={project.author.avatarUrl} alt={project.author.name} />
            <AvatarFallback>{project.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="font-medium text-lg">{project.author.name}</span>
        </div>

        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 border border-primary/20 shadow-lg shadow-primary/10">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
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
