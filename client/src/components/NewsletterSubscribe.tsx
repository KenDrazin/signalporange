import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Mail, Check, Loader2 } from "lucide-react";

interface NewsletterSubscribeProps {
  variant?: "inline" | "card";
  className?: string;
}

export function NewsletterSubscribe({ variant = "inline", className = "" }: NewsletterSubscribeProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const subscribeMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest("POST", "/api/subscribe", { email });
      return response.json();
    },
    onSuccess: (data) => {
      setIsSubscribed(true);
      setEmail("");
      toast({
        title: "Subscribed!",
        description: data.message || "You'll receive updates on new posts.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      subscribeMutation.mutate(email);
    }
  };

  if (isSubscribed) {
    return (
      <div className={`flex items-center gap-2 text-primary ${className}`}>
        <Check className="h-5 w-5" />
        <span className="text-sm font-medium">Thanks for subscribing!</span>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className={`bg-card border rounded-lg p-6 ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <Mail className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Stay Updated</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Get notified when I publish new articles on CX, AI, and tech leadership.
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={subscribeMutation.isPending}
            required
            data-testid="input-newsletter-email"
          />
          <Button
            type="submit"
            className="w-full"
            disabled={subscribeMutation.isPending || !email}
            data-testid="button-newsletter-subscribe"
          >
            {subscribeMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Subscribing...
              </>
            ) : (
              "Subscribe"
            )}
          </Button>
        </form>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`}>
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={subscribeMutation.isPending}
        className="flex-1"
        required
        data-testid="input-newsletter-email-inline"
      />
      <Button
        type="submit"
        disabled={subscribeMutation.isPending || !email}
        data-testid="button-newsletter-subscribe-inline"
      >
        {subscribeMutation.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
      </Button>
    </form>
  );
}
