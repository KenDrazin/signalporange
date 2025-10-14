import { Link } from "wouter";
import { Clock, Calendar } from "lucide-react";
import { TagPill } from "./TagPill";

interface HeroCardProps {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  slug: string;
  date: string;
  readTime: number;
  tags: string[];
}

export function HeroCard({
  title,
  excerpt,
  image,
  category,
  slug,
  date,
  readTime,
  tags,
}: HeroCardProps) {
  const categoryPath = category === "Tech Blog" ? "/blog/tech" : "/blog/personal";

  return (
    <Link href={`${categoryPath}/${slug}`} data-testid={`hero-card-${slug}`} className="block group">
      <div className="relative overflow-hidden rounded-lg glass-medium liquid-glow transition-all duration-300">
        <div className="aspect-[21/9] relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-primary/20 to-transparent" />
          
          <div className="absolute inset-0 p-6 sm:p-8 md:p-12 flex flex-col justify-end">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-medium text-white/90 bg-primary px-3 py-1 rounded-full">
                {category}
              </span>
              {tags.slice(0, 2).map((tag) => (
                <TagPill key={tag} tag={tag} variant="light" category={category} clickable />
              ))}
            </div>

            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight tracking-tight">
              {title}
            </h2>

            <p className="text-white/90 text-base sm:text-lg mb-4 line-clamp-2 max-w-3xl">
              {excerpt}
            </p>

            <div className="flex items-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{readTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
