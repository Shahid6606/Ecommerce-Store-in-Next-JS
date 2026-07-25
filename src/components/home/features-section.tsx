"use client";

import { Battery, Bluetooth, Headphones, Shield, Volume2, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Volume2,
    title: "Hi-Fi Sound Quality",
    description:
      "Custom-tuned drivers deliver rich, balanced audio with deep bass and crystal-clear highs.",
  },
  {
    icon: Battery,
    title: "All-Day Battery",
    description:
      "Up to 48 hours of total playtime with the charging case. Quick charge gives 2 hours in 10 minutes.",
  },
  {
    icon: Bluetooth,
    title: "Seamless Connectivity",
    description:
      "Bluetooth 5.3 with multipoint connection. Switch between devices effortlessly.",
  },
  {
    icon: Shield,
    title: "IPX5 Water Resistant",
    description:
      "Sweat and splash resistant. Perfect for workouts, commutes, and everyday adventures.",
  },
  {
    icon: Headphones,
    title: "Ergonomic Comfort",
    description:
      "Ultra-lightweight design with three ear tip sizes for a secure, comfortable fit all day.",
  },
  {
    icon: Zap,
    title: "Low Latency Mode",
    description:
      "Gaming mode with ultra-low 20ms latency for synchronized audio during movies and games.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why AirSound Pro?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Every detail engineered for an exceptional listening experience.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group rounded-2xl border border-border/50 bg-card p-8 transition-all hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
