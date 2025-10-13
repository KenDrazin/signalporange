import { SEO } from "@/components/SEO";

export default function Terms() {
  return (
    <>
      <SEO 
        title="Terms of Service"
        description="Signal Orange AI Training Materials Terms of Service"
        type="website"
      />
      
      <div className="min-h-screen py-16 px-4">
        <div className="max-w-4xl mx-auto prose prose-slate dark:prose-invert">
          <h1>Terms of Service</h1>
          <p className="text-muted-foreground">Last Updated: October 13, 2025</p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using Signal Orange AI Training Materials ("Service"), you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2>2. Subscription & Billing</h2>
          <h3>2.1 Subscription Plans</h3>
          <p>
            We offer monthly ($14.99/month) and yearly ($99/year) subscription plans. All prices are in USD.
          </p>

          <h3>2.2 Auto-Renewal</h3>
          <p>
            Your subscription will automatically renew at the end of each billing period unless you cancel before the renewal date.
          </p>

          <h3>2.3 Refunds</h3>
          <p>
            We offer a 30-day money-back guarantee for new subscribers. Contact support within 30 days of your initial purchase for a full refund.
          </p>

          <h2>3. Account & Access</h2>
          <h3>3.1 Account Security</h3>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized access to your account.
          </p>

          <h3>3.2 Permitted Use</h3>
          <p>
            Access to training materials is for your personal use only. You may not share, redistribute, or resell the content without explicit written permission.
          </p>

          <h2>4. Content & Intellectual Property</h2>
          <p>
            All training materials, including videos, PDFs, and guides, are the intellectual property of Signal Orange and are protected by copyright laws. You may download materials for personal use but may not reproduce, distribute, or create derivative works without permission.
          </p>

          <h2>5. Cancellation</h2>
          <p>
            You may cancel your subscription at any time through your billing dashboard or by contacting support. Upon cancellation, you will retain access to materials until the end of your current billing period.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            Signal Orange provides training materials "as is" without warranty of any kind. We are not liable for any damages arising from your use of the Service.
          </p>

          <h2>7. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. We will notify subscribers of any material changes via email.
          </p>

          <h2>8. Contact</h2>
          <p>
            For questions about these terms, please contact us at{" "}
            <a href="mailto:support@signalorange.com">support@signalorange.com</a>
          </p>
        </div>
      </div>
    </>
  );
}
