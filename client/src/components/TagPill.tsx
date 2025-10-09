import { Badge } from "@/components/ui/badge";

interface TagPillProps {
  tag: string;
  size?: "sm" | "default";
  variant?: "default" | "light";
}

export function TagPill({ tag, size = "default", variant = "default" }: TagPillProps) {
  return (
    <Badge
      variant={variant === "light" ? "secondary" : "outline"}
      className={`${size === "sm" ? "text-xs" : "text-sm"} ${
        variant === "light" ? "bg-white/20 text-white border-white/30 hover:bg-white/30" : ""
      }`}
      data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {tag}
    </Badge>
  );
}
