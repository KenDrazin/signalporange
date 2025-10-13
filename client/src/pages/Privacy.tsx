import { SEO } from "@/components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO 
        title="Privacy Policy"
        description="Signal Orange AI Training Materials Privacy Policy"
        type="website"
      />
      
      <div className="min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto prose prose-slate dark:prose-invert">
          <h1>Privacy Policy</h1>
          <p className="text-muted-foreground">Last Updated: October 13, 2025</p>

          <h2>1. Information We Collect</h2>
          <h3>1.1 Account Information</h3>
          <p>
            When you create an account, we collect:
          </p>
          <ul>
            <li>Name and email address</li>
            <li>Password (encrypted)</li>
            <li>Subscription plan details</li>
          </ul>

          <h3>1.2 Payment Information</h3>
          <p>
            Payment processing is handled securely by Stripe. We do not store your full credit card details on our servers. We only store:
          </p>
          <ul>
            <li>Stripe customer ID</li>
            <li>Last 4 digits of your card (provided by Stripe)</li>
            <li>Billing history and invoices</li>
          </ul>

          <h3>1.3 Usage Data</h3>
          <p>
            We collect information about how you interact with our Service:
          </p>
          <ul>
            <li>Pages viewed and materials accessed</li>
            <li>Time spent on the platform</li>
            <li>Device and browser information</li>
            <li>IP address and general location</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use the collected information to:
          </p>
          <ul>
            <li>Provide and improve our Service</li>
            <li>Process payments and manage subscriptions</li>
            <li>Send important updates and notifications</li>
            <li>Respond to customer support requests</li>
            <li>Analyze usage patterns to enhance user experience</li>
          </ul>

          <h2>3. Information Sharing</h2>
          <p>
            We do not sell your personal information. We share data only with:
          </p>
          <ul>
            <li><strong>Payment processors (Stripe)</strong> - to process payments</li>
            <li><strong>Email service providers</strong> - to send transactional emails</li>
            <li><strong>Analytics services</strong> - to understand usage patterns (anonymized data)</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your data:
          </p>
          <ul>
            <li>Encryption in transit (HTTPS/TLS)</li>
            <li>Encrypted password storage (bcrypt)</li>
            <li>Regular security audits</li>
            <li>Secure hosting infrastructure</li>
          </ul>

          <h2>5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Request data correction or deletion</li>
            <li>Export your data</li>
            <li>Opt out of marketing communications</li>
            <li>Close your account at any time</li>
          </ul>

          <h2>6. Cookies & Tracking</h2>
          <p>
            We use essential cookies to:
          </p>
          <ul>
            <li>Maintain your login session</li>
            <li>Remember your preferences</li>
            <li>Analyze site performance</li>
          </ul>
          <p>
            You can control cookies through your browser settings, but some features may not work properly without them.
          </p>

          <h2>7. Data Retention</h2>
          <p>
            We retain your personal data for as long as your account is active or as needed to provide services. Upon account deletion, we remove all personal data within 30 days, except where retention is required by law.
          </p>

          <h2>8. Children's Privacy</h2>
          <p>
            Our Service is not intended for users under 18. We do not knowingly collect information from children.
          </p>

          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. We will notify you of significant changes via email or through the Service.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            For privacy-related questions or to exercise your rights, contact us at{" "}
            <a href="mailto:privacy@signalorange.com">privacy@signalorange.com</a>
          </p>
        </div>
      </div>
    </>
  );
}
