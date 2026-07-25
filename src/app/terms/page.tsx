import { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "AirSound Pro terms and conditions of use and purchase.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" description="Last updated: January 1, 2026" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-xl font-bold text-foreground">Agreement to Terms</h2>
            <p className="mt-4 leading-relaxed">
              By accessing or using the AirSound Pro website and purchasing our products,
              you agree to be bound by these Terms and Conditions. If you do not agree
              with any part of these terms, you may not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Products and Pricing</h2>
            <p className="mt-4 leading-relaxed">
              All products are subject to availability. We reserve the right to limit
              quantities, discontinue products, and correct pricing errors. Prices are
              displayed in US Dollars and are subject to change without notice. Promotional
              discounts cannot be combined unless explicitly stated.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Orders and Payment</h2>
            <p className="mt-4 leading-relaxed">
              By placing an order, you represent that you are authorized to use the
              designated payment method. We reserve the right to refuse or cancel any
              order for any reason, including suspected fraud, product unavailability,
              or pricing errors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Shipping and Delivery</h2>
            <p className="mt-4 leading-relaxed">
              Shipping times are estimates and not guaranteed. Risk of loss and title for
              products pass to you upon delivery to the carrier. Please refer to our
              Shipping & Returns page for detailed information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Warranty</h2>
            <p className="mt-4 leading-relaxed">
              All AirSound Pro products include a 1-year limited warranty against
              manufacturing defects. This warranty does not cover damage from misuse,
              accidents, unauthorized modifications, or normal wear and tear. Extended
              warranty options are available at purchase.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Intellectual Property</h2>
            <p className="mt-4 leading-relaxed">
              All content on this website, including text, graphics, logos, images, and
              software, is the property of AirSound Pro and is protected by copyright,
              trademark, and other intellectual property laws. Unauthorized use is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Limitation of Liability</h2>
            <p className="mt-4 leading-relaxed">
              AirSound Pro shall not be liable for any indirect, incidental, special,
              or consequential damages arising from the use of our products or website.
              Our total liability shall not exceed the amount paid for the product in question.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Governing Law</h2>
            <p className="mt-4 leading-relaxed">
              These Terms shall be governed by the laws of the State of California,
              without regard to conflict of law principles. Any disputes shall be resolved
              in the courts of San Francisco County, California.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Contact</h2>
            <p className="mt-4 leading-relaxed">
              For questions about these Terms, contact us at legal@airsoundpro.com.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
