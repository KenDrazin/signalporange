import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { CreditCard, Lock } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function Subscribe() {
  const [_, navigate] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  // Get plan from URL params
  const params = new URLSearchParams(window.location.search);
  const plan = params.get("plan") || "monthly";
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    agreeToTerms: false,
  });

  const planDetails = plan === "yearly" 
    ? { price: "$99.00", interval: "year", description: "Billed annually" }
    : { price: "$14.99", interval: "month", description: "Billed monthly" };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      toast({
        title: "Terms Required",
        description: "Please agree to the terms of service and privacy policy",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Mock Stripe checkout - simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create paid user account with subscription
      const renewalDate = new Date();
      if (plan === "yearly") {
        renewalDate.setFullYear(renewalDate.getFullYear() + 1);
      } else {
        renewalDate.setMonth(renewalDate.getMonth() + 1);
      }

      await apiRequest("/api/subscribe", "POST", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        subscriptionPlan: plan,
        subscriptionRenewalDate: renewalDate.toISOString(),
        // Mock Stripe IDs (these would be real in production)
        stripeCustomerId: `cus_mock_${Date.now()}`,
        stripeSubscriptionId: `sub_mock_${Date.now()}`,
      });

      // Invalidate queries
      await queryClient.invalidateQueries({ queryKey: ["/api/paid-auth/user"] });

      toast({
        title: "Welcome! 🎉",
        description: "Your subscription is active. Redirecting to training materials...",
      });

      // Redirect to welcome page
      setTimeout(() => {
        navigate("/welcome");
      }, 1500);

    } catch (error: any) {
      toast({
        title: "Subscription Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + (v.length > 2 ? "/" + v.substring(2, 4) : "");
    }
    return v;
  };

  return (
    <>
      <SEO 
        title="Subscribe - AI Training Materials"
        description={`Subscribe to access premium AI training materials. ${planDetails.price}/${planDetails.interval}`}
        type="website"
      />
      
      <div className="min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Complete Your Subscription
            </h1>
            <p className="text-muted-foreground">
              Secure checkout powered by mock Stripe (demo)
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="md:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="capitalize">{plan} Plan</span>
                    <span className="font-semibold">{planDetails.price}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {planDetails.description}
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between font-bold">
                      <span>Total Due Today</span>
                      <span>{planDetails.price}</span>
                    </div>
                  </div>
                  <div className="bg-muted p-3 rounded-lg text-sm">
                    <p className="font-medium mb-1">What's Included:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>✓ All training materials</li>
                      <li>✓ New content monthly</li>
                      <li>✓ Download guides & videos</li>
                      <li>✓ Cancel anytime</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Checkout Form */}
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Information</CardTitle>
                  <CardDescription>
                    This is a demo checkout. Use any test card details.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Account Info */}
                    <div className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        Account Information
                      </h3>
                      <div className="grid gap-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            type="text"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            data-testid="input-name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            data-testid="input-email"
                          />
                        </div>
                        <div>
                          <Label htmlFor="password">Password</Label>
                          <Input
                            id="password"
                            type="password"
                            placeholder="Create a secure password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                            minLength={8}
                            data-testid="input-password"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Payment Info */}
                    <div className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        Payment Details (Demo)
                      </h3>
                      <div className="grid gap-4">
                        <div>
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            type="text"
                            placeholder="4242 4242 4242 4242"
                            value={formData.cardNumber}
                            onChange={(e) => setFormData({ 
                              ...formData, 
                              cardNumber: formatCardNumber(e.target.value)
                            })}
                            maxLength={19}
                            required
                            data-testid="input-card-number"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="cardExpiry">Expiry</Label>
                            <Input
                              id="cardExpiry"
                              type="text"
                              placeholder="MM/YY"
                              value={formData.cardExpiry}
                              onChange={(e) => setFormData({ 
                                ...formData, 
                                cardExpiry: formatExpiry(e.target.value)
                              })}
                              maxLength={5}
                              required
                              data-testid="input-card-expiry"
                            />
                          </div>
                          <div>
                            <Label htmlFor="cardCvc">CVC</Label>
                            <Input
                              id="cardCvc"
                              type="text"
                              placeholder="123"
                              value={formData.cardCvc}
                              onChange={(e) => setFormData({ 
                                ...formData, 
                                cardCvc: e.target.value.replace(/\D/g, "")
                              })}
                              maxLength={4}
                              required
                              data-testid="input-card-cvc"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="terms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => 
                          setFormData({ ...formData, agreeToTerms: checked as boolean })
                        }
                        data-testid="checkbox-terms"
                      />
                      <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                        I agree to the{" "}
                        <a href="/terms" className="text-primary hover:underline" target="_blank">
                          Terms of Service
                        </a>{" "}
                        and{" "}
                        <a href="/privacy" className="text-primary hover:underline" target="_blank">
                          Privacy Policy
                        </a>
                      </Label>
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isLoading}
                      data-testid="button-complete-subscription"
                    >
                      {isLoading ? (
                        "Processing..."
                      ) : (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          Complete Subscription - {planDetails.price}
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      🔒 Secure checkout • Cancel anytime • 30-day money-back guarantee
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
