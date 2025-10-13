import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Video, FileText, ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function Welcome() {
  const [_, navigate] = useLocation();

  const { data: user } = useQuery({
    queryKey: ["/api/paid-auth/user"],
  });

  useEffect(() => {
    // Redirect to login if not authenticated
    if (user === null) {
      navigate("/training/login");
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <>
      <SEO 
        title="Welcome - AI Training Materials"
        description="Welcome to your AI training materials subscription. Start learning today!"
        type="website"
      />
      
      <div className="min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Welcome to Signal Orange! 🎉
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your subscription is active. You now have full access to all AI training materials.
            </p>
          </div>

          {/* What's Included */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What's Included in Your Subscription</CardTitle>
              <CardDescription>
                Everything you need to master AI for customer experience
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Fundamentals</h3>
                  <p className="text-sm text-muted-foreground">
                    Core concepts and foundations of AI in CX
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Video Tutorials</h3>
                  <p className="text-sm text-muted-foreground">
                    Step-by-step walkthroughs and demonstrations
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">PDF Guides</h3>
                  <p className="text-sm text-muted-foreground">
                    Downloadable resources and cheat sheets
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>
                Begin your learning journey today
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                size="lg" 
                className="w-full justify-between"
                onClick={() => navigate("/training")}
                data-testid="button-browse-materials"
              >
                <span>Browse Training Materials</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full justify-between"
                onClick={() => navigate("/billing")}
                data-testid="button-manage-subscription"
              >
                <span>Manage Your Subscription</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
            </CardContent>
          </Card>

          {/* Support */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Need help? Contact us at{" "}
              <a href="mailto:support@signalorange.com" className="text-primary hover:underline">
                support@signalorange.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
