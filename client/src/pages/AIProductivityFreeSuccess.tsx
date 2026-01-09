import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle, 
  Download,
  ArrowRight,
  Mail
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { generateFreePromptsPDF } from "@/lib/aiProductivityPDF";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function AIProductivityFreeSuccess() {
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await generateFreePromptsPDF();
      toast({
        title: "Download started",
        description: "Your PDF is downloading now.",
      });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast({
        title: "Download failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };
  const prompts = [
    { title: "Clarity Prompt", prompt: "I have a messy set of thoughts about [topic]. Help me organize them into a clear structure. Ask me clarifying questions first, then suggest how to arrange these ideas logically." },
    { title: "Email & Message Rewrite", prompt: "Rewrite this message to sound [more confident / warmer / more direct]. Keep my meaning but adjust the tone. Show me two versions so I can pick the right one." },
    { title: "Planning Prompt", prompt: "I need to [goal] within [timeframe]. Break this into a simple step-by-step plan with realistic phases. Flag anything I might be underestimating." },
    { title: "Decision Support", prompt: "I'm deciding between [Option A] and [Option B]. Give me three arguments for each. Then tell me what questions I should be asking myself to make this decision." },
    { title: "Learning Prompt", prompt: "Explain [topic] as if I'm smart but completely new to this field. Use one clear analogy. Then give me three follow-up questions I should ask to go deeper." },
    { title: "Time-Saving Work", prompt: "I need to [task] for [number] items. Here's an example of what the input looks like and what the output should be. Create a template or approach I can reuse." },
    { title: "Personal Life Organization", prompt: "Help me create a simple system for [task]. I want something I'll actually stick to, not an elaborate system. What's the minimum viable approach?" },
    { title: "Reflection & Thinking", prompt: "I'm trying to figure out [situation]. I think [your current thinking]. Play devil's advocate—challenge my assumptions and help me see what I might be missing." },
    { title: "Prompt Repair", prompt: "That response wasn't quite right. The problem is [what was wrong]. Keep [what was good] but change [what needs fixing]. Try again with those adjustments." },
    { title: "Daily Second Brain", prompt: "I'm doing a brain dump. Here's everything on my mind right now. Help me sort this into: things I can act on tomorrow, things that can wait, and things I should let go of." }
  ];

  return (
    <>
      <SEO 
        title="Your Free AI Prompts | Signal Orange"
        description="Download your free AI prompt cheat sheet."
      />
      
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Success Message */}
            <div className="text-center mb-12">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="font-headline text-3xl sm:text-4xl font-bold mb-4">
                Your Prompts Are Ready!
              </h1>
              <p className="text-lg text-muted-foreground mb-2">
                Check your inbox — we've also sent a copy to your email.
              </p>
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Mail className="h-4 w-4" />
                Didn't get it? Check your spam folder.
              </p>
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="mt-6"
                size="lg"
                data-testid="button-download-free-pdf"
              >
                <Download className="mr-2 h-5 w-5" />
                {isDownloading ? "Generating PDF..." : "Download PDF"}
              </Button>
            </div>

            {/* Prompts List */}
            <Card className="mb-8">
              <CardContent className="pt-6">
                <h2 className="font-headline text-xl font-bold mb-6">
                  10 AI Prompts to Save You an Hour a Day
                </h2>
                <div className="space-y-4">
                  {prompts.map((item, index) => (
                    <div 
                      key={index}
                      className="p-4 rounded-lg border bg-muted/20"
                      data-testid={`prompt-${index}`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                          {index + 1}
                        </span>
                        <h3 className="font-semibold">{item.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-8">
                        "{item.prompt}"
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upsell */}
            <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
              <CardContent className="pt-6 text-center">
                <h3 className="font-headline text-xl font-bold mb-3">
                  Ready for the Complete Guide?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Go beyond prompts. Learn AI fundamentals, get real-world examples, 
                  and follow a 7-day plan to transform how you work.
                </p>
                <Link href="/ai-productivity/checkout">
                  <Button size="lg" data-testid="button-upsell">
                    Get the Full Guide — $19.99
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <p className="text-xs text-muted-foreground mt-4">
                  30-40 page PDF • Lifetime access • One-time payment
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
