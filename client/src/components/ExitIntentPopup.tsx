import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { X, Gift, ArrowRight } from "lucide-react";

const EXIT_POPUP_KEY = "signal_orange_exit_popup_shown";

export function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem(EXIT_POPUP_KEY);
    if (hasSeenPopup) return;

    let timeoutId: NodeJS.Timeout;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        timeoutId = setTimeout(() => {
          setIsVisible(true);
          sessionStorage.setItem(EXIT_POPUP_KEY, "true");
        }, 100);
      }
    };

    const handleMouseEnter = () => {
      if (timeoutId) clearTimeout(timeoutId);
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
      data-testid="exit-intent-popup"
    >
      <div 
        className="relative w-full max-w-md bg-background rounded-xl shadow-2xl border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-muted transition-colors"
          data-testid="button-close-popup"
        >
          <X className="h-5 w-5 text-muted-foreground" />
        </button>

        <div className="p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Gift className="h-8 w-8 text-primary" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Wait! Don't Leave Empty-Handed
          </h2>
          
          <p className="text-muted-foreground mb-6">
            Get <strong className="text-foreground">10 free AI prompts</strong> that you can use right now. 
            No purchase required — just enter your email.
          </p>

          <Link href="/ai-productivity/free">
            <Button size="lg" className="w-full mb-4" data-testid="button-popup-cta">
              Get My Free Prompts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>

          <button 
            onClick={handleClose}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            No thanks, I'll pass
          </button>
        </div>
      </div>
    </div>
  );
}
