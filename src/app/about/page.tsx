import { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Heart, Users, Award, Globe } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { CTASection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AirSound Pro — our mission to deliver premium wireless audio to everyone.",
};

const values = [
  {
    icon: Heart,
    title: "Passion for Sound",
    description:
      "We believe everyone deserves access to exceptional audio. Every product is crafted with meticulous attention to sonic detail.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "Our customers are at the heart of everything we do. We listen, iterate, and deliver products that exceed expectations.",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    description:
      "From driver selection to final assembly, we never cut corners. Premium materials and rigorous testing ensure lasting performance.",
  },
  {
    icon: Globe,
    title: "Sustainable Innovation",
    description:
      "We're committed to reducing our environmental footprint through recyclable packaging and energy-efficient manufacturing.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About AirSound Pro"
        description="Redefining wireless audio since 2019"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Our Story</h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                AirSound Pro was born in a small San Francisco garage in 2019, founded
                by a team of audio engineers and designers who shared a simple belief:
                premium sound shouldn&apos;t come with a premium price tag.
              </p>
              <p>
                Frustrated by overpriced earbuds with mediocre sound, we set out to
                create something better. We spent two years perfecting our driver
                technology, ergonomic design, and battery optimization before launching
                our first product — the AirSound Pro X1.
              </p>
              <p>
                Today, AirSound Pro serves over 50,000 customers worldwide with six
                distinct product lines. From budget-friendly everyday earbuds to our
                flagship Max series, every product carries our commitment to exceptional
                audio, thoughtful design, and honest pricing.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=600&fit=crop"
              alt="AirSound Pro team working on product design"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted/20 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="rounded-2xl border border-border/50 bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Our Mission</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To democratize premium audio by engineering wireless earbuds that
                deliver studio-quality sound, all-day comfort, and cutting-edge
                features at accessible prices — without compromising on quality or
                customer experience.
              </p>
            </div>
            <div className="rounded-2xl border border-border/50 bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Our Vision</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To become the world&apos;s most trusted direct-to-consumer audio brand,
                known for innovation, transparency, and a relentless pursuit of sonic
                excellence. We envision a future where everyone experiences music the
                way artists intended.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold md:text-3xl">Our Values</h2>
            <p className="mt-4 text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
