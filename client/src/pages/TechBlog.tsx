import { useState, useMemo, useEffect } from "react";
import { PostCard } from "@/components/PostCard";
import { SearchBar } from "@/components/SearchBar";
import { Pagination } from "@/components/Pagination";
import { Link, useSearch, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SEO } from "@/components/SEO";

interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  slug: string;
  date: string;
  readTime: number;
  tags: string[];
}

export default function TechBlog() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const tagFromUrl = searchParams.get("tag");
  const [, setLocation] = useLocation();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(tagFromUrl);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  useEffect(() => {
    setSelectedTag(tagFromUrl);
  }, [tagFromUrl]);

  const { data: postsResponse, isLoading } = useQuery<{ posts: Post[]; total: number }>({
    queryKey: ["/api/posts/category", "Tech Blog"],
  });

  const allPosts = postsResponse?.posts;

  const filteredPosts = useMemo(() => {
    if (!allPosts) return [];
    
    let posts = allPosts;
    
    // Filter by tag if selected
    if (selectedTag) {
      posts = posts.filter((post) => 
        post.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase())
      );
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter((post) => (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
      ));
    }
    
    return posts;
  }, [allPosts, searchQuery, selectedTag]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO title="Tech Blog" description="Insights on CX AI, contact centers, leadership, and technology innovation" />
      <div className="sticky top-16 z-40 glass-panel">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/blog/personal">
              <Button variant="ghost" size="sm" data-testid="button-switch-personal">
                Personal Blog
              </Button>
            </Link>
            <span className="text-base font-semibold text-primary">Tech Blog</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-[0.95]">
            Tech Blog
          </h1>
          <p className="text-xl md:text-2xl text-foreground mb-8 leading-tight max-w-3xl">
            Insights on CX AI, contact centers, leadership, and technology innovation
          </p>
          <div className="max-w-md">
            <SearchBar
              value={searchQuery}
              onChange={(value) => {
                setSearchQuery(value);
                setCurrentPage(1);
              }}
              placeholder="Search tech posts..."
            />
          </div>
          
          {selectedTag && (
            <div className="mt-6 flex items-center gap-2">
              <span className="text-base text-muted-foreground">Filtered by:</span>
              <Badge variant="secondary" className="gap-2">
                {selectedTag}
                <button
                  onClick={() => {
                    setSelectedTag(null);
                    setLocation("/blog/tech");
                  }}
                  className="hover:text-destructive"
                  data-testid="button-clear-tag-filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            </div>
          )}
        </div>

        {paginatedPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">No posts found matching your search.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {paginatedPosts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
