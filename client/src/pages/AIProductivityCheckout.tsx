import { useState, useEffect } from "react";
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
  Shield,
  Tag,
  Loader2,
  ShieldCheck
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { getStoredUTMParams, captureUTMParams } from "@/lib/utm";

export default function AIProductivityCheckout() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoValidating, setPromoValidating] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [validPromoCodeId, setValidPromoCodeId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    email: "",
    name: ""
  });

  useEffect(() => {
    captureUTMParams();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      toast({
        title: "Enter a promo code",
        description: "Please enter a promo code to apply.",
        variant: "destructive",
      });
      return;
    }

    setPromoValidating(true);
    try {
      const response = await apiRequest("POST", "/api/promo/validate", {
        code: promoCode.trim().toUpperCase(),
      });
      const data = await response.json();

      if (data.valid) {
        setPromoApplied(true);
        setValidPromoCodeId(data.promoCodeId);
        toast({
          title: "Promo code applied!",
          description: "Your discount has been applied. Complete the form to get free access.",
        });
      } else {
        toast({
          title: "Invalid promo code",
          description: data.message || "This promo code is not valid.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Error",
        description: "Could not validate promo code. Please try again.",
        variant: "destructive",
      });
    } finally {
      setPromoValidating(false);
    }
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
      if (promoApplied && validPromoCodeId) {
        const response = await apiRequest("POST", "/api/promo/redeem", {
          code: promoCode.trim().toUpperCase(),
          email: formData.email,
          name: formData.name,
        });
        
        const data = await response.json();
        
        if (data.success) {
          setLocation(`/ai-productivity/confirmation?promo=true&purchaseId=${data.purchaseId}`);
        } else {
          throw new Error(data.message || "Promo redemption failed");
        }
      } else {
        const utmData = getStoredUTMParams();
        const response = await apiRequest("POST", "/api/stripe/create-checkout-session", {
          email: formData.email,
          name: formData.name,
          utm: utmData,
        });
        
        const data = await response.json();
        
        if (data.url) {
          window.location.href = data.url;
        } else {
          throw new Error("No checkout URL returned");
        }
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
    "Download once, keep forever"
  ];

  return (
    <>
      <SEO 
        title="Checkout | AI for Everyday Productivity"
        description="Complete your purchase of AI for Everyday Productivity."
      />
      
      <div className="py-12">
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

                    {promoApplied && (
                      <div className="flex justify-between items-center text-sm text-green-600 dark:text-green-400">
                        <span className="flex items-center gap-2">
                          <Tag className="h-4 w-4" />
                          Promo: {promoCode.toUpperCase()}
                        </span>
                        <span>-$19.99</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center font-semibold text-lg">
                      <span>Total</span>
                      <span>{promoApplied ? "$0.00 USD" : "$19.99 USD"}</span>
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

                      <Separator className="my-4" />

                      <div className="space-y-2">
                        <Label htmlFor="promo" className="flex items-center gap-2">
                          <Tag className="h-4 w-4" />
                          Promo Code (Optional)
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            id="promo"
                            type="text"
                            placeholder="Enter code"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                            disabled={promoApplied}
                            data-testid="input-promo"
                            className="flex-1"
                          />
                          <Button
                            type="button"
                            variant={promoApplied ? "secondary" : "outline"}
                            onClick={handleApplyPromo}
                            disabled={promoValidating || promoApplied}
                            data-testid="button-apply-promo"
                          >
                            {promoValidating ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : promoApplied ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              "Apply"
                            )}
                          </Button>
                        </div>
                        {promoApplied && (
                          <p className="text-xs text-green-600 dark:text-green-400">
                            Promo code applied - Free access granted!
                          </p>
                        )}
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        disabled={isProcessing}
                        data-testid="button-pay"
                      >
                        {isProcessing ? (
                          promoApplied ? "Processing..." : "Redirecting to checkout..."
                        ) : promoApplied ? (
                          <>
                            <Download className="mr-2 h-4 w-4" />
                            Get Free Access
                          </>
                        ) : (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            Continue to Payment
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-center text-muted-foreground">
                        {promoApplied 
                          ? "Your promo code grants you free access - no payment required!"
                          : "You'll be redirected to Stripe's secure checkout to complete payment"}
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

                      {/* Money-back guarantee */}
                      <div className="mt-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                        <div className="flex items-center gap-2 text-center justify-center">
                          <ShieldCheck className="h-4 w-4 text-green-600 dark:text-green-400" />
                          <span className="text-sm font-medium text-green-700 dark:text-green-300">
                            30-Day Money-Back Guarantee
                          </span>
                        </div>
                        <p className="text-xs text-center text-muted-foreground mt-1">
                          Not satisfied? Get a full refund, no questions asked.
                        </p>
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
      </div>
    </>
  );
}
