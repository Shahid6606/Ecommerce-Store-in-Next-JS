import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturesSection } from "@/components/home/features-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { FAQSection } from "@/components/home/faq-section";
import { CTASection } from "@/components/home/cta-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { products, getBestSellers, getFeaturedProducts } from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts(3);
  const bestSellers = getBestSellers(4);

  return (
    <>
      <HeroSection />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Featured Collection
              </h2>
              <p className="mt-2 text-muted-foreground">
                Our most popular premium earbuds
              </p>
            </div>
            <Button variant="ghost" className="hidden sm:flex" asChild>
              <Link href="/shop">
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <FeaturesSection />

      <section className="py-20 md:py-28 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Best Sellers
            </h2>
            <p className="mt-2 text-muted-foreground">
              Top-rated by our community
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 text-center sm:hidden">
            <Button asChild>
              <Link href="/shop">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Full Product Lineup
            </h2>
            <p className="mt-2 text-muted-foreground">
              Six models designed for every lifestyle
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
      <NewsletterSection />
    </>
  );
}
