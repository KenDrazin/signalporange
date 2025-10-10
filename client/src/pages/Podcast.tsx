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
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10">
            <PodcastIcon className="w-12 h-12 text-primary" />
          </div>
          
          <h1 className="font-headline text-5xl font-bold mb-6 tracking-tight">
            Podcast <span className="text-primary">Coming Soon</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Join me for deep conversations about CX AI, contact center innovation, 
            and the future of customer experience. Episodes launching soon.
          </p>
          
          <div className="glass-panel p-8 mb-8">
            <h2 className="font-headline text-2xl font-bold mb-4">What to Expect</h2>
            <div className="space-y-4 text-left">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Expert Interviews:</strong> Conversations with industry leaders shaping the future of customer experience
                </p>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Tech Deep Dives:</strong> Exploring AI, automation, and emerging technologies in contact centers
                </p>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Strategy Sessions:</strong> Practical insights for CX leaders navigating digital transformation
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
          
          <p className="mt-4 text-sm text-muted-foreground">
            We'll send you an email when the first episode goes live
          </p>
        </div>
      </div>
    </div>
  );
}
