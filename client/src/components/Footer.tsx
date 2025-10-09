import { SiLinkedin } from "react-icons/si";
import { Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Signal Orange. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/kendrazin/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-linkedin"
              className="text-muted-foreground hover:text-primary transition-colors p-2 hover-elevate active-elevate-2 rounded-md"
              aria-label="LinkedIn"
            >
              <SiLinkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:ken.drazin@gmail.com"
              data-testid="link-email"
              className="text-muted-foreground hover:text-primary transition-colors p-2 hover-elevate active-elevate-2 rounded-md"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
