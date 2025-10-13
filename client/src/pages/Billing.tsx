import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, CreditCard, Calendar, CheckCircle, AlertCircle } from "lucide-react";
import { SEO } from "@/components/SEO";
import { format } from "date-fns";
import type { PaidUser } from "@shared/schema";

export default function Billing() {
  const [_, navigate] = useLocation();

  const { data: user, isLoading } = useQuery<PaidUser>({
    queryKey: ["/api/paid-auth/user"],
  });

  useEffect(() => {
    if (user === null) {
      navigate("/training/login");
    }
  }, [user, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen py-16 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const isActiveSubscription = user.subscriptionStatus === "active";
  const renewalDate = user.subscriptionRenewalDate ? new Date(user.subscriptionRenewalDate) : null;
  const planDisplayName = user.subscriptionPlan === "yearly" ? "Yearly" : "Monthly";
  const planPrice = user.subscriptionPlan === "yearly" ? "$99.00/year" : "$14.99/month";

  const handleManageBilling = () => {
    // Mock Stripe Customer Portal (in production this would redirect to Stripe)
    alert("🔗 In production, this would redirect to Stripe Customer Portal where you can:\n\n✓ Update payment method\n✓ View invoices\n✓ Cancel subscription\n✓ Update billing information\n\nThis is a demo, so the portal is simulated.");
  };

  return (
    <>
      <SEO 
        title="Billing - Manage Your Subscription"
        description="Manage your AI training materials subscription, update payment methods, and view billing history."
        type="website"
      />
      
      <div className="min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Billing & Subscription
            </h1>
            <p className="text-muted-foreground">
              Manage your subscription and billing information
            </p>
          </div>

          {/* Current Plan */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Current Plan
                  </CardTitle>
                  <CardDescription>Your active subscription details</CardDescription>
                </div>
                {isActiveSubscription && (
                  <Badge className="bg-green-500 text-white hover:bg-green-600">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Plan Type</p>
                  <p className="text-2xl font-bold">{planDisplayName} Plan</p>
                  <p className="text-lg text-muted-foreground">{planPrice}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Next Billing Date
                  </p>
                  <p className="text-xl font-semibold">
                    {renewalDate ? format(renewalDate, "MMMM d, yyyy") : "N/A"}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Auto-renews on this date
                  </p>
                </div>
              </div>

              {user.subscriptionPlan === "monthly" && (
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    💡 <strong>Save 45%</strong> by switching to our yearly plan! That's ${((14.99 * 12) - 99).toFixed(2)} in savings.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your billing details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Name</p>
                  <p className="font-medium">{user.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              
              {user.stripeCustomerId && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Customer ID</p>
                  <p className="font-mono text-sm">{user.stripeCustomerId}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Billing Portal */}
          <Card>
            <CardHeader>
              <CardTitle>Manage Billing</CardTitle>
              <CardDescription>
                Update payment methods, view invoices, or cancel your subscription
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                size="lg" 
                className="w-full justify-between"
                onClick={handleManageBilling}
                data-testid="button-customer-portal"
              >
                <span>Open Customer Portal</span>
                <ExternalLink className="w-5 h-5" />
              </Button>
              
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Note:</strong> This is a demo environment. In production, clicking the button above would securely redirect you to Stripe's Customer Portal where you can manage all billing aspects.
                </p>
              </div>

              <div className="pt-4 border-t space-y-3">
                <h4 className="font-semibold text-sm">What you can do in the Customer Portal:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Update your credit card and payment information</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Download invoices and view billing history</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Switch between monthly and yearly plans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Cancel your subscription (access continues until period end)</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Help Section */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Need help with billing?{" "}
              <a href="/contact" className="text-primary hover:underline">
                Contact Support
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
