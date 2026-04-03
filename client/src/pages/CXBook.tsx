import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Star,
  CheckCircle,
  Users,
  Lightbulb,
  TrendingUp,
  Headphones,
  Bot,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  Quote,
} from "lucide-react";
import { SEO } from "@/components/SEO";

const chapters = [
  {
    number: "01",
    title: "The CX AI Reckoning",
    desc: "Why the contact center is ground zero for the AI revolution — and what it means for your organization right now.",
  },
  {
    number: "02",
    title: "AI That Actually Works",
    desc: "Separating vendor hype from real-world performance. A framework for evaluating AI solutions that deliver results.",
  },
  {
    number: "03",
    title: "The Human–AI Partnership",
    desc: "How to redesign agent workflows so AI amplifies human capability rather than replacing it.",
  },
  {
    number: "04",
    title: "Building the AI-Ready Contact Center",
    desc: "Practical roadmaps for implementation: where to start, what to skip, and how to measure what matters.",
  },
  {
    number: "05",
    title: "Leading Through the Transition",
    desc: "Change management strategies for CX leaders navigating AI adoption with skeptical teams and skeptical boards.",
  },
  {
    number: "06",
    title: "The Future Is Already Here",
    desc: "What the next 24 months hold — and how to position your team to lead rather than follow.",
  },
];

const forWhoItems = [
  {
    icon: Users,
    title: "CX & Contact Center Leaders",
    desc: "VPs, Directors, and Managers responsible for service delivery and team performance.",
  },
  {
    icon: TrendingUp,
    title: "Customer Experience Executives",
    desc: "CCOs and C-suite leaders navigating the strategic implications of AI in customer engagement.",
  },
  {
    icon: Lightbulb,
    title: "Operations & Transformation Leaders",
    desc: "Anyone building the business case or roadmap for AI-powered service operations.",
  },
  {
    icon: Bot,
    title: "Tech & Vendor Evaluators",
    desc: "Professionals who need a vendor-neutral lens to cut through the AI hype in the CCaaS market.",
  },
];

const keyTakeaways = [
  "A vendor-neutral framework for evaluating AI platforms and separating real ROI from empty promises",
  "Practical implementation roadmaps you can bring to your leadership team on Monday",
  "The metrics that actually matter — and why CSAT alone won't tell you if your AI is working",
  "How to redesign agent roles so your best people stay engaged (and stay)",
  "What the boldest CX teams are doing right now that their competitors aren't",
  "A clear-eyed view of what AI can and can't do in a contact center today",
];

