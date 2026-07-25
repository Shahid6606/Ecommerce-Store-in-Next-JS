import { Metadata } from "next";
import Link from "next/link";
import { Truck, RefreshCw, Package, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "AirSound Pro shipping information, delivery times, and return policy.",
};

export default function ShippingReturnsPage() {
  return (
    <>
      <PageHeader
        title="Shipping & Returns"
        description="Everything you need to know about delivery and returns."
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold">Shipping Information</h2>
          </div>

          <div className="space-y-6 text-muted-foreground">
            <div className="rounded-2xl border border-border/50 p-6">
              <h3 className="font-semibold text-foreground">Standard Shipping — Free over $50</h3>
              <p className="mt-2 leading-relaxed">
                Delivery within 3-5 business days. Orders under $50 incur a flat $5.99
                shipping fee. All orders are processed within 1-2 business days.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 p-6">
              <h3 className="font-semibold text-foreground">Express Shipping — $12.99</h3>
              <p className="mt-2 leading-relaxed">
                Delivery within 1-2 business days. Available at checkout for continental
                US addresses. Orders placed before 2 PM PST ship same day.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 p-6">
              <h3 className="font-semibold text-foreground">International Shipping</h3>
              <p className="mt-2 leading-relaxed">
                We ship to over 40 countries worldwide. Delivery typically takes 7-14
                business days. International customers are responsible for any customs
                duties or import taxes.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <RefreshCw className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold">Return Policy</h2>
          </div>

          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We want you to love your AirSound Pro earbuds. If you&apos;re not completely
              satisfied, you can return your purchase within <strong className="text-foreground">30 days</strong> of
              delivery for a full refund.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Products must be in original condition with all accessories and packaging</li>
              <li>Ear tips must be unused (hygiene policy)</li>
              <li>Return shipping is free for US customers — we provide a prepaid label</li>
              <li>Refunds are processed within 5-7 business days after we receive your return</li>
              <li>Exchanges are available for different models or colors</li>
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold">How to Return</h2>
          </div>

          <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
            <li>Contact our support team at support@airsoundpro.com or call 1-800-AIRSOUND</li>
            <li>Receive your prepaid return shipping label via email</li>
            <li>Pack your earbuds securely in the original packaging</li>
            <li>Drop off at any authorized shipping location</li>
            <li>Track your return and receive confirmation when your refund is processed</li>
          </ol>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold">Warranty Claims</h2>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            Products with manufacturing defects are covered under our 1-year limited warranty.
            Contact support with your order number and a description of the issue. We&apos;ll
            provide a replacement or repair at no additional cost.
          </p>

          <div className="mt-8 rounded-2xl border border-border/50 bg-muted/20 p-8 text-center">
            <p className="font-medium">Need help with a return or warranty claim?</p>
            <Button className="mt-4 rounded-full" asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
