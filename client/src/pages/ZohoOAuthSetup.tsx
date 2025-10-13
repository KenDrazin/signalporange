import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

export default function ZohoOAuthSetup() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [domain, setDomain] = useState('com');
  const [authUrl, setAuthUrl] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [refreshToken, setRefreshToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const baseUrl = window.location.origin;
  const redirectUri = `${baseUrl}/admin/zoho-callback`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast({
      title: "Copied to clipboard",
      description: `${label} has been copied`,
    });
    setTimeout(() => setCopied(null), 2000);
  };

  const generateAuthUrl = async () => {
    if (!clientId) {
      toast({
        title: "Error",
        description: "Please enter Client ID",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      console.log('Generating auth URL with:', { clientId, redirectUri, domain });
      
      const response = await fetch('/api/zoho/generate-auth-url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientId,
          redirectUri,
          domain,
        }),
      });

      const data = await response.json();
      console.log('Response:', data);
      
      if (!response.ok) {
        const errorMsg = data.message || 'Failed to generate auth URL';
        console.error('Error response:', data);
        throw new Error(errorMsg);
      }

      setAuthUrl(data.authUrl);
      setStep(2);
      
      toast({
        title: "Success!",
        description: "Authorization URL generated. Click the button to authorize in Zoho.",
      });
    } catch (error) {
      console.error('Generate auth URL error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate authorization URL';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const exchangeToken = async () => {
    if (!authCode || !clientId || !clientSecret) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/zoho/exchange-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: authCode,
          clientId,
          clientSecret,
          redirectUri,
          domain,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to exchange token');
      }

      setRefreshToken(data.refreshToken);
      setStep(3);
      toast({
        title: "Success!",
        description: "Refresh token generated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to exchange authorization code. Make sure the code is valid and not expired (60 second limit).",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Zoho Mail OAuth Setup</h1>
          <p className="text-muted-foreground">
            Follow these steps to get your Zoho Mail refresh token for Signal Orange integration
          </p>
        </div>

        {/* Step 1: API Console Setup */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                1
              </span>
              Register Application in Zoho API Console
            </CardTitle>
            <CardDescription>
              Create a server-based application in Zoho API Console
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-medium">Instructions:</p>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Go to <a href="https://api-console.zoho.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">Zoho API Console <ExternalLink className="h-3 w-3" /></a></li>
                    <li>Click "GET STARTED" or "Add Client"</li>
                    <li>Select "Server-Based Applications"</li>
                    <li>Enter Client Name: <strong>Signal Orange Blog</strong></li>
                    <li>Enter Homepage URL: <strong>{baseUrl}</strong></li>
                    <li>Enter Authorized Redirect URI: <strong>{redirectUri}</strong></li>
                    <li>Copy the Client ID and Client Secret</li>
                  </ol>
                </div>
              </AlertDescription>
            </Alert>

            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="redirect-uri">Authorized Redirect URI (Copy this to Zoho)</Label>
                <div className="flex gap-2">
                  <Input
                    id="redirect-uri"
                    value={redirectUri}
                    readOnly
                    data-testid="input-redirect-uri"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(redirectUri, 'Redirect URI')}
                    data-testid="button-copy-redirect-uri"
                  >
                    {copied === 'Redirect URI' ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="client-id">Client ID (from Zoho)</Label>
                <Input
                  id="client-id"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  placeholder="1000.XXXXXXXXXXXXX"
                  data-testid="input-client-id"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="client-secret">Client Secret (from Zoho)</Label>
                <Input
                  id="client-secret"
                  type="password"
                  value={clientSecret}
                  onChange={(e) => setClientSecret(e.target.value)}
                  placeholder="Enter your client secret"
                  data-testid="input-client-secret"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="domain">Zoho Domain Region</Label>
                <Select value={domain} onValueChange={setDomain}>
                  <SelectTrigger id="domain" data-testid="select-domain">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="com">United States (.com)</SelectItem>
                    <SelectItem value="eu">Europe (.eu)</SelectItem>
                    <SelectItem value="in">India (.in)</SelectItem>
                    <SelectItem value="com.au">Australia (.com.au)</SelectItem>
                    <SelectItem value="uk">United Kingdom (.uk)</SelectItem>
                    <SelectItem value="jp">Japan (.jp)</SelectItem>
                    <SelectItem value="ca">Canada (.ca)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={generateAuthUrl} 
                disabled={!clientId || loading}
                className="w-full"
                data-testid="button-generate-auth-url"
              >
                {loading ? 'Generating...' : 'Generate Authorization URL'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Step 2: Authorize */}
        {step >= 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                  2
                </span>
                Authorize Application
              </CardTitle>
              <CardDescription>
                Click the button below to authorize Signal Orange in Zoho
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  After clicking "Authorize in Zoho", you'll be redirected to Zoho. After authorizing, you'll see an authorization code in the URL or on the page. Copy it and paste it below.
                </AlertDescription>
              </Alert>

              <Button
                asChild
                className="w-full"
                data-testid="button-authorize-zoho"
              >
                <a href={authUrl} target="_blank" rel="noopener noreferrer">
                  Authorize in Zoho <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <div className="space-y-2">
                <Label htmlFor="auth-code">Authorization Code (from Zoho callback)</Label>
                <Input
                  id="auth-code"
                  value={authCode}
                  onChange={(e) => setAuthCode(e.target.value)}
                  placeholder="1000.xxxxxxxxxxxxx"
                  data-testid="input-auth-code"
                />
                <p className="text-sm text-muted-foreground">
                  Note: The authorization code expires in 60 seconds. If it expires, generate a new one.
                </p>
              </div>

              <Button
                onClick={exchangeToken}
                disabled={!authCode || loading}
                className="w-full"
                data-testid="button-exchange-token"
              >
                {loading ? 'Exchanging Token...' : 'Get Refresh Token'}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Success */}
        {step >= 3 && refreshToken && (
          <Card className="border-green-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="h-6 w-6" />
                Success! Your Refresh Token
              </CardTitle>
              <CardDescription>
                Copy this refresh token and save it securely. You'll need it to configure Zoho Mail integration.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  This refresh token never expires! Keep it secure and use it to configure your Zoho Mail integration.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="refresh-token">Refresh Token</Label>
                <div className="flex gap-2">
                  <Input
                    id="refresh-token"
                    value={refreshToken}
                    readOnly
                    className="font-mono text-sm"
                    data-testid="input-refresh-token"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(refreshToken, 'Refresh Token')}
                    data-testid="button-copy-refresh-token"
                  >
                    {copied === 'Refresh Token' ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2 p-4 bg-muted rounded-lg">
                <h4 className="font-semibold">Summary - Save These Values:</h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client ID:</span>
                    <span className="font-mono">{clientId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client Secret:</span>
                    <span className="font-mono">***hidden***</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Domain:</span>
                    <span className="font-mono">.{domain}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Refresh Token:</span>
                    <span className="font-mono">{refreshToken.substring(0, 20)}...</span>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Next step: Provide these credentials to configure the Zoho Mail integration in your application settings.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
