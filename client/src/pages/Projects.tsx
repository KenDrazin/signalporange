import { ProjectCard } from "@/components/ProjectCard";
import { useQuery } from "@tanstack/react-query";
import { SEO } from "@/components/SEO";

interface Project {
  id: string;
  title: string;
  description: string;
  outcome: string;
  metric?: string;
  tags: string[];
  slug: string;
  image?: string;
  content: string;
}

export default function Projects() {
  const { data: projectsResponse, isLoading } = useQuery<{ projects: Project[]; total: number }>({
    queryKey: ["/api/projects"],
  });

  const projects = projectsResponse?.projects;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO title="Projects" description="A collection of impactful projects demonstrating innovation in customer experience and technology" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="mb-16">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[0.95]">
            Projects
          </h1>
          <p className="text-xl md:text-2xl text-foreground leading-tight max-w-3xl">
            A collection of impactful projects demonstrating innovation in customer experience and technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}
