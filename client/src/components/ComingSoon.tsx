import { Construction, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface ComingSoonProps {
  pageName: string;
  message?: string;
}

export function ComingSoon({ pageName, message }: ComingSoonProps) {
  const [_, navigate] = useLocation();

  const defaultMessage = `${pageName} is currently under development. Check back soon for exciting updates!`;

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
          <Construction className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Coming Soon
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8">
          {message || defaultMessage}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => navigate("/")}
            data-testid="button-back-home"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate("/contact")}
            data-testid="button-contact"
          >
            Get Notified
          </Button>
        </div>
      </div>
    </div>
  );
}
