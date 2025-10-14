import { useState, useRef } from "react";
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
import { CheckCircle2, BookOpen, Rocket, Award, Download, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const leadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
});

type LeadFormData = z.infer<typeof leadSchema>;

export default function AIGuideLanding() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLDivElement>(null);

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
      // Focus on success message for screen readers
      setTimeout(() => {
        formRef.current?.focus();
      }, 100);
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

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  return (
    <>
      <SEO
        title="Free AI Learning Guide 2025 | Signal Orange"
        description="Download the Signal Orange 2025 AI Learning Guide - a free resource with curated training programs from MIT, Microsoft, Harvard, and Google to help you master AI."
      />

      <div className="min-h-screen bg-gradient-to-b from-background to-accent/5">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">100% Free • No Credit Card Required</span>
            </div>

            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.95] tracking-tight">
              The Signal Orange<br />
              <span className="text-primary">2025 AI Learning Guide</span>
            </h1>

            <p className="text-2xl md:text-3xl font-medium text-foreground max-w-3xl mx-auto mb-12 leading-tight">
              From zero to AI expert—your complete roadmap to mastering artificial intelligence
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-base text-foreground mb-16">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="font-medium">10 Free Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="font-medium">MIT • Harvard • Google</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="font-medium">Hands-On Projects</span>
              </div>
            </div>

            {/* Download Form or Success Message */}
            <div ref={formRef} tabIndex={-1} className="outline-none">
              {!submitted ? (
                <Card className="max-w-lg mx-auto glass-medium liquid-glow-primary">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-6">Get Your Free Guide Now</h3>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base font-medium">Your Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="John Doe" 
                                  {...field} 
                                  data-testid="input-name"
                                  className="h-12 text-base"
                                />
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
                              <FormLabel className="text-base font-medium">Email Address</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="you@example.com" 
                                  {...field} 
                                  data-testid="input-email"
                                  className="h-12 text-base"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full h-12 text-base font-semibold"
                          size="lg"
                          disabled={submitLeadMutation.isPending}
                          data-testid="button-download"
                        >
                          {submitLeadMutation.isPending ? "Sending..." : "Download Free Guide"}
                          <Download className="ml-2 h-5 w-5" />
                        </Button>

                        <p className="text-sm text-muted-foreground text-center pt-2">
                          We respect your privacy. Unsubscribe anytime.
                        </p>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              ) : (
                <Card className="max-w-lg mx-auto glass-medium liquid-glow-primary" role="alert" aria-live="polite">
                  <CardContent className="p-8 text-center">
                    <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" aria-hidden="true" />
                    <h3 className="text-3xl font-bold mb-3">Check Your Email!</h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      We've sent your AI Learning Guide to <strong className="text-foreground">{form.getValues("email")}</strong>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Don't see it? Check your spam folder or contact us for help.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* What's Inside Section */}
        <section className="py-20 px-4 md:px-8 bg-card/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16 leading-tight">
              What's Inside the Guide
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="glass-card hover-elevate transition-all duration-300">
                <CardContent className="p-8">
                  <BookOpen className="w-14 h-14 text-primary mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Start Smart</h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    Build your foundation with courses from MIT and Harvard. Learn how AI works and understand the core concepts that power modern AI systems.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card hover-elevate transition-all duration-300">
                <CardContent className="p-8">
                  <Rocket className="w-14 h-14 text-primary mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Build Fast</h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    Apply your knowledge through hands-on training from Google, Microsoft, and DeepLearning.AI. Create real applications and build your portfolio.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card hover-elevate transition-all duration-300">
                <CardContent className="p-8">
                  <Award className="w-14 h-14 text-primary mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Lead Wisely</h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    Focus on responsible AI, leadership, and strategy. Learn how to lead AI initiatives and make ethical decisions in your organization.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16 leading-tight">
              Why This Guide Works
            </h2>

            <div className="space-y-6">
              <Card className="hover-elevate transition-all duration-300">
                <CardContent className="flex gap-6 p-6">
                  <CheckCircle2 className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-3">Curated for Results</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      Hand-picked 10 free programs from trusted sources like MIT, Microsoft, Harvard, and Google—so you don't waste time searching.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300">
                <CardContent className="flex gap-6 p-6">
                  <CheckCircle2 className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-3">Clear Learning Path</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      A simple 3-stage roadmap helps you track progress and know exactly what to learn next—from basics to leadership.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300">
                <CardContent className="flex gap-6 p-6">
                  <CheckCircle2 className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-3">Practical & Actionable</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      Includes tools, book recommendations, podcast suggestions, and a printable course tracker to measure your progress.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300">
                <CardContent className="flex gap-6 p-6">
                  <CheckCircle2 className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-3">Real-World Application</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      Each course connects to practical use cases—so you can apply what you learn immediately at work.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {!submitted && (
          <section className="py-20 px-4 md:px-8 bg-card/30">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Ready to Master AI?
              </h2>
              <p className="text-xl md:text-2xl text-foreground mb-10 leading-relaxed">
                Download your free guide and start your AI learning journey today
              </p>
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold"
                onClick={scrollToForm}
                data-testid="button-scroll-to-form"
              >
                Get Your Free Guide
                <Download className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
