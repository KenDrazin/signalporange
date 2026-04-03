import { HeroCard } from "@/components/HeroCard";
import { PostCard } from "@/components/PostCard";
import { TagPill } from "@/components/TagPill";
import { NewsletterCapture } from "@/components/NewsletterCapture";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, GraduationCap, TrendingUp, BookOpen, Layers } from "lucide-react";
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

  const allPosts = postsResponse?.posts || [];
  const featuredPosts = featuredPostsResponse?.posts || [];
  const featuredPost = featuredPosts[0] || allPosts[0];
  
  const techPosts = allPosts.filter(p => p.category === "Tech Blog");
  const personalPosts = allPosts.filter(p => p.category === "Personal Blog");
  
  // Get latest posts across both categories for mixed feed
  const latestPosts = [...allPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  // Extract all unique tags with their primary category
  const tagCategoryMap = new Map<string, { category: string; count: number }>();
  
  allPosts.forEach(post => {
    post.tags.forEach(tag => {
      const existing = tagCategoryMap.get(tag);
      if (!existing) {
        tagCategoryMap.set(tag, { category: post.category, count: 1 });
      } else if (post.category === existing.category) {
        existing.count++;
      } else {
        // Tag exists in both categories, keep the one with more posts
        const categoryCount = allPosts.filter(p => 
          p.category === post.category && p.tags.includes(tag)
        ).length;
        if (categoryCount > existing.count) {
          tagCategoryMap.set(tag, { category: post.category, count: categoryCount });
        }
      }
    });
  });
  
  const allTags = Array.from(tagCategoryMap.entries())
    .slice(0, 8)
    .map(([tag, data]) => ({ tag, category: data.category }));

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
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-12">
          <Badge className="mb-6 bg-[var(--crab-500)] text-white border-0" data-testid="badge-featured">
            Featured Story
          </Badge>
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[0.95]">
            Transforming Customer Experience Through Technology & Leadership
          </h1>
          <p className="text-xl md:text-2xl text-foreground max-w-3xl leading-tight">
            Insights on CX AI, contact center innovation, and the intersection of technology and human connection.
          </p>
        </div>

        <HeroCard {...featuredPost} />
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-panel rounded-lg p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-3">
                <div className="p-3 rounded-lg bg-[var(--crab-500)]/10">
                  <BookOpen className="h-7 w-7 text-[var(--crab-500)]" />
                </div>
                <div className="text-4xl font-bold text-[var(--crab-500)]" data-testid="text-total-posts">
                  {allPosts.length}
                </div>
              </div>
              <p className="text-base text-muted-foreground">Total Articles</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-3">
                <div className="p-3 rounded-lg bg-[var(--crab-500)]/10">
                  <Layers className="h-7 w-7 text-[var(--crab-500)]" />
                </div>
                <div className="text-4xl font-bold text-[var(--crab-500)]" data-testid="text-tech-posts">
                  {techPosts.length}
                </div>
              </div>
              <p className="text-base text-muted-foreground">Tech Insights</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-3">
                <div className="p-3 rounded-lg bg-[var(--crab-500)]/10">
                  <TrendingUp className="h-7 w-7 text-[var(--crab-500)]" />
                </div>
                <div className="text-4xl font-bold text-[var(--crab-500)]" data-testid="text-personal-posts">
                  {personalPosts.length}
                </div>
              </div>
              <p className="text-base text-muted-foreground">Personal Stories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <NewsletterCapture />
      </section>

      {/* Latest Posts - Magazine Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-3 leading-tight">
              Latest Articles
            </h2>
            <p className="text-lg text-muted-foreground">Fresh insights across all topics</p>
          </div>
        </div>

        {/* Magazine-style grid with varied sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post: Post, index: number) => (
            <div 
              key={post.id}
              className={
                index === 0 ? "md:col-span-2 lg:col-span-2" : 
                index === 3 ? "md:col-span-2 lg:col-span-1" :
                ""
              }
            >
              <PostCard {...post} size={index === 0 ? "large" : "default"} />
            </div>
          ))}
        </div>
      </section>

      {/* Popular Tags */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-panel rounded-lg p-8 md:p-10">
          <h3 className="font-headline text-2xl font-bold mb-6">Explore by Topic</h3>
          <div className="flex flex-wrap gap-2">
            {allTags.map(({ tag, category }) => (
              <div key={tag} data-testid={`badge-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}>
                <TagPill tag={tag} category={category} clickable />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Deep Dive Sections */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tech Blog Card */}
          <div className="glass-panel rounded-lg p-8 hover-elevate transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="font-headline text-3xl font-bold mb-3">Tech Blog</h3>
                <p className="text-base text-muted-foreground">
                  CX AI, contact centers & innovation
                </p>
              </div>
              <Link href="/blog/tech" data-testid="link-tech-blog">
                <Button variant="ghost" size="icon">
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {techPosts.slice(0, 3).map((post: Post) => (
                <Link 
                  key={post.id} 
                  href={`/blog/${post.category.toLowerCase().replace(' ', '-')}/${post.slug}`}
                  data-testid={`link-tech-post-${post.slug}`}
                >
                  <div className="group cursor-pointer">
                    <h4 className="font-semibold text-base mb-2 group-hover:text-[var(--crab-500)] transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                      {post.excerpt}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <TagPill key={tag} tag={tag} category={post.category} clickable size="sm" />
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/blog/tech">
                <Button variant="outline" className="w-full" data-testid="button-view-all-tech">
                  View All Tech Articles <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Personal Blog Card */}
          <div className="glass-panel rounded-lg p-8 hover-elevate transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="font-headline text-3xl font-bold mb-3">Personal Blog</h3>
                <p className="text-base text-muted-foreground">
                  Productivity, travel & lifestyle
                </p>
              </div>
              <Link href="/blog/personal" data-testid="link-personal-blog">
                <Button variant="ghost" size="icon">
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {personalPosts.slice(0, 3).map((post: Post) => (
                <Link 
                  key={post.id} 
                  href={`/blog/${post.category.toLowerCase().replace(' ', '-')}/${post.slug}`}
                  data-testid={`link-personal-post-${post.slug}`}
                >
                  <div className="group cursor-pointer">
                    <h4 className="font-semibold text-base mb-2 group-hover:text-[var(--crab-500)] transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                      {post.excerpt}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <TagPill key={tag} tag={tag} category={post.category} clickable size="sm" />
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/blog/personal">
                <Button variant="outline" className="w-full" data-testid="button-view-all-personal">
                  View All Personal Articles <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-panel rounded-lg p-10 md:p-12 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
            Explore My Projects
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            See how I've helped organizations transform their customer experience through innovative technology solutions.
          </p>
          <Link href="/projects">
            <Button size="lg" data-testid="button-view-projects" className="gap-2">
              View Projects <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Training Materials CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-20">
        <div className="glass-panel rounded-lg p-10 md:p-12 text-center bg-gradient-to-r from-[var(--crab-500)]/10 to-[var(--crab-600)]/10">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-[var(--crab-500)]/20">
              <GraduationCap className="h-10 w-10 text-[var(--crab-500)]" />
            </div>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
            AI Training Materials
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Access exclusive AI training content, tutorials, and resources. Learn about machine learning, NLP, and AI applications in customer experience.
          </p>
          <Link href="/training/login">
            <Button 
              size="lg" 
              data-testid="button-training-login" 
              className="gap-2"
              style={{ backgroundColor: '#FF6A00', color: 'white' }}
            >
              Access Training Portal <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
