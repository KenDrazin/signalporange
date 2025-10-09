import { HeroCard } from "@/components/HeroCard";
import { PostCard } from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { techPosts, personalPosts } from "@/data/mockData";

export default function Home() {
  const featuredPost = techPosts.find((p) => p.featured) || techPosts[0];
  const recentTechPosts = techPosts.slice(0, 3);
  const recentPersonalPosts = personalPosts.slice(0, 3);

  return (
    <div className="min-h-screen">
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
          <Link href="/blog/tech">
            <a data-testid="link-view-all-tech">
              <Button variant="ghost" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentTechPosts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline text-3xl font-bold tracking-tight">Latest from Personal Blog</h2>
          <Link href="/blog/personal">
            <a data-testid="link-view-all-personal">
              <Button variant="ghost" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPersonalPosts.map((post) => (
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
            <a>
              <Button size="lg" data-testid="button-view-projects" className="gap-2">
                View Projects <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
