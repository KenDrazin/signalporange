import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  CheckCircle, 
  Download,
  ArrowRight,
  Sparkles,
  Mail,
  ArrowLeft
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function AIProductivityFree() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const subscribeMutation = useMutation({
    mutationFn: async (data: { email: string; name: string }) => {
      return apiRequest("POST", "/api/newsletter/subscribe", {
        email: data.email,
        name: data.name,
        source: "ai-productivity-free"
      });
    },
    onSuccess: () => {
      setLocation("/ai-productivity/free/success");
    },
    onError: (error: Error) => {
      toast({
        title: "Something went wrong",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }
    subscribeMutation.mutate({ email, name });
  };

  const prompts = [
    "Summarize this article in 3 bullet points",
    "Rewrite this email to sound more professional",
    "Create a weekly meal plan for a family of four",
    "Explain this topic like I'm completely new to it",
    "Draft a polite decline for this meeting request",
    "Help me plan my morning routine for better productivity",
    "Suggest 5 ways to improve this paragraph",
    "Create a simple budget breakdown for my monthly expenses",
    "Generate questions to ask in my next job interview",
    "Organize these notes into a clear outline"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="10 AI Prompts to Save You an Hour a Day | Signal Orange"
        description="Get 10 ready-to-use AI prompts for common everyday tasks. Free download — no strings attached."
      />
      <SiteHeader />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/ai-productivity" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to AI Productivity Guide
          </Link>

          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Left: Form */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-primary">Free Download</span>
                  </div>
                  <h1 className="font-headline text-2xl sm:text-3xl font-bold mb-3">
                    10 AI Prompts to Save You an Hour a Day
                  </h1>
                  <p className="text-muted-foreground mb-6">
                    Get instant access to 10 ready-to-use prompts for everyday tasks. 
                    Copy, paste, and start saving time today.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">First Name (optional)</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your first name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        data-testid="input-email"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full"
                      disabled={subscribeMutation.isPending}
                      data-testid="button-submit"
                    >
                      {subscribeMutation.isPending ? (
                        "Sending..."
                      ) : (
                        <>
                          <Mail className="mr-2 h-4 w-4" />
                          Send Me the Free Prompts
                        </>
                      )}
                    </Button>
                  </form>

                  <p className="text-xs text-center text-muted-foreground mt-4">
                    We respect your privacy. Unsubscribe anytime.
                  </p>
                </CardContent>
              </Card>

              {/* Right: Preview */}
              <div className="space-y-4">
                <h2 className="font-semibold text-lg">What's Inside:</h2>
                <div className="space-y-2">
                  {prompts.slice(0, 5).map((prompt, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{prompt}</span>
                    </div>
                  ))}
                  <div className="p-3 rounded-lg bg-muted/30 text-center text-sm text-muted-foreground">
                    + 5 more prompts included...
                  </div>
                </div>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="pt-6">
                    <p className="text-sm font-medium mb-2">Want the complete guide?</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get 40+ pages of practical AI training with examples, cheat sheets, and a 7-day action plan.
                    </p>
                    <Link href="/ai-productivity/checkout">
                      <Button variant="outline" size="sm" className="w-full">
                        Get Full Guide — $19.99
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
