import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { TagPill } from "./TagPill";
import { ImageWithFallback } from "./ImageWithFallback";

interface ProjectCardProps {
  title: string;
  outcome: string;
  metric?: string;
  tags: string[];
  slug: string;
  image?: string;
}

export function ProjectCard({
  title,
  outcome,
  metric,
  tags,
  slug,
  image,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} data-testid={`project-card-${slug}`} className="block group h-full">
      <div className="h-full flex flex-col rounded-lg overflow-hidden bg-card border hover-elevate active-elevate-2 transition-all duration-300">
        {image && (
          <div className="relative aspect-[16/9] overflow-hidden bg-muted">
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              fallbackTitle={title}
              fallbackSubtitle="Project"
            />
          </div>
        )}

        <div className="flex-1 p-6 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-headline text-xl font-bold tracking-tight flex-1">
              {title}
            </h3>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <p className="text-muted-foreground text-sm mb-4 flex-1">
            {outcome}
          </p>

          {metric && (
            <div className="mb-4 p-3 rounded-md bg-primary/10 border border-primary/20">
              <p className="text-sm font-semibold text-primary">{metric}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <TagPill key={tag} tag={tag} size="sm" />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
