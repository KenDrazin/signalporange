import { useRoute, Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TagPill } from "@/components/TagPill";
import { ProjectCard } from "@/components/ProjectCard";
import { TOC } from "@/components/TOC";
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

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const slug = params?.slug;

  const { data: project, isLoading: isLoadingProject } = useQuery<Project>({
    queryKey: ["/api/projects", slug],
    enabled: !!slug,
  });

  const { data: projectsResponse } = useQuery<{ projects: Project[]; total: number }>({
    queryKey: ["/api/projects"],
  });

  const allProjects = projectsResponse?.projects;

  if (isLoadingProject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button>Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProjects = allProjects
    ?.filter((p) => p.id !== project.id && p.tags.some((tag) => project.tags.includes(tag)))
    .slice(0, 2) || [];

  const mockHeadings = [
    { id: "overview", text: "Project Overview", level: 2 },
    { id: "challenge", text: "The Challenge", level: 2 },
    { id: "solution", text: "Our Solution", level: 2 },
    { id: "results", text: "Results & Impact", level: 2 },
    { id: "lessons", text: "Lessons Learned", level: 2 },
  ];

  return (
    <div className="min-h-screen">
      <SEO title={project.title} description={project.outcome} image={project.image} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/projects" data-testid="link-back-to-projects">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Button>
        </Link>

        <article className="max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            {project.title}
          </h1>

          <p className="text-xl text-muted-foreground mb-6">{project.outcome}</p>

          {project.metric && (
            <div className="mb-8 p-6 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-2xl font-bold text-primary">{project.metric}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <TagPill key={tag} tag={tag} />
            ))}
          </div>

          {project.image && (
            <div className="aspect-video rounded-lg overflow-hidden mb-8">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <TOC headings={mockHeadings} />
              </div>
            </aside>

            <div className="flex-1">
              <div className="prose prose-lg max-w-none">
                <h2 id="overview">Project Overview</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. This project represents a significant milestone in our journey to transform customer experience through innovative technology solutions.
                </p>

                <h2 id="challenge">The Challenge</h2>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. The organization faced several critical challenges that needed to be addressed through a comprehensive solution.
                </p>

                <h2 id="solution">Our Solution</h2>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. We implemented a multi-faceted approach that combined cutting-edge technology with proven methodologies.
                </p>

                <h2 id="results">Results & Impact</h2>
                <p>
                  At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti. The project delivered measurable results that exceeded expectations.
                </p>

                <h2 id="lessons">Lessons Learned</h2>
                <p>
                  Et harum quidem rerum facilis est et expedita distinctio. Throughout this project, we gained valuable insights that continue to inform our approach to similar challenges.
                </p>
              </div>
            </div>
          </div>
        </article>

        {relatedProjects.length > 0 && (
          <div className="max-w-7xl mx-auto mt-16">
            <h2 className="font-headline text-3xl font-bold tracking-tight mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((relatedProject) => (
                <ProjectCard key={relatedProject.id} {...relatedProject} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
