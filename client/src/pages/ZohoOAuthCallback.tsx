import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Copy, AlertCircle } from 'lucide-react';

export default function ZohoOAuthCallback() {
  const [, setLocation] = useLocation();
  const [authCode, setAuthCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    
    if (code) {
      setAuthCode(code);
    }
  }, []);

  const copyToClipboard = () => {
    if (authCode) {
      navigator.clipboard.writeText(authCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const goBackToSetup = () => {
    setLocation('/admin/zoho-setup');
  };

  if (!authCode) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-8">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-600">
              <AlertCircle className="h-6 w-6" />
              No Authorization Code Found
            </CardTitle>
            <CardDescription>
              It looks like you were redirected here without an authorization code.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={goBackToSetup} className="w-full" data-testid="button-back-to-setup">
              Go Back to Setup
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <Card className="max-w-2xl border-green-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-600">
            <CheckCircle2 className="h-6 w-6" />
            Authorization Successful!
          </CardTitle>
          <CardDescription>
            Copy the authorization code below and paste it in the setup page
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert className="bg-green-50 border-green-200">
            <AlertCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <strong>Important:</strong> This authorization code expires in 60 seconds. Copy it now and complete the setup immediately!
            </AlertDescription>
          </Alert>

          <div className="space-y-2">
            <label className="text-sm font-medium">Authorization Code</label>
            <div className="flex gap-2">
              <div className="flex-1 p-3 bg-muted rounded-md font-mono text-sm break-all" data-testid="text-auth-code">
                {authCode}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={copyToClipboard}
                className="shrink-0"
                data-testid="button-copy-code"
              >
                {copied ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <Button onClick={goBackToSetup} className="w-full" data-testid="button-continue-setup">
            Continue Setup with This Code
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
