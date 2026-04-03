import DOMPurify from "dompurify";
import { useRoute, Link } from "wouter";
import { Clock, Calendar, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TagPill } from "@/components/TagPill";
import { ShareBar } from "@/components/ShareBar";
import { TOC } from "@/components/TOC";
import { PostCard } from "@/components/PostCard";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { LikeButton } from "@/components/LikeButton";
import { NewsletterSubscribe } from "@/components/NewsletterSubscribe";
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

export default function BlogPost() {
  const [, params] = useRoute("/blog/:category/:slug");
  const slug = params?.slug;

  const { data: post, isLoading: isLoadingPost } = useQuery<Post>({
    queryKey: ["/api/posts/slug", slug],
    enabled: !!slug,
  });

  const { data: postsResponse } = useQuery<{ posts: Post[]; total: number }>({
    queryKey: ["/api/posts"],
  });

  const allPosts = postsResponse?.posts;

  if (isLoadingPost) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold mb-4">Post Not Found</h1>
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const categoryPath = post.category === "Tech Blog" ? "/blog/tech" : "/blog/personal";
  const relatedPosts = allPosts
    ?.filter((p) => p.id !== post.id && p.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3) || [];

  const currentIndex = allPosts?.findIndex((p) => p.id === post.id) ?? -1;
  const prevPost = currentIndex > 0 ? allPosts?.[currentIndex - 1] : null;
  const nextPost = (allPosts && currentIndex < allPosts.length - 1) ? allPosts[currentIndex + 1] : null;

  // Extract headings from post content for TOC
  const extractHeadings = (html: string) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    const headingElements = tempDiv.querySelectorAll('h1, h2, h3');
    
    return Array.from(headingElements).map((heading) => {
      const text = heading.textContent || '';
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const level = parseInt(heading.tagName[1]);
      
      // Add ID to heading in the actual content
      heading.id = id;
      
      return { id, text, level };
    });
  };

  const headings = post.content ? extractHeadings(post.content) : [];

  return (
    <div className="min-h-screen">
      <SEO title={post.title} description={post.excerpt} image={post.image} type="article" article={{ publishedTime: post.date, tags: post.tags }} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href={categoryPath} data-testid="link-back-to-blog">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to {post.category}
          </Button>
        </Link>

        <article className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="mb-6">
              <span className="text-sm font-medium text-primary">{post.category}</span>
            </div>

            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{post.readTime} min read</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <TagPill key={tag} tag={tag} category={post.category} clickable />
              ))}
            </div>
          </div>

          <div className="aspect-[21/9] rounded-lg overflow-hidden mb-12">
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              fallbackTitle={post.title}
              fallbackSubtitle={post.category}
            />
          </div>

          <div className="flex gap-12 max-w-6xl mx-auto">
            {headings.length > 0 && (
              <aside className="hidden xl:block w-64 flex-shrink-0">
                <div className="sticky top-24">
                  <TOC headings={headings} />
                </div>
              </aside>
            )}

            <div className="flex-1 min-w-0">
              <div className="prose prose-lg prose-headings:font-headline prose-headings:tracking-tight prose-a:text-primary prose-img:rounded-lg max-w-none mb-12">
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>

                <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }} />
              </div>

              <div className="border-t pt-8 mb-12 space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <LikeButton postId={post.id} />
                  <ShareBar title={post.title} url={window.location.href} />
                </div>
                <NewsletterSubscribe variant="card" />
              </div>
            </div>
          </div>

          {(prevPost || nextPost) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-t">
              {prevPost && (
                <Link href={`${prevPost.category === "Tech Blog" ? "/blog/tech" : "/blog/personal"}/${prevPost.slug}`} data-testid="link-prev-post" className="block group">
                  <div className="glass-panel rounded-lg p-6 hover-elevate active-elevate-2">
                    <span className="text-xs text-muted-foreground mb-2 block">Previous</span>
                    <h3 className="font-headline font-semibold tracking-tight line-clamp-2">
                      {prevPost.title}
                    </h3>
                  </div>
                </Link>
              )}
              {nextPost && (
                <Link href={`${nextPost.category === "Tech Blog" ? "/blog/tech" : "/blog/personal"}/${nextPost.slug}`} data-testid="link-next-post" className="block group md:col-start-2">
                  <div className="glass-panel rounded-lg p-6 hover-elevate active-elevate-2 text-right">
                    <span className="text-xs text-muted-foreground mb-2 block">Next</span>
                    <h3 className="font-headline font-semibold tracking-tight line-clamp-2">
                      {nextPost.title}
                    </h3>
                  </div>
                </Link>
              )}
            </div>
          )}
        </article>

        {relatedPosts.length > 0 && (
          <div className="max-w-7xl mx-auto mt-16">
            <h2 className="font-headline text-3xl font-bold tracking-tight mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <PostCard key={relatedPost.id} {...relatedPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
