import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Zap } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function Pricing() {
  const [_, navigate] = useLocation();
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const monthlyPrice = 14.99;
  const yearlyPrice = 99.00;
  const monthlySavings = ((monthlyPrice * 12) - yearlyPrice).toFixed(2);
  const percentSavings = Math.round(((monthlyPrice * 12 - yearlyPrice) / (monthlyPrice * 12)) * 100);

  const features = [
    "Access to all AI training materials",
    "Fundamentals, Advanced & Use Cases",
    "New content added monthly",
    "Download PDF guides",
    "Video tutorials & walkthroughs",
    "Real-world case studies",
    "Cancel anytime, no commitments",
  ];

  const handleSubscribe = () => {
    navigate(`/subscribe?plan=${billingPeriod}`);
  };

  return (
    <>
      <SEO 
        title="Pricing - AI Training Materials"
        description="Subscribe to access premium AI training materials. Choose between monthly ($14.99) or yearly ($99) plans."
        type="website"
      />
      
      <div className="min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[0.95] tracking-tight">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl md:text-2xl text-foreground max-w-2xl mx-auto leading-tight">
              Get unlimited access to premium AI training materials. 
              No hidden fees, cancel anytime.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-8 py-3 rounded-lg font-medium text-base transition-colors ${
                billingPeriod === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
              data-testid="button-monthly-plan"
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-8 py-3 rounded-lg font-medium text-base transition-colors relative ${
                billingPeriod === "yearly"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
              data-testid="button-yearly-plan"
            >
              Yearly
              <Badge className="ml-2 bg-green-500 text-white hover:bg-green-600">
                Save {percentSavings}%
              </Badge>
            </button>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Monthly Plan */}
            <Card className={`relative hover-elevate transition-all duration-300 ${billingPeriod === "monthly" ? "border-primary shadow-lg" : ""}`}>
              {billingPeriod === "monthly" && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Zap className="w-3 h-3 mr-1" />
                    Selected
                  </Badge>
                </div>
              )}
              <CardHeader className="p-8">
                <CardTitle className="text-3xl">Monthly</CardTitle>
                <CardDescription className="text-base">Pay month-to-month, cancel anytime</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">${monthlyPrice}</span>
                    <span className="text-lg text-muted-foreground">/month</span>
                  </div>
                  <p className="text-base text-muted-foreground mt-3">
                    Billed monthly, auto-renews
                  </p>
                </div>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleSubscribe}
                  variant={billingPeriod === "monthly" ? "default" : "outline"}
                  data-testid="button-subscribe-monthly"
                >
                  {billingPeriod === "monthly" ? "Get Started" : "Select Monthly"}
                </Button>
              </CardFooter>
            </Card>

            {/* Yearly Plan */}
            <Card className={`relative hover-elevate transition-all duration-300 ${billingPeriod === "yearly" ? "border-primary shadow-lg" : ""}`}>
              {billingPeriod === "yearly" && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Zap className="w-3 h-3 mr-1" />
                    Selected
                  </Badge>
                </div>
              )}
              <CardHeader className="p-8">
                <CardTitle className="text-3xl flex items-center gap-2">
                  Yearly
                  <Badge variant="secondary" className="text-green-600 bg-green-100 dark:bg-green-900/30">
                    Best Value
                  </Badge>
                </CardTitle>
                <CardDescription className="text-base">Save ${monthlySavings} compared to monthly</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">${yearlyPrice}</span>
                    <span className="text-lg text-muted-foreground">/year</span>
                  </div>
                  <p className="text-base text-muted-foreground mt-3">
                    Billed annually, auto-renews
                  </p>
                  <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-base text-green-700 dark:text-green-300 font-medium">
                      💰 Save ${monthlySavings}/year ({percentSavings}% off)
                    </p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleSubscribe}
                  variant={billingPeriod === "yearly" ? "default" : "outline"}
                  data-testid="button-subscribe-yearly"
                >
                  {billingPeriod === "yearly" ? "Get Started" : "Select Yearly"}
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* FAQ */}
          <div className="mt-20 max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12 leading-tight">Frequently Asked Questions</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-3">Can I cancel anytime?</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Yes! You can cancel your subscription at any time. Your access will continue until the end of your billing period.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Can I switch plans?</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Absolutely! You can upgrade or downgrade between monthly and yearly plans at any time from your billing dashboard.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">What payment methods do you accept?</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  We accept all major credit cards (Visa, Mastercard, American Express) and debit cards through our secure payment processor.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Is there a free trial?</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Currently, we don't offer a free trial, but we do offer a 30-day money-back guarantee if you're not satisfied.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
