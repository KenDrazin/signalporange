interface ZohoConfig {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  accountId: string;
  fromEmail: string;
  domain: string;
}

interface ZohoTokenResponse {
  access_token: string;
  expires_in: number;
}

interface SendEmailParams {
  toAddress: string;
  subject: string;
  content: string;
  fromAddress?: string;
}

class ZohoMailService {
  private config: ZohoConfig;
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  constructor() {
    this.config = {
      clientId: process.env.ZOHO_CLIENT_ID || '',
      clientSecret: process.env.ZOHO_CLIENT_SECRET || '',
      refreshToken: process.env.ZOHO_REFRESH_TOKEN || '',
      accountId: process.env.ZOHO_ACCOUNT_ID || '',
      fromEmail: process.env.ZOHO_FROM_EMAIL || '',
      domain: 'com', // US domain
    };

    if (!this.config.clientId || !this.config.clientSecret || !this.config.refreshToken) {
      console.error('Missing required Zoho Mail configuration');
    }
  }

  private async refreshAccessToken(): Promise<string> {
    const tokenUrl = `https://accounts.zoho.${this.config.domain}/oauth/v2/token`;
    
    const params = new URLSearchParams({
      refresh_token: this.config.refreshToken,
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      grant_type: 'refresh_token',
    });

    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to refresh token: ${error}`);
    }

    const data: ZohoTokenResponse = await response.json();
    this.accessToken = data.access_token;
    this.tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // Refresh 1 min before expiry

    return this.accessToken;
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }
    return await this.refreshAccessToken();
  }

  async sendEmail({ toAddress, subject, content, fromAddress }: SendEmailParams): Promise<void> {
    const accessToken = await this.getAccessToken();
    const baseUrl = `https://mail.zoho.${this.config.domain}/api`;
    const url = `${baseUrl}/accounts/${this.config.accountId}/messages`;

    const payload = {
      fromAddress: fromAddress || this.config.fromEmail,
      toAddress,
      subject,
      content,
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Zoho Mail API error:', error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const result = await response.json();
    console.log('Email sent successfully:', result);
  }

  async getAccountInfo(): Promise<any> {
    const accessToken = await this.getAccessToken();
    const baseUrl = `https://mail.zoho.${this.config.domain}/api`;
    const url = `${baseUrl}/accounts/${this.config.accountId}`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to get account info: ${error}`);
    }

    return await response.json();
  }
}

export const zohoMailService = new ZohoMailService();
