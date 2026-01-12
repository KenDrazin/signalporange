import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Clock, 
  Zap, 
  BookOpen, 
  Target,
  Users,
  Shield,
  Download,
  ArrowRight,
  Sparkles,
  Brain,
  Calendar,
  Mail,
  DollarSign,
  GraduationCap,
  FileText,
  ShieldCheck,
  Lock,
  HelpCircle
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEO } from "@/components/SEO";
import { useEffect, useState } from "react";
import { captureUTMParams } from "@/lib/utm";
import { ExitIntentPopup } from "@/components/ExitIntentPopup";
import { LaunchPriceBanner } from "@/components/LaunchPriceBanner";

export default function AIProductivity() {
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  useEffect(() => {
    captureUTMParams();
    
    const handleScroll = () => {
      setShowMobileCTA(window.scrollY > 400);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const learningOutcomes = [
    "Understand what AI is and isn't — in plain English",
    "Know the core AI terms everyone's using",
    "Confidently use AI for everyday tasks",
    "Write simple, effective prompts that get results",
    "Apply AI immediately at work and home"
  ];

  const whatYouGet = [
    { icon: FileText, text: "30-40 page practical PDF guide" },
    { icon: Target, text: "Real-world examples with prompts" },
    { icon: Zap, text: "Daily prompt cheat sheets" },
    { icon: Calendar, text: "7-day getting started plan" },
    { icon: Download, text: "Lifetime access — download anytime" }
  ];

  const whoIsFor = [
    { icon: Users, title: "Busy Professionals", desc: "Streamline emails, planning, and daily tasks" },
    { icon: GraduationCap, title: "Curious Beginners", desc: "No tech background needed — start from zero" },
    { icon: Clock, title: "Time-Strapped Parents", desc: "Meal plans, homework help, and organization" },
    { icon: Brain, title: "Lifelong Learners", desc: "Understand AI before it changes everything" }
  ];

  const useCases = [
    { icon: Mail, title: "Work Emails", desc: "Draft, edit, and respond faster" },
    { icon: Calendar, title: "Schedule Planning", desc: "Organize your week in minutes" },
    { icon: DollarSign, title: "Personal Finance", desc: "Understand budgets and decisions" },
    { icon: BookOpen, title: "Learning New Skills", desc: "Get explanations that make sense" }
  ];

  const faqs = [
    {
      question: "Do I need any technical background to use this guide?",
      answer: "Not at all. This guide is written specifically for beginners with zero technical experience. Everything is explained in plain English with step-by-step instructions anyone can follow."
    },
    {
      question: "Which AI tools does this cover?",
      answer: "The guide focuses on the most popular and accessible AI assistants: ChatGPT, Claude, and Google Gemini. These are free to use and work right in your web browser — no special software needed."
    },
    {
      question: "Will this work for my specific job or situation?",
      answer: "Yes! The prompts and techniques are designed for universal tasks: emails, planning, research, writing, and problem-solving. Whether you're a manager, parent, student, or retiree, you'll find practical applications."
    },
    {
      question: "How is this different from free tutorials online?",
      answer: "Free tutorials are often scattered, outdated, or overly technical. This guide is a complete, structured system with 50+ ready-to-use prompts you can copy and paste immediately. It saves you hours of trial and error."
    },
    {
      question: "What format is the guide in?",
      answer: "It's a downloadable PDF (30-40 pages) that you can read on any device, print out, or reference anytime. Once you purchase, you have lifetime access to download it whenever you need."
    },
    {
      question: "What if it doesn't work for me?",
      answer: "We offer a 30-day money-back guarantee, no questions asked. If you're not satisfied for any reason, just email us and we'll refund your purchase in full."
    }
  ];

  return (
    <>
      <SEO 
        title="AI for Everyday Productivity | Signal Orange"
        description="A simple, practical guide to working smarter with AI. Save time, reduce stress, and get more done — no tech background needed."
      />

      <ExitIntentPopup />
      <LaunchPriceBanner />
      
      <div className="bg-background">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="outline" className="mb-6 text-primary border-primary">
                New Digital Guide
              </Badge>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Work Smarter Every Day <span className="text-primary">with AI</span>
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                A simple, practical guide to saving time and reducing stress with AI. 
                No jargon. No hype. Just results you can use today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/ai-productivity/checkout">
                  <Button size="lg" className="text-lg px-8 py-6" data-testid="button-hero-cta">
                    Get the Guide — $19.99
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <p className="text-sm text-muted-foreground">
                  One-time payment • Instant download • Lifetime access
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Problem → Solution */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold mb-6">
                AI Feels Overwhelming. It Doesn't Have to Be.
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Everyone's talking about AI, but most guides are written for engineers — 
                  not for everyday people who just want to <strong className="text-foreground">get things done</strong>.
                </p>
                <p>
                  This guide cuts through the noise. In plain language, you'll learn 
                  exactly how to use AI for real tasks: emails, planning, learning, organizing — 
                  and more.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Learn */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
                What You'll Learn
              </h2>
              <div className="grid gap-4">
                {learningOutcomes.map((outcome, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-card border"
                    data-testid={`outcome-${index}`}
                  >
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-4">
              Real Examples You Can Use Today
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Every concept comes with practical prompts and examples you can copy and use immediately.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {useCases.map((useCase, index) => (
                <Card key={index} className="text-center" data-testid={`usecase-${index}`}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <useCase.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{useCase.title}</h3>
                    <p className="text-sm text-muted-foreground">{useCase.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
              Who This Guide Is For
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {whoIsFor.map((persona, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-6 rounded-lg border bg-card"
                  data-testid={`persona-${index}`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <persona.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{persona.title}</h3>
                    <p className="text-muted-foreground">{persona.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You Get */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
                What's Included
              </h2>
              <Card className="overflow-hidden">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      {whatYouGet.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <item.icon className="h-5 w-5 text-primary" />
                          </div>
                          <span className="font-medium">{item.text}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col items-center justify-center p-8 bg-muted/50 rounded-lg">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-2">One-Time Purchase</p>
                        <p className="text-5xl font-bold text-primary mb-2">$19.99</p>
                        <p className="text-sm text-muted-foreground mb-6">USD • No subscription</p>
                        <Link href="/ai-productivity/checkout">
                          <Button size="lg" className="w-full" data-testid="button-pricing-cta">
                            Get Instant Access
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Free Lead Magnet */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="max-w-3xl mx-auto overflow-hidden border-primary/20">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  <div className="p-8 bg-primary/5">
                    <Badge variant="secondary" className="mb-4">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Free Download
                    </Badge>
                    <h3 className="font-headline text-2xl font-bold mb-3">
                      10 AI Prompts to Save You an Hour a Day
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Not ready to buy? Start with our free cheat sheet. 
                      10 ready-to-use prompts for common tasks — yours instantly.
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>Email drafting prompts</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>Planning and organizing</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>Learning and research</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <Link href="/ai-productivity/free">
                      <Button variant="outline" size="lg" className="w-full" data-testid="button-free-download">
                        Get Free Prompts
                        <Download className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <p className="text-xs text-center text-muted-foreground mt-3">
                      Enter your email for instant access
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <h2 className="font-headline text-3xl sm:text-4xl font-bold mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-muted-foreground">
                  Got questions? We've got answers.
                </p>
              </div>
              
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`faq-${index}`}
                    className="bg-card border rounded-lg px-6"
                    data-testid={`faq-${index}`}
                  >
                    <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Trust / Brand */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-semibold">Signal Orange</span>
              </div>
              <p className="text-muted-foreground">
                Signal Orange creates practical, jargon-free resources for navigating the AI era. 
                Our mission: help everyday people use technology with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-headline text-3xl sm:text-4xl font-bold mb-6">
                Ready to Work Smarter with AI?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of people using AI to save time and reduce stress. 
                Start today with a practical guide that actually makes sense.
              </p>
              <Link href="/ai-productivity/checkout">
                <Button size="lg" className="text-lg px-10 py-6" data-testid="button-final-cta">
                  Download the Guide — $19.99
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground mt-4">
                Instant access • One-time payment • No subscription required
              </p>
              
              {/* Money-back guarantee */}
              <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                <ShieldCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="text-sm font-medium text-green-700 dark:text-green-300">
                  30-Day Money-Back Guarantee
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust badges */}
        <section className="py-8 border-t">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                <span>Secure checkout via Stripe</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                <span>Instant PDF download</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Mobile sticky CTA */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/95 backdrop-blur-sm border-t shadow-lg transition-transform duration-300 md:hidden ${
          showMobileCTA ? 'translate-y-0' : 'translate-y-full'
        }`}
        data-testid="mobile-sticky-cta"
      >
        <Link href="/ai-productivity/checkout">
          <Button size="lg" className="w-full text-base py-6" data-testid="button-mobile-cta">
            Get the Guide — $19.99
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </>
  );
}
