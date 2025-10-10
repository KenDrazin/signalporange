import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

interface TagPillProps {
  tag: string;
  size?: "sm" | "default";
  variant?: "default" | "light";
  category?: string;
  clickable?: boolean;
}

export function TagPill({ 
  tag, 
  size = "default", 
  variant = "default",
  category,
  clickable = false 
}: TagPillProps) {
  const [, setLocation] = useLocation();

  const handleClick = (e: React.MouseEvent) => {
    if (clickable && category) {
      // Stop parent links from firing, but don't prevent default behavior
      e.stopPropagation();
      
      const categoryPath = category === "Tech Blog" ? "/blog/tech" : "/blog/personal";
      setLocation(`${categoryPath}?tag=${encodeURIComponent(tag)}`);
    }
  };

  return (
    <Badge
      variant={variant === "light" ? "secondary" : "outline"}
      className={`${size === "sm" ? "text-xs" : "text-sm"} ${
        variant === "light" ? "bg-white/20 text-white border-white/30 hover:bg-white/30" : ""
      } ${clickable ? "cursor-pointer hover-elevate active-elevate-2" : ""}`}
      data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, "-")}`}
      onClick={handleClick}
    >
      {tag}
    </Badge>
  );
}