export default function CXBook() {
  const amazonUrl = "#"; // Placeholder — Amazon link to be added

  return (
    <>
      <SEO
        title="The AI-Powered Contact Center | Ken Drazin"
        description="A no-hype guide to AI in customer experience. Ken Drazin's new book for CX leaders navigating the AI revolution in contact centers. Order on Amazon."
        canonicalUrl="/cx-book"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-16 pb-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/8 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Book Cover */}
            <div className="flex justify-center lg:justify-end order-first lg:order-last">
              <div className="relative group">
                <div className="w-64 sm:w-72 lg:w-80 aspect-[3/4] rounded-lg shadow-2xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 border border-white/10 relative">
                  {/* Decorative spine */}
                  <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-black/40 to-transparent" />
                  {/* Book cover content */}
                  <div className="flex flex-col justify-between h-full p-8 relative">
                    <div>
                      <div className="w-10 h-1 bg-primary mb-6 rounded-full" />
                      <p className="text-xs font-mono text-primary/80 uppercase tracking-widest mb-3">
                        Ken Drazin
                      </p>
                      <h2 className="text-white font-headline text-2xl font-bold leading-tight mb-4">
                        The AI-Powered Contact Center
                      </h2>
                      <p className="text-zinc-400 text-sm leading-relaxed">
                        A Leader's Guide to CX Innovation in the Age of Artificial Intelligence
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="h-px bg-gradient-to-r from-primary/60 to-transparent" />
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                          <span className="text-primary text-xs font-bold">KD</span>
                        </div>
                        <div>
                          <p className="text-white text-xs font-medium">Ken Drazin</p>
                          <p className="text-zinc-500 text-xs">CX & AI Leadership</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Shimmer overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
                </div>
                {/* Shadow beneath book */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-6 bg-black/20 dark:bg-black/40 blur-xl rounded-full" />
              </div>
            </div>

            {/* Hero Text */}
            <div className="space-y-6 order-last lg:order-first">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className="text-xs"
                  data-testid="badge-book-status"
                >
                  Coming Soon
                </Badge>
                <Badge
                  variant="outline"
                  className="text-xs border-primary/40 text-primary"
                  data-testid="badge-book-category"
                >
                  Customer Experience &amp; AI
                </Badge>
              </div>

              <h1
                className="font-headline text-4xl sm:text-5xl font-bold leading-tight"
                data-testid="heading-book-title"
              >
                The AI-Powered{" "}
                <span className="text-primary">Contact Center</span>
              </h1>

              <p
                className="text-xl text-muted-foreground leading-relaxed"
                data-testid="text-book-subtitle"
              >
                A Leader's Guide to CX Innovation in the Age of Artificial Intelligence
              </p>

              <p className="text-muted-foreground leading-relaxed">
                The contact center is where AI theory meets the messiness of real customers,
                real agents, and real expectations. This book cuts through the noise and gives
                CX leaders a practical, vendor-neutral framework for making AI work — not just
                in demos, but on the floor.
              </p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-primary text-primary"
                      data-testid={`icon-star-${s}`}
                    />
                  ))}
                </div>
                <span>Pre-publication reviews coming soon</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  size="lg"
                  className="gap-2"
                  asChild
                  data-testid="button-order-amazon-hero"
                >
                  <a href={amazonUrl} target="_blank" rel="noopener noreferrer">
                    Order on Amazon
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2"
                  data-testid="button-notify-me"
                  onClick={() => {
                    const el = document.getElementById("notify-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Notify Me at Launch
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Amazon link coming soon &mdash; drop your email below and we'll let you know the moment it's live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What This Book Is About */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2
              className="font-headline text-3xl font-bold mb-4"
              data-testid="heading-about-book"
            >
              No fluff. No vendor spin. Just what works.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              After years of evaluating AI platforms, implementing contact center transformations,
              and advising CX teams across industries, Ken Drazin wrote the book he wished had
              existed when he started: a straight-talking guide built for leaders in the trenches.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {[
              { icon: ShieldCheck, label: "Vendor-Neutral" },
              { icon: BarChart3, label: "ROI-Focused" },
              { icon: Headphones, label: "Contact Center Specific" },
              { icon: Users, label: "Built for Leaders" },
              { icon: Bot, label: "Practical AI Guidance" },
              { icon: TrendingUp, label: "Forward-Looking" },
            ].map((item) => (
              <Card
                key={item.label}
                className="hover-elevate"
                data-testid={`card-feature-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-headline text-3xl font-bold mb-4"
                data-testid="heading-takeaways"
              >
                What you'll walk away with
              </h2>
              <p className="text-muted-foreground">
                Practical frameworks and clear thinking you can use immediately.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {keyTakeaways.map((takeaway, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-4"
                  data-testid={`takeaway-item-${i}`}
                >
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{takeaway}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Overview */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-headline text-3xl font-bold mb-4"
                data-testid="heading-chapters"
              >
                Inside the book
              </h2>
              <p className="text-muted-foreground">
                Six chapters. One clear direction.
              </p>
            </div>

            <div className="space-y-4">
              {chapters.map((chapter) => (
                <Card
                  key={chapter.number}
                  data-testid={`card-chapter-${chapter.number}`}
                >
                  <CardContent className="flex gap-6 p-6">
                    <span className="font-headline text-3xl font-bold text-primary/30 shrink-0 leading-none mt-1">
                      {chapter.number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-base mb-1">{chapter.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {chapter.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-headline text-3xl font-bold mb-4"
                data-testid="heading-who-for"
              >
                Written for practitioners, not theorists
              </h2>
              <p className="text-muted-foreground">
                This isn't an academic text or a vendor whitepaper. It's written by someone
                who has sat in the same chair you're sitting in.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {forWhoItems.map((item) => (
                <Card
                  key={item.title}
                  className="hover-elevate"
                  data-testid={`card-audience-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Author Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Card data-testid="card-author">
              <CardContent className="p-8 sm:p-10">
                <div className="flex flex-col sm:flex-row gap-8 items-start">
                  <div className="shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
                      <span className="font-headline text-2xl font-bold text-primary">KD</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Quote className="h-4 w-4 text-primary/40" />
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6 italic">
                      "The contact center is one of the most human parts of any business — high emotion,
                      high stakes, high volume. When AI enters that space, it changes everything: the role
                      of the agent, the experience of the customer, and the job of the leader. I wrote
                      this book because CX leaders deserve a guide that respects how complex and important
                      their work actually is."
                    </p>
                    <div>
                      <p className="font-semibold text-base" data-testid="text-author-name">
                        Ken Drazin
                      </p>
                      <p className="text-sm text-muted-foreground">
                        CX &amp; AI Leadership Advisor · Contact Center Strategist · Signal Orange
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Notify Me / Pre-Order CTA */}
      <section
        id="notify-section"
        className="py-20 bg-gradient-to-br from-primary/5 via-background to-background"
        data-testid="section-notify"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <BookOpen className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2
              className="font-headline text-3xl font-bold mb-4"
              data-testid="heading-cta"
            >
              Be the first to know
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              The Amazon link isn't live yet — but it will be soon. Leave your email and
              we'll notify you the moment the book is available to order.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 max-w-xs px-4 py-2.5 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                data-testid="input-notify-email"
              />
              <Button
                size="default"
                className="gap-2 shrink-0"
                data-testid="button-notify-submit"
              >
                Notify Me
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mb-8">
              No spam. Just one email when it's available.
            </p>

            <div className="border-t border-border pt-8">
              <p className="text-sm text-muted-foreground mb-4">
                Already ready to order? The Amazon listing is coming soon.
              </p>
              <Button
                variant="outline"
                className="gap-2"
                asChild
                data-testid="button-order-amazon-cta"
              >
                <a href={amazonUrl} target="_blank" rel="noopener noreferrer">
                  Order on Amazon
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
