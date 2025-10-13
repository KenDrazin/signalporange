import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin } from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { SEO } from "@/components/SEO";
import { useQuery } from "@tanstack/react-query";
import type { AboutMe } from "@shared/schema";

export default function About() {
  const { data: about, isLoading } = useQuery<AboutMe>({
    queryKey: ["/api/about"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!about) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">About content not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO title="About Me" description={about.title} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
              {about.profileImage ? (
                <div className="relative w-64 h-64 mx-auto md:mx-0 flex-shrink-0">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-orange-500/20 to-primary/30 blur-xl"></div>
                  <div className="relative rounded-full overflow-hidden border-4 border-primary/40 backdrop-blur-sm bg-gradient-to-br from-primary/5 to-orange-500/5 p-1 shadow-2xl shadow-primary/20">
                    <div className="rounded-full overflow-hidden w-full h-full">
                      <img
                        src={about.profileImage}
                        alt={about.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.error('Failed to load profile image:', about.profileImage);
                          const target = e.currentTarget;
                          target.parentElement!.innerHTML = `<div class="flex items-center justify-center h-full bg-muted text-muted-foreground text-sm p-4 rounded-full">Image failed to load</div>`;
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative w-64 h-64 mx-auto md:mx-0 flex-shrink-0">
                  <div className="rounded-full border-2 border-dashed border-muted-foreground/20 flex items-center justify-center h-full bg-muted/50">
                    <p className="text-muted-foreground text-sm">No profile image</p>
                  </div>
                </div>
              )}

              <div className="flex-1">
                <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                  About Me
                </h1>
                <div className="relative overflow-visible">
                  <div className="glass-panel-orange p-6 rounded-xl border border-primary/20 backdrop-blur-xl bg-gradient-to-br from-primary/10 via-background/80 to-primary/5 shadow-lg shadow-primary/5">
                    <p className="text-xl font-medium leading-relaxed bg-gradient-to-r from-primary via-primary to-orange-500 bg-clip-text text-transparent">
                      {about.title}
                    </p>
                  </div>
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-orange-500/20 rounded-xl blur opacity-30 -z-10"></div>
                </div>
              </div>
            </div>

            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: about.bio }}
            />
          </div>

          <div className="mb-12">
            <h2 className="font-headline text-2xl font-bold tracking-tight mb-6">Areas of Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {about.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-base px-4 py-2">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-lg p-8">
            <h2 className="font-headline text-2xl font-bold tracking-tight mb-4">Let's Connect</h2>
            <p className="text-muted-foreground mb-6">
              I'm always interested in discussing CX innovation, AI implementation strategies, or potential collaboration opportunities. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${about.email}`} data-testid="button-contact-email">
                <Button className="gap-2">
                  <Mail className="h-4 w-4" />
                  {about.email}
                </Button>
              </a>
              <a
                href={about.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-contact-linkedin"
              >
                <Button variant="outline" className="gap-2">
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
