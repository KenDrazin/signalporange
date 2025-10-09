import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/mockData";

export default function Projects() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Projects
          </h1>
          <p className="text-lg text-muted-foreground">
            A collection of impactful projects demonstrating innovation in customer experience and technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}
