import { HeroCard } from "@/components/HeroCard";
import { PostCard } from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "wouter";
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
  featured?: boolean;
}

export default function Home() {
  const { data: postsResponse, isLoading } = useQuery<{ posts: Post[]; total: number }>({
    queryKey: ["/api/posts"],
  });

  const { data: featuredPostsResponse } = useQuery<{ posts: Post[]; total: number }>({
    queryKey: ["/api/posts/featured"],
  });

  const allPosts = postsResponse?.posts;
  const featuredPosts = featuredPostsResponse?.posts;
  const featuredPost = featuredPosts?.[0] || allPosts?.[0];
  const techPosts = allPosts?.filter(p => p.category === "Tech Blog").slice(0, 3) || [];
  const personalPosts = allPosts?.filter(p => p.category === "Personal Blog").slice(0, 3) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!featuredPost) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No posts found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO title="Home" description="Transforming customer experience through technology & leadership. Insights on CX AI, contact centers, and innovation." />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Transforming Customer Experience Through Technology & Leadership
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Insights on CX AI, contact center innovation, and the intersection of technology and human connection.
          </p>
        </div>

        <HeroCard {...featuredPost} />
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline text-3xl font-bold tracking-tight">Latest from Tech Blog</h2>
          <Link href="/blog/tech" data-testid="link-view-all-tech">
            <Button variant="ghost" className="gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techPosts.map((post: Post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline text-3xl font-bold tracking-tight">Latest from Personal Blog</h2>
          <Link href="/blog/personal" data-testid="link-view-all-personal">
            <Button variant="ghost" className="gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personalPosts.map((post: Post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-panel rounded-lg p-8 md:p-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight mb-4">
            Explore My Projects
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            See how I've helped organizations transform their customer experience through innovative technology solutions.
          </p>
          <Link href="/projects">
            <Button size="lg" data-testid="button-view-projects" className="gap-2">
              View Projects <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-panel rounded-lg p-8 md:p-12 text-center bg-gradient-to-r from-[var(--crab-500)]/10 to-[var(--crab-600)]/10">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-[var(--crab-500)]/20">
              <GraduationCap className="h-8 w-8 text-[var(--crab-500)]" />
            </div>
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tight mb-4">
            AI Training Materials
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Access exclusive AI training content, tutorials, and resources. Learn about machine learning, NLP, and AI applications in customer experience.
          </p>
          <Link href="/training/login">
            <Button 
              size="lg" 
              data-testid="button-training-login" 
              className="gap-2 bg-[var(--crab-500)] hover:bg-[var(--crab-600)] text-white"
            >
              Access Training Portal <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
