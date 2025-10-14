import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, BookOpen, Rocket, Award, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const leadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
});

type LeadFormData = z.infer<typeof leadSchema>;

export default function AIGuideLanding() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const submitLeadMutation = useMutation({
    mutationFn: async (data: LeadFormData) => {
      return await apiRequest("POST", "/api/leads", { ...data, source: "ai-guide" });
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Success!",
        description: "Check your email for the download link.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: LeadFormData) => {
    submitLeadMutation.mutate(data);
  };

  return (
    <>
      <SEO
        title="Free AI Learning Guide 2025 | Signal Orange"
        description="Download the Signal Orange 2025 AI Learning Guide - a free resource with curated training programs from MIT, Microsoft, Harvard, and Google to help you master AI."
        canonical="https://signalorange.com/ai-guide"
      />

      <div className="min-h-screen bg-gradient-to-b from-background to-accent/5">
        {/* Hero Section */}
        <section className="relative py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-semibold">100% Free • No Credit Card Required</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              The Signal Orange 2025 AI Learning Guide
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Your complete roadmap to understanding and applying artificial intelligence—curated by Ken Drazin
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mb-12">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>10 Free Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>MIT • Harvard • Google</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Hands-On Projects</span>
              </div>
            </div>

            {/* Download Form or Success Message */}
            {!submitted ? (
              <Card className="max-w-md mx-auto border-2 border-primary/20">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4">Get Your Free Guide Now</h3>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} data-testid="input-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="you@example.com" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={submitLeadMutation.isPending}
                        data-testid="button-download"
                      >
                        {submitLeadMutation.isPending ? "Sending..." : "Download Free Guide"}
                        <Download className="ml-2 h-4 w-4" />
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        We respect your privacy. Unsubscribe anytime.
                      </p>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            ) : (
              <Card className="max-w-md mx-auto border-2 border-primary">
                <CardContent className="pt-6 text-center">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">Check Your Email!</h3>
                  <p className="text-muted-foreground mb-4">
                    We've sent your AI Learning Guide to <strong>{form.getValues("email")}</strong>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Don't see it? Check your spam folder or contact us for help.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        {/* What's Inside Section */}
        <section className="py-16 px-4 md:px-8 bg-card/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What's Inside the Guide</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-primary/20">
                <CardContent className="pt-6">
                  <BookOpen className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Start Smart</h3>
                  <p className="text-muted-foreground">
                    Build your foundation with courses from MIT and Harvard. Learn how AI works and understand the core concepts that power modern AI systems.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="pt-6">
                  <Rocket className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Build Fast</h3>
                  <p className="text-muted-foreground">
                    Apply your knowledge through hands-on training from Google, Microsoft, and DeepLearning.AI. Create real applications and build your portfolio.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="pt-6">
                  <Award className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Lead Wisely</h3>
                  <p className="text-muted-foreground">
                    Focus on responsible AI, leadership, and strategy. Learn how to lead AI initiatives and make ethical decisions in your organization.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why This Guide Works
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Curated for Results</h3>
                  <p className="text-muted-foreground">
                    Ken Drazin hand-picked 10 free programs from trusted sources like MIT, Microsoft, Harvard, and Google—so you don't waste time searching.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Clear Learning Path</h3>
                  <p className="text-muted-foreground">
                    A simple 3-stage roadmap helps you track progress and know exactly what to learn next—from basics to leadership.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Practical & Actionable</h3>
                  <p className="text-muted-foreground">
                    Includes tools, book recommendations, podcast suggestions, and a printable course tracker to measure your progress.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Real-World Application</h3>
                  <p className="text-muted-foreground">
                    Each course connects to practical use cases—so you can apply what you learn immediately at work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {!submitted && (
          <section className="py-16 px-4 md:px-8 bg-primary/5">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Master AI?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Download your free guide and start your AI learning journey today
              </p>
              <Button
                size="lg"
                onClick={() => {
                  document.querySelector('input[data-testid="input-name"]')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                  });
                }}
                data-testid="button-scroll-to-form"
              >
                Get Your Free Guide
                <Download className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
