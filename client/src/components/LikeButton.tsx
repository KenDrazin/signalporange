import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { Heart, Loader2 } from "lucide-react";

interface LikeButtonProps {
  postId: string;
  className?: string;
  showCount?: boolean;
}

function getFingerprint(): string {
  const stored = localStorage.getItem("user_fingerprint");
  if (stored) return stored;
  
  const fp = `fp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  localStorage.setItem("user_fingerprint", fp);
  return fp;
}

export function LikeButton({ postId, className = "", showCount = true }: LikeButtonProps) {
  const [fingerprint, setFingerprint] = useState<string | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    setFingerprint(getFingerprint());
  }, []);

  const queryKey = ["/api/posts", postId, "likes", fingerprint];

  const { data: likesData, isLoading } = useQuery<{ totalLikes: number; hasLiked: boolean }>({
    queryKey,
    queryFn: async () => {
      const res = await fetch(`/api/posts/${postId}/likes?fingerprint=${fingerprint || ""}`);
      return res.json();
    },
    enabled: !!postId && !!fingerprint,
  });

  const likeMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/posts/${postId}/like`, { fingerprint });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(queryKey, { totalLikes: data.totalLikes, hasLiked: true });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/posts/${postId}/like`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fingerprint }),
        credentials: "include",
      });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(queryKey, { totalLikes: data.totalLikes, hasLiked: false });
    },
  });

  const handleClick = () => {
    if (!fingerprint) return;
    
    if (likesData?.hasLiked) {
      unlikeMutation.mutate();
    } else {
      likeMutation.mutate();
    }
  };

  const isLiked = likesData?.hasLiked ?? false;
  const totalLikes = likesData?.totalLikes ?? 0;
  const isPending = likeMutation.isPending || unlikeMutation.isPending;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      disabled={isPending || isLoading || !fingerprint}
      className={`gap-2 ${isLiked ? "text-red-500 hover:text-red-600" : "text-muted-foreground hover:text-foreground"} ${className}`}
      data-testid={`button-like-post-${postId}`}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
      )}
      {showCount && <span>{totalLikes}</span>}
    </Button>
  );
}
