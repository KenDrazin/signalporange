import { useState } from "react";
import { Link, useLocation } from "wouter";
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

export default function AIProductivityCheckout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    cardNumber: "",
    expiry: "",
    cvc: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === "cardNumber") {
      const formatted = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
      setFormData({ ...formData, [name]: formatted.slice(0, 19) });
    } else if (name === "expiry") {
      const cleaned = value.replace(/\D/g, "");
      if (cleaned.length >= 2) {
        setFormData({ ...formData, [name]: cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4) });
      } else {
        setFormData({ ...formData, [name]: cleaned });
      }
    } else if (name === "cvc") {
      setFormData({ ...formData, [name]: value.slice(0, 4) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.name || !formData.cardNumber || !formData.expiry || !formData.cvc) {
      toast({
        title: "Please fill all fields",
        description: "All payment information is required.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    localStorage.setItem("aiProductivity.purchased", "true");
    localStorage.setItem("aiProductivity.purchaseEmail", formData.email);
    localStorage.setItem("aiProductivity.purchaseDate", new Date().toISOString());
    
    setLocation("/ai-productivity/confirmation");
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
                      <span>Secure checkout • Instant delivery</span>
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
                      Payment Details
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

                      <Separator />

                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          name="cardNumber"
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                          data-testid="input-card"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            name="expiry"
                            type="text"
                            placeholder="MM/YY"
                            value={formData.expiry}
                            onChange={handleInputChange}
                            required
                            data-testid="input-expiry"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvc">CVC</Label>
                          <Input
                            id="cvc"
                            name="cvc"
                            type="text"
                            placeholder="123"
                            value={formData.cvc}
                            onChange={handleInputChange}
                            required
                            data-testid="input-cvc"
                          />
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        disabled={isProcessing}
                        data-testid="button-pay"
                      >
                        {isProcessing ? (
                          "Processing..."
                        ) : (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            Pay $19.99
                          </>
                        )}
                      </Button>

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
