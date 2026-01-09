import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle, 
  CreditCard,
  Lock,
  ArrowLeft,
  FileText,
  Download,
  Shield
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function AIProductivityCheckout() {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    email: "",
    name: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.name) {
      toast({
        title: "Please fill all fields",
        description: "Email and name are required.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      const response = await apiRequest("POST", "/api/stripe/create-checkout-session", {
        email: formData.email,
        name: formData.name,
      });
      
      const data = await response.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Checkout failed",
        description: "There was a problem processing your request. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const includedItems = [
    "Complete 30-40 page PDF guide",
    "Real-world examples with prompts",
    "Daily prompt cheat sheets",
    "7-day getting started plan",
    "Lifetime access to updates"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="Checkout | AI for Everyday Productivity"
        description="Complete your purchase of AI for Everyday Productivity."
      />
      <SiteHeader />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/ai-productivity" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to product page
          </Link>

          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Order Summary */}
              <div className="order-2 lg:order-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Order Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="w-12 h-16 bg-primary/10 rounded flex items-center justify-center">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">AI for Everyday Productivity</h3>
                        <p className="text-sm text-muted-foreground">Digital PDF Guide</p>
                      </div>
                      <p className="font-semibold">$19.99</p>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">What's included:</h4>
                      {includedItems.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center font-semibold text-lg">
                      <span>Total</span>
                      <span>$19.99 USD</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Lock className="h-3 w-3" />
                      <span>Secure checkout powered by Stripe</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Form */}
              <div className="order-1 lg:order-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Your Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          data-testid="input-email"
                        />
                        <p className="text-xs text-muted-foreground">
                          Your download link will be sent here
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          data-testid="input-name"
                        />
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        disabled={isProcessing}
                        data-testid="button-pay"
                      >
                        {isProcessing ? (
                          "Redirecting to checkout..."
                        ) : (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            Continue to Payment
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-center text-muted-foreground">
                        You'll be redirected to Stripe's secure checkout to complete payment
                      </p>

                      <div className="flex items-center justify-center gap-4 pt-2">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Shield className="h-3 w-3" />
                          <span>SSL Encrypted</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Download className="h-3 w-3" />
                          <span>Instant Download</span>
                        </div>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  By completing this purchase, you agree to our Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
