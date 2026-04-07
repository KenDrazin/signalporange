import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle,
  Users,
  TrendingUp,
  Lightbulb,
  BarChart3,
  Headphones,
  Bot,
  ShieldCheck,
  BookOpen,
  Download,
} from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { SEO } from "@/components/SEO";
import { useState } from "react";

const buyUrl = "#";
const sampleUrl = "#";
const downloadUrl = "#";

const takeaways = [
  "Why contact centers are positioned incorrectly inside most organizations",
  "The five types of customer intelligence hidden in contact center data",
  "How conversation intelligence and AI change what is possible",
  "How to turn customer conversations into revenue intelligence",
  "How to connect CX data to sales, product, and executive teams",
  "How to reposition a contact center from cost center to intelligence engine",
  "How to detect churn risk earlier",
  "How to capture competitive intelligence from customer interactions",
];

const audiences = [
  { icon: Headphones, label: "Contact Center Leaders" },
  { icon: Users, label: "CX Leaders" },
  { icon: TrendingUp, label: "Revenue Operations Leaders" },
  { icon: BarChart3, label: "CROs and Sales Leaders" },
  { icon: Lightbulb, label: "Product Leaders" },
  { icon: Bot, label: "SaaS Executives" },
  { icon: ShieldCheck, label: "Customer Experience Teams" },
  {
    icon: BookOpen,
    label: "Anyone responsible for retention, growth, or customer intelligence",
  },
];

function BookCover() {
  return (
    <div className="relative">
      <div
        className="w-56 sm:w-64 lg:w-72 rounded-md overflow-hidden shadow-2xl"
        data-testid="book-cover-mockup"
      >
        <img
          src="/richest-room-cover.png"
          alt="The Richest Room — How Contact Centers Become Revenue Intelligence Engines by Ken Drazin"
          className="w-full h-auto block"
        />
      </div>
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-5 bg-black/25 blur-xl rounded-full" />
    </div>
  );
}

