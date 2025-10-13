import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Copy, Check } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function Setup2FA() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isLoadingSetup, setIsLoadingSetup] = useState(true);

  useEffect(() => {
    fetchSetup();
  }, []);

  async function fetchSetup() {
    try {
      const response = await fetch("/api/auth/setup-2fa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Failed to fetch 2FA setup");
      }
      const data = await response.json();
      setQrCode(data.qrCode);
      setSecret(data.secret);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to load setup",
        variant: "destructive",
      });
      setLocation("/admin/dashboard");
    } finally {
      setIsLoadingSetup(false);
    }
  }

  async function handleEnable(e: React.FormEvent) {
    e.preventDefault();
    
    if (code.length !== 6) {
      toast({
        title: "Invalid Code",
        description: "Please enter a 6-digit code",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/enable-2fa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Verification failed");
      }

      toast({
        title: "Success",
        description: "Two-factor authentication has been enabled",
      });

      setLocation("/admin/dashboard");
    } catch (error) {
      toast({
        title: "Verification Failed",
        description: error instanceof Error ? error.message : "Invalid code",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function copySecret() {
    navigator.clipboard.writeText(secret);
    setIsCopied(true);
    toast({
      title: "Copied",
      description: "Secret key copied to clipboard",
    });
    setTimeout(() => setIsCopied(false), 2000);
  }

  if (isLoadingSetup) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted">
        <p className="text-muted-foreground">Loading setup...</p>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Setup Two-Factor Authentication | Signal Orange"
        description="Configure two-factor authentication for your admin account"
      />
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full bg-primary/10">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl text-center">
              Setup Two-Factor Authentication
            </CardTitle>
            <CardDescription className="text-center">
              Scan the QR code with your authenticator app
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              {qrCode && (
                <img src={qrCode} alt="QR Code" className="w-48 h-48" data-testid="img-qr-code" />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="secret">Manual Entry Key</Label>
              <div className="flex gap-2">
                <Input
                  id="secret"
                  type="text"
                  value={secret}
                  readOnly
                  className="font-mono text-sm"
                  data-testid="input-secret"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={copySecret}
                  data-testid="button-copy-secret"
                >
                  {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Use this key if you can't scan the QR code
              </p>
            </div>

            <form onSubmit={handleEnable} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input
                  id="code"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  disabled={isLoading}
                  data-testid="input-verify-code"
                  className="text-center text-2xl tracking-widest"
                />
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit code from your app to verify
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setLocation("/admin/dashboard")}
                  disabled={isLoading}
                  data-testid="button-skip"
                >
                  Skip for Now
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={isLoading || code.length !== 6}
                  data-testid="button-enable-2fa"
                >
                  {isLoading ? "Verifying..." : "Enable 2FA"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
