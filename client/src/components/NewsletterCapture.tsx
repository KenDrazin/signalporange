import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface NewsletterCaptureProps {
  compact?: boolean;
}

export function NewsletterCapture({ compact = false }: NewsletterCaptureProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: "You're subscribed!", description: data.message || "You'll be notified when new content is published." });
        setEmail("");
      } else {
        toast({ title: "Couldn't subscribe", description: data.message || "Please try again.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
          Stay Updated
        </p>
        <div className="flex gap-2">
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-sm h-9"
            data-testid="input-subscribe-email-footer"
          />
          <Button
            type="submit"
            size="sm"
            disabled={loading}
            data-testid="button-subscribe-footer"
            style={{ backgroundColor: "var(--crab-500)", color: "white" }}
          >
            {loading ? "..." : "Follow"}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">Get notified when new posts go live.</p>
      </form>
    );
  }

  return (
    <div className="glass-panel rounded-lg p-8 md:p-10">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-headline text-2xl md:text-3xl font-bold tracking-tight mb-3 leading-tight">
          Follow Signal Orange
        </h2>
        <p className="text-base text-muted-foreground mb-6">
          Drop your email and get notified when new posts, ideas, and resources go live.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="sm:w-72"
            data-testid="input-subscribe-email"
          />
          <Button
            type="submit"
            disabled={loading}
            data-testid="button-subscribe"
            style={{ backgroundColor: "var(--crab-500)", color: "white" }}
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>
      </div>
    </div>
  );
}
