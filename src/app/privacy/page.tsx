import { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "AirSound Pro privacy policy — how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" description="Last updated: January 1, 2026" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-xl font-bold text-foreground">Introduction</h2>
            <p className="mt-4 leading-relaxed">
              AirSound Pro (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website airsoundpro.com and purchase our products.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Information We Collect</h2>
            <p className="mt-4 leading-relaxed">We may collect the following types of information:</p>
            <ul className="mt-4 list-disc pl-6 space-y-2">
              <li>Personal identification information (name, email, phone number, shipping address)</li>
              <li>Payment information (processed securely through third-party payment processors)</li>
              <li>Order history and product preferences</li>
              <li>Device and browser information, IP address, and usage data</li>
              <li>Communications you send to us (support inquiries, feedback)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">How We Use Your Information</h2>
            <ul className="mt-4 list-disc pl-6 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Send order confirmations, shipping updates, and support communications</li>
              <li>Improve our website, products, and customer experience</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Detect and prevent fraud and unauthorized transactions</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Data Sharing</h2>
            <p className="mt-4 leading-relaxed">
              We do not sell your personal information. We may share data with trusted
              third-party service providers who assist us in operating our website,
              processing payments, and delivering orders. These partners are contractually
              obligated to protect your information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Cookies</h2>
            <p className="mt-4 leading-relaxed">
              We use cookies and similar tracking technologies to enhance your browsing
              experience, analyze site traffic, and understand user preferences. You can
              control cookie settings through your browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Your Rights</h2>
            <p className="mt-4 leading-relaxed">
              Depending on your location, you may have the right to access, correct, delete,
              or port your personal data. You may also opt out of marketing communications
              at any time. To exercise these rights, contact us at privacy@airsoundpro.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Contact Us</h2>
            <p className="mt-4 leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at
              privacy@airsoundpro.com or write to us at 100 Market Street, Suite 300,
              San Francisco, CA 94105.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
