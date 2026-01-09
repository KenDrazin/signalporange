import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle, 
  Download,
  Mail,
  ArrowRight,
  FileText,
  BookOpen,
  Sparkles,
  Loader2
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { generateAIProductivityPDF } from "@/lib/aiProductivityPDF";
import { useToast } from "@/hooks/use-toast";

export default function AIProductivityConfirmation() {
  const [email, setEmail] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(true);
  const [verified, setVerified] = useState(false);
  const { toast } = useToast();
  const searchString = useSearch();

  useEffect(() => {
    const verifyPurchase = async () => {
      const params = new URLSearchParams(searchString);
      const sessionId = params.get("session_id");
      const isPromo = params.get("promo") === "true";
      const purchaseId = params.get("purchaseId");

      if (isPromo && purchaseId) {
        try {
          const response = await fetch(`/api/purchases/verify/${purchaseId}`);
          const data = await response.json();

          if (data.verified) {
            setVerified(true);
            setEmail(data.email || "");
            localStorage.setItem("aiProductivity.purchaseId", purchaseId);
            localStorage.setItem("aiProductivity.purchaseType", "promo");
            localStorage.setItem("aiProductivity.purchaseDate", new Date().toISOString());
          }
        } catch (error) {
          console.error("Error verifying promo purchase:", error);
        }
        setIsVerifying(false);
        return;
      }

      if (sessionId) {
        try {
          const response = await fetch(`/api/stripe/verify-purchase/${sessionId}`);
          const data = await response.json();

          if (data.verified) {
            setVerified(true);
            setEmail(data.email || "");
            localStorage.setItem("aiProductivity.sessionId", sessionId);
            localStorage.setItem("aiProductivity.purchaseType", "paid");
            localStorage.setItem("aiProductivity.purchaseDate", new Date().toISOString());
          }
        } catch (error) {
          console.error("Error verifying purchase:", error);
        }
      } else {
        // Try to verify using stored purchase ID (server-side verification required)
        const storedPurchaseId = localStorage.getItem("aiProductivity.purchaseId");
        const storedSessionId = localStorage.getItem("aiProductivity.sessionId");
        
        if (storedPurchaseId) {
          try {
            const response = await fetch(`/api/purchases/verify/${storedPurchaseId}`);
            const data = await response.json();
            if (data.verified) {
              setVerified(true);
              setEmail(data.email || "");
            }
          } catch {
            // Failed to verify, access denied
          }
        } else if (storedSessionId) {
          try {
            const response = await fetch(`/api/stripe/verify-purchase/${storedSessionId}`);
            const data = await response.json();
            if (data.verified) {
              setVerified(true);
              setEmail(data.email || "");
            }
          } catch {
            // Failed to verify, access denied
          }
        }
      }
      setIsVerifying(false);
    };

    verifyPurchase();
  }, [searchString]);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await generateAIProductivityPDF();
      toast({
        title: "Download started",
        description: "Your PDF is downloading now.",
      });
    } catch {
      toast({
        title: "Download failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const nextSteps = [
    {
      icon: Download,
      title: "Download Your Guide",
      description: "Click the button above to get your PDF instantly."
    },
    {
      icon: BookOpen,
      title: "Start with Day 1",
      description: "Open the guide and follow the 7-day plan to build your AI skills."
    },
    {
      icon: Sparkles,
      title: "Use the Prompts",
      description: "Copy the cheat sheet prompts and start saving time today."
    }
  ];

  if (isVerifying) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Verifying your purchase...</p>
        </div>
      </div>
    );
  }

  if (!verified) {
    return (
      <>
        <SEO 
          title="Purchase Not Found | AI for Everyday Productivity"
          description="We couldn't verify your purchase."
        />
        <div className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto text-center">
              <h1 className="font-headline text-2xl font-bold mb-4">Purchase Not Found</h1>
              <p className="text-muted-foreground mb-6">
                We couldn't verify your purchase. If you completed a payment, please check your email or contact support.
              </p>
              <Link href="/ai-productivity">
                <Button>Return to Product Page</Button>
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO 
        title="Purchase Complete | AI for Everyday Productivity"
        description="Thank you for your purchase. Download your AI guide now."
      />
      
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Success Message */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="font-headline text-3xl sm:text-4xl font-bold mb-4">
                {new URLSearchParams(searchString).get("promo") === "true"
                  ? "Promo Code Redeemed!"
                  : "Thank You for Your Purchase!"}
              </h1>
              <p className="text-lg text-muted-foreground">
                Your guide is ready to download.
              </p>
              {email && (
                <p className="text-sm text-muted-foreground mt-2 flex items-center justify-center gap-2">
                  <Mail className="h-4 w-4" />
                  A confirmation has been sent to {email}
                </p>
              )}
            </div>

            {/* Download Card */}
            <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-24 h-32 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="h-12 w-12 text-primary" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="font-headline text-xl font-bold mb-2">
                      AI for Everyday Productivity
                    </h2>
                    <p className="text-muted-foreground mb-4">
                      Your complete guide to working smarter with AI
                    </p>
                    <Button 
                      size="lg" 
                      onClick={handleDownload}
                      disabled={isDownloading}
                      data-testid="button-download"
                    >
                      {isDownloading ? (
                        "Preparing Download..."
                      ) : (
                        <>
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF Now
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="mb-8">
              <CardContent className="pt-6">
                <h3 className="font-headline text-lg font-bold mb-6">What to Do Next</h3>
                <div className="space-y-6">
                  {nextSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <step.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Explore More */}
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="font-headline text-lg font-bold mb-3">
                  Continue Your AI Journey
                </h3>
                <p className="text-muted-foreground mb-6">
                  Explore more resources on Signal Orange to level up your AI skills.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/ai-literacy">
                    <Button variant="outline" data-testid="button-ai-literacy">
                      AI Literacy Program
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/blog/tech">
                    <Button variant="ghost" data-testid="button-blog">
                      Read the Tech Blog
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
