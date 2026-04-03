import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Linkedin } from "lucide-react";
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
      <SEO 
        title="About Ken Drazin" 
        description="Ken Drazin is a CX AI strategist, contact center innovator, and technology leader. Author of The Richest Room." 
        image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop"
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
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
                <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-8 leading-[0.95]">
                  About Me
                </h1>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-orange-500/20 to-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] dark:from-white/[0.07] dark:to-white/[0.02] rounded-2xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-orange-500/[0.03]"></div>
                    <div className="relative px-8 py-6">
                      <div className="flex items-start gap-3">
                        <div className="w-1 h-12 bg-gradient-to-b from-primary via-orange-500 to-primary rounded-full mt-1 shadow-lg shadow-primary/50"></div>
                        <p className="text-xl sm:text-2xl font-medium leading-relaxed text-foreground">
                          {about.title}
                        </p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>

            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: about.bio }}
            />
          </div>

          <div className="mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-8 leading-tight">Areas of Expertise</h2>
            {(() => {
              const personalKeywords = [
                "yeti", "costco", "boston sports", "dad joke", "audio book",
                "getting 1%", "marathon training", "gear enthusiasm", "treasure hunt",
                "sports obsession", "joke delivery",
              ];
              const isPersonal = (skill: string) =>
                personalKeywords.some((kw) => skill.toLowerCase().includes(kw));
              const professional = about.skills.filter((s) => !isPersonal(s));
              const personal = about.skills.filter((s) => isPersonal(s));
              return (
                <>
                  <div className="flex flex-wrap gap-3 mb-10">
                    {professional.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-base px-5 py-2">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  {personal.length > 0 && (
                    <div>
                      <h3 className="font-headline text-xl font-semibold text-muted-foreground mb-4">
                        Off the Clock
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {personal.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-sm px-4 py-1.5 text-muted-foreground">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>

          <div className="glass-panel rounded-lg p-10">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-6 leading-tight">Let's Connect</h2>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              I'm always interested in discussing CX innovation, AI implementation strategies, or potential collaboration opportunities. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={about.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-contact-linkedin"
              >
                <Button variant="outline" className="gap-2" size="lg">
                  <Linkedin className="h-5 w-5" />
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
