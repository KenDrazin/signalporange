import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Podcast as PodcastIcon, Bell } from "lucide-react";

export default function Podcast() {
  return (
    <div className="min-h-screen">
      <SEO 
        title="Podcast - Coming Soon" 
        description="Subscribe to get notified when our podcast on CX AI and contact center innovation launches" 
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-10 inline-flex items-center justify-center w-32 h-32 rounded-full bg-primary/10">
            <PodcastIcon className="w-16 h-16 text-primary" />
          </div>
          
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight leading-[0.95]">
            Podcast <span className="text-primary">Coming Soon</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground mb-12 leading-tight max-w-3xl mx-auto">
            Join me for deep conversations about CX AI, contact center innovation, 
            and the future of customer experience. Episodes launching soon.
          </p>
          
          <div className="glass-panel p-10 md:p-12 mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8 leading-tight">What to Expect</h2>
            <div className="space-y-6 text-left max-w-2xl mx-auto">
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-base text-muted-foreground leading-relaxed">
                  <strong className="text-foreground text-lg">Expert Interviews:</strong> Conversations with industry leaders shaping the future of customer experience
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-base text-muted-foreground leading-relaxed">
                  <strong className="text-foreground text-lg">Tech Deep Dives:</strong> Exploring AI, automation, and emerging technologies in contact centers
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-base text-muted-foreground leading-relaxed">
                  <strong className="text-foreground text-lg">Strategy Sessions:</strong> Practical insights for CX leaders navigating digital transformation
                </p>
              </div>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="gap-2"
            data-testid="button-notify"
          >
            <Bell className="w-5 h-5" />
            Notify Me at Launch
          </Button>
          
          <p className="mt-6 text-base text-muted-foreground">
            We'll send you an email when the first episode goes live
          </p>
        </div>
      </div>
    </div>
  );
}
