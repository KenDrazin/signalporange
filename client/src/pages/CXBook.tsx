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
  { icon: BookOpen, label: "Anyone responsible for retention, growth, or customer intelligence" },
];

function BookCover() {
  return (
    <div className="relative">
      <div
        className="w-56 sm:w-64 lg:w-72 aspect-[3/4] rounded-md overflow-hidden relative shadow-2xl"
        data-testid="book-cover-mockup"
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 40%, #111 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 w-5"
          style={{
            background: "linear-gradient(to right, rgba(255,106,0,0.35), transparent)",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-7">
          <div>
            <div className="w-8 h-0.5 bg-primary mb-5" />
            <p
              className="text-xs font-mono uppercase tracking-widest mb-4"
              style={{ color: "rgba(255,106,0,0.7)" }}
            >
              Ken Drazin
            </p>
            <h2
              className="font-headline font-bold leading-tight mb-3"
              style={{
                color: "#fff",
                fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
                lineHeight: 1.15,
              }}
            >
              The Richest Room
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.72rem", lineHeight: 1.5 }}>
              Turning Customer Conversations Into Revenue Intelligence
            </p>
          </div>
          <div>
            <div
              className="h-px mb-4"
              style={{
                background:
                  "linear-gradient(to right, rgba(255,106,0,0.5), transparent)",
              }}
            />
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{
                  background: "rgba(255,106,0,0.15)",
                  border: "1px solid rgba(255,106,0,0.3)",
                  color: "#FF6A00",
                }}
              >
                KD
              </div>
              <div>
                <p style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 600 }}>
                  Ken Drazin
                </p>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.65rem" }}>
                  CX &amp; Revenue Intelligence
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 60%)",
          }}
        />
      </div>
      <div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full"
        style={{
          width: "80%",
          height: "24px",
          background: "rgba(0,0,0,0.18)",
          filter: "blur(14px)",
        }}
      />
    </div>
  );
}