export default function CXBook() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [notifyLoading, setNotifyLoading] = useState(false);
  const [notifyError, setNotifyError] = useState("");

  async function handleNotify(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setNotifyLoading(true);
    setNotifyError("");
    try {
      const res = await fetch("/api/cx-book/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setNotifyError("Something went wrong. Please try again.");
      }
    } catch {
      setNotifyError("Something went wrong. Please try again.");
    } finally {
      setNotifyLoading(false);
    }
  }

  return (
    <>
      <SEO
        title="The Richest Room | Ken Drazin"
        description="Turning Customer Conversations Into Revenue Intelligence. Ken Drazin's new business book on CX, contact centers, and revenue intelligence. Order on Amazon."
        image="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&h=630&fit=crop"
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-20 pb-24"
        data-testid="section-hero"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 pointer-events-none"
          aria-hidden
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className="space-y-6 order-last lg:order-first">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" data-testid="badge-book-status">
                  Coming Soon
                </Badge>
                <Badge
                  variant="outline"
                  className="border-primary/40 text-primary"
                  data-testid="badge-book-category"
                >
                  Customer Intelligence &amp; CX
                </Badge>
              </div>

              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-widest mb-3">
                  Turning Customer Conversations Into Revenue Intelligence
                </p>
                <h1
                  className="font-headline text-5xl sm:text-6xl font-bold leading-none tracking-tight"
                  data-testid="heading-book-title"
                >
                  The Richest{" "}
                  <span className="text-primary">Room</span>
                </h1>
              </div>

              <p
                className="text-xl sm:text-2xl font-semibold leading-snug"
                data-testid="heading-book-hook"
              >
                Your company's best intelligence goes unread every single day.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Most companies think customer intelligence lives in dashboards, CRM
                reports, and analytics platforms. It does not. It lives in
                conversations.{" "}
                <em>The Richest Room</em> shows how to turn customer conversations
                into revenue intelligence, product insight, and competitive advantage.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button size="lg" className="gap-2" disabled data-testid="button-buy-hero">
                  Buy the Book
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2"
                  disabled
                  data-testid="button-sample-hero"
                >
                  Read a Sample Chapter
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Coming soon on Amazon — add your email below to be notified the
                moment it's live.
              </p>
            </div>

            {/* Book cover */}
            <div className="flex justify-center lg:justify-start order-first lg:order-last">
              <BookCover />
            </div>
          </div>
        </div>
      </section>

      {/* ── LAUNCH DATE ──────────────────────────────────────────────────── */}
      <section
        className="py-0 bg-foreground text-background"
        data-testid="section-launch-date"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8 border-b border-background/10">
            {/* Left: label + date */}
            <div className="flex items-baseline gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/40 mb-1">
                  Publication Date
                </p>
                <p
                  className="font-headline text-4xl sm:text-5xl font-bold tracking-tight"
                  data-testid="text-launch-date"
                >
                  June 21
                </p>
              </div>
              <div className="hidden sm:block w-px h-12 bg-background/15" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/40 mb-1">
                  Format
                </p>
                <p className="text-lg font-semibold">
                  Kindle &amp; Paperback
                </p>
              </div>
            </div>

            {/* Right: retailer */}
            <div className="flex flex-col items-center sm:items-end gap-1 text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-background/40">
                Available via
              </p>
              <div className="flex items-center gap-2">
                <span className="font-headline text-xl font-bold">Amazon</span>
                <span className="text-xs px-2 py-0.5 rounded-full border border-background/20 text-background/60">
                  Pre-order opening soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SYNOPSIS ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-testid="section-synopsis">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2
              className="font-headline text-3xl sm:text-4xl font-bold mb-8 leading-tight"
              data-testid="heading-about-book"
            >
              What This Book Is About
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Every day, customers call, chat, and email companies and tell them
                exactly what they want, what is broken, what they are considering
                buying, and why they might leave. This is not survey data. This is not
                modeled data. This is not third-party intent data. This is customers
                telling the truth in their own words.
              </p>
              <p>
                Most organizations record these conversations, score the agents, close
                the tickets, and move on. The intelligence never leaves the contact
                center.
              </p>
              <p className="font-semibold text-foreground">That is the mistake.</p>
              <p>
                <em>The Richest Room</em> argues that the contact center is not a cost
                center or a support function. It is the largest and most honest source
                of customer intelligence in the company. Companies that learn how to
                capture, analyze, and distribute this intelligence can improve
                retention, increase revenue, guide product roadmaps, and understand
                their market better than their competitors.
              </p>
              <p>
                This book is not about running a better contact center. It is about
                repositioning the contact center as a revenue and intelligence function.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TAKEAWAYS ────────────────────────────────────────────────────── */}
      <section className="py-20" data-testid="section-takeaways">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2
                className="font-headline text-3xl sm:text-4xl font-bold"
                data-testid="heading-takeaways"
              >
                What You Will Learn
              </h2>
              <p className="text-muted-foreground mt-2">
                Eight things you'll walk away knowing.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {takeaways.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-5 rounded-md bg-card border hover-elevate"
                  data-testid={`takeaway-item-${i}`}
                >
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE IDEA — high-contrast dark panel ─────────────────────────── */}
      <section
        className="py-24 bg-zinc-950 dark:bg-zinc-900"
        data-testid="section-core-idea"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="h-px w-16 mx-auto bg-primary/50" />
            <blockquote
              className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight"
              data-testid="text-core-idea"
            >
              The CRM has records.{" "}
              <span className="text-primary">
                The contact center has conversations.
              </span>
            </blockquote>
            <div
              className="space-y-1.5 text-lg text-white/50"
              data-testid="text-core-idea-support"
            >
              <p>Records tell you what happened.</p>
              <p className="text-white/80">
                Conversations tell you <em>why</em> — and what happens next.
              </p>
            </div>
            <p className="text-white/40 text-base leading-relaxed max-w-xl mx-auto">
              Companies that understand this will have a major advantage over
              companies that do not.
            </p>
            <div className="h-px w-16 mx-auto bg-primary/50" />
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-testid="section-who-for">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2
                className="font-headline text-3xl sm:text-4xl font-bold"
                data-testid="heading-who-for"
              >
                Who This Book Is For
              </h2>
              <p className="text-muted-foreground mt-2">
                Written for operators, not theorists.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {audiences.map((item) => (
                <Card
                  key={item.label}
                  className="hover-elevate"
                  data-testid={`card-audience-${item.label
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .slice(0, 30)}`}
                >
                  <CardContent className="p-5">
                    <div className="h-9 w-9 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-sm font-medium leading-snug">{item.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── AUTHOR ───────────────────────────────────────────────────────── */}
      <section className="py-20" data-testid="section-author">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl font-bold mb-10">
              About the Author
            </h2>
            <Card data-testid="card-author">
              <CardContent className="p-8">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-20 h-20 rounded-md overflow-hidden shrink-0 border border-border" data-testid="author-headshot">
                    <img
                      src="/ken-drazin.jpeg"
                      alt="Ken Drazin"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p
                        className="font-semibold text-lg"
                        data-testid="text-author-name"
                      >
                        Ken Drazin
                      </p>
                      <p className="text-sm text-muted-foreground">
                        CX &amp; AI Leadership Advisor · Contact Center Strategist
                      </p>
                    </div>
                    <p
                      className="text-muted-foreground leading-relaxed"
                      data-testid="text-author-bio"
                    >
                      Ken works with enterprise companies on customer experience,
                      contact centers, AI, and digital transformation. Over the past
                      decade, he has seen firsthand how much customer intelligence sits
                      inside contact centers — and how few companies use it. This book
                      was written to change that.
                    </p>
                    <a
                      href="https://www.linkedin.com/in/kendrazin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-author-linkedin"
                    >
                      <Button variant="outline" size="sm" className="gap-2 mt-1">
                        <SiLinkedin className="h-4 w-4" />
                        Connect on LinkedIn
                      </Button>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA — high-contrast dark panel ─────────────────────────── */}
      <section
        className="py-24 bg-zinc-950 dark:bg-zinc-900"
        data-testid="section-final-cta"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2
              className="font-headline text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight"
              data-testid="heading-final-cta"
            >
              If your company has a contact center, you are sitting on more customer
              intelligence than you think.
            </h2>
            <p className="text-white/50 text-lg">
              The question is whether you are using it.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <Button
                size="lg"
                className="gap-2"
                disabled
                data-testid="button-buy-final"
              >
                Buy the Book
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white/20 text-white"
                disabled
                data-testid="button-download-final"
              >
                <Download className="h-4 w-4" />
                Download First Chapter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOTIFY ───────────────────────────────────────────────────────── */}
      <section
        id="notify-section"
        className="py-16 bg-muted/30"
        data-testid="section-notify"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <h3
              className="font-headline text-2xl font-bold mb-2"
              data-testid="heading-notify"
            >
              Get notified at launch
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Amazon link coming soon. Drop your email and we'll let you know the
              moment it's available.
            </p>

            {submitted ? (
              <div
                className="flex items-center justify-center gap-2 text-primary font-medium"
                data-testid="text-notify-success"
              >
                <CheckCircle className="h-5 w-5" />
                You're on the list. We'll reach out when it's live.
              </div>
            ) : (
              <form
                onSubmit={handleNotify}
                className="flex flex-col sm:flex-row gap-3 justify-center"
                data-testid="form-notify"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 max-w-xs px-4 py-2.5 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  data-testid="input-notify-email"
                />
                <Button
                  type="submit"
                  className="gap-2 shrink-0"
                  disabled={notifyLoading}
                  data-testid="button-notify-submit"
                >
                  {notifyLoading ? "Saving..." : "Notify Me"}
                  {!notifyLoading && <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>
            )}

            {notifyError && (
              <p className="text-sm text-destructive mt-3">{notifyError}</p>
            )}

            <p className="text-xs text-muted-foreground mt-4">
              No spam. One email when the book is available.
            </p>

            <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">The Richest Room</span>
              <span>
                &copy; {new Date().getFullYear()} Ken Drazin. All rights reserved.
              </span>
              <a
                href="https://www.linkedin.com/in/kendrazin/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
