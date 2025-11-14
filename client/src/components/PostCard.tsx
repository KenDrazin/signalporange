import { Link } from "wouter";
import { Clock, Calendar } from "lucide-react";
import { TagPill } from "./TagPill";
import { ImageWithFallback } from "./ImageWithFallback";

interface PostCardProps {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  slug: string;
  date: string;
  readTime: number;
  tags: string[];
  size?: "default" | "large";
}

export function PostCard({
  title,
  excerpt,
  image,
  category,
  slug,
  date,
  readTime,
  tags,
  size = "default",
}: PostCardProps) {
  const categoryPath = category === "Tech Blog" ? "/blog/tech" : "/blog/personal";
  const isLarge = size === "large";

  return (
    <Link href={`${categoryPath}/${slug}`} data-testid={`post-card-${slug}`} className="block group h-full">
      <div className="h-full flex flex-col rounded-lg overflow-hidden glass-card transition-all duration-300">
        <div className={`relative overflow-hidden ${isLarge ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            fallbackTitle={title}
            fallbackSubtitle={category}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="flex-1 p-5 flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-medium text-primary">
              {category}
            </span>
            {tags.slice(0, 2).map((tag) => (
              <TagPill key={tag} tag={tag} size="sm" category={category} clickable />
            ))}
          </div>

          <h3 className={`font-headline font-bold tracking-tight mb-2 line-clamp-2 ${isLarge ? "text-2xl" : "text-xl"}`}>
            {title}
          </h3>

          <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
            {excerpt}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-3 border-t">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{readTime} min</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