export default function CXBook() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleNotify(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  return (
    <>
      <SEO
        title="The Richest Room | Ken Drazin"
        description="Turning Customer Conversations Into Revenue Intelligence. Ken Drazin's new business book on CX, contact centers, and revenue intelligence. Order on Amazon."
        canonicalUrl="/cx-book"
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-20 pb-24"
        data-testid="section-hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
        >
          <div
            className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,106,0,0.06) 0%, transparent 70%)",
              transform: "translate(30%, -30%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,106,0,0.04) 0%, transparent 70%)",
              transform: "translate(-30%, 30%)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — text */}
            <div className="space-y-7 order-last lg:order-first">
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
                <p className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-2">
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
                className="text-xl sm:text-2xl font-medium leading-snug"
                data-testid="heading-book-hook"
              >
                Your company's best intelligence goes unread every single day.
              </p>

              <p className="text-muted-foreground leading-relaxed text-base">
                Most companies think customer intelligence lives in dashboards, CRM
                reports, and analytics platforms. It does not. It lives in conversations.{" "}
                <em>The Richest Room</em> shows how to turn customer conversations into
                revenue intelligence, product insight, and competitive advantage.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button size="lg" className="gap-2" asChild data-testid="button-buy-hero">
                  <a href={buyUrl} target="_blank" rel="noopener noreferrer">
                    Buy the Book
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2"
                  asChild
                  data-testid="button-sample-hero"
                >
                  <a href={sampleUrl} target="_blank" rel="noopener noreferrer">
                    Read a Sample Chapter
                  </a>
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Amazon link coming soon — add your email below to be notified the moment it's live.
              </p>
            </div>

            {/* Right — book */}
            <div className="flex justify-center lg:justify-start order-first lg:order-last">
              <BookCover />
            </div>
          </div>
        </div>
      </section>

      {/* ── SYNOPSIS ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-testid="section-synopsis">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">
              What This Book Is About
            </p>
            <h2
              className="font-headline text-3xl sm:text-4xl font-bold mb-8 leading-tight"
              data-testid="heading-about-book"
            >
              The contact center is not a cost center. It's your most honest source of
              customer intelligence.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Every day, customers call, chat, and email companies and tell them exactly
                what they want, what is broken, what they are considering buying, and why
                they might leave. This is not survey data. This is not modeled data. This
                is not third-party intent data. This is customers telling the truth in
                their own words.
              </p>
              <p>
                Most organizations record these conversations, score the agents, close the
                tickets, and move on. The intelligence never leaves the contact center.
              </p>
              <p className="font-medium text-foreground">That is the mistake.</p>
              <p>
                <em>The Richest Room</em> argues that the contact center is not a cost
                center or a support function. It is the largest and most honest source of
                customer intelligence in the company. Companies that learn how to capture,
                analyze, and distribute this intelligence can improve retention, increase
                revenue, guide product roadmaps, and understand their market better than
                their competitors.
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
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-3">
                What You Will Learn
              </p>
              <h2
                className="font-headline text-3xl sm:text-4xl font-bold"
                data-testid="heading-takeaways"
              >
                Eight things you'll walk away knowing.
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {takeaways.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-5 rounded-md bg-muted/40 hover-elevate"
                  data-testid={`takeaway-item-${i}`}
                >
                  <div className="shrink-0 mt-0.5">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE IDEA ────────────────────────────────────────────────────── */}
      <section
        className="py-24"
        data-testid="section-core-idea"
        style={{
          background:
            "linear-gradient(135deg, #0c0c0c 0%, #141414 50%, #0c0c0c 100%)",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-10">
            <div
              className="h-px w-16 mx-auto"
              style={{
                background: "linear-gradient(to right, transparent, #FF6A00, transparent)",
              }}
            />
            <blockquote
              className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ color: "#fff" }}
              data-testid="text-core-idea"
            >
              The CRM has records.{" "}
              <span style={{ color: "#FF6A00" }}>The contact center has conversations.</span>
            </blockquote>
            <div
              className="space-y-2 text-lg"
              style={{ color: "rgba(255,255,255,0.55)" }}
              data-testid="text-core-idea-support"
            >
              <p>Records tell you what happened.</p>
              <p style={{ color: "rgba(255,255,255,0.8)" }}>
                Conversations tell you <em>why</em> — and what happens next.
              </p>
            </div>
            <p
              className="text-base leading-relaxed max-w-xl mx-auto"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Companies that understand this will have a major advantage over companies that do not.
            </p>
            <div
              className="h-px w-16 mx-auto"
              style={{
                background: "linear-gradient(to right, transparent, #FF6A00, transparent)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-testid="section-who-for">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-3">
                Who This Book Is For
              </p>
              <h2
                className="font-headline text-3xl sm:text-4xl font-bold"
                data-testid="heading-who-for"
              >
                Written for operators, not theorists.
              </h2>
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
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-8">
              About the Author
            </p>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              {/* Headshot placeholder */}
              <div className="shrink-0">
                <div
                  className="w-24 h-24 rounded-md flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,106,0,0.15) 0%, rgba(255,106,0,0.05) 100%)",
                    border: "1px solid rgba(255,106,0,0.2)",
                  }}
                  data-testid="author-headshot-placeholder"
                >
                  <span className="font-headline text-2xl font-bold text-primary">KD</span>
                </div>
              </div>
              <div className="space-y-4">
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
                  Ken works with enterprise companies on customer experience, contact
                  centers, AI, and digital transformation. Over the past decade, he has
                  seen firsthand how much customer intelligence sits inside contact
                  centers — and how few companies use it. This book was written to
                  change that.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        data-testid="section-final-cta"
        style={{
          background:
            "linear-gradient(135deg, #0c0c0c 0%, #141414 50%, #0c0c0c 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,106,0,0.08) 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2
              className="font-headline text-3xl sm:text-4xl font-bold leading-tight"
              style={{ color: "#fff" }}
              data-testid="heading-final-cta"
            >
              If your company has a contact center, you are sitting on more customer
              intelligence than you think.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)" }} className="text-lg">
              The question is whether you are using it.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <Button
                size="lg"
                className="gap-2"
                asChild
                data-testid="button-buy-final"
              >
                <a href={buyUrl} target="_blank" rel="noopener noreferrer">
                  Buy the Book
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                asChild
                data-testid="button-download-final"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "#fff" }}
              >
                <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" />
                  Download First Chapter
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOTIFY + PAGE FOOTER ─────────────────────────────────────────── */}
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
              Amazon link coming soon. Drop your email and we'll let you know the moment
              it's available.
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
                  data-testid="button-notify-submit"
                >
                  Notify Me
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            )}

            <p className="text-xs text-muted-foreground mt-4">
              No spam. One email when the book is available.
            </p>

            {/* Minimal page-level footer */}
            <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">The Richest Room</span>
              <span>&copy; {new Date().getFullYear()} Ken Drazin. All rights reserved.</span>
              <a href="mailto:ken@signalorange.com" className="hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
