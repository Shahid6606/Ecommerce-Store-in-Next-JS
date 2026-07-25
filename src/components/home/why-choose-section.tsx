"use client";

import { Award, RefreshCw, Truck, HeadphonesIcon } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every product undergoes rigorous testing to meet our high standards.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free standard shipping on all orders over $50. Express available.",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    description: "Not satisfied? Return within 30 days for a full refund, no questions asked.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Our dedicated support team is here to help you anytime, anywhere.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            The AirSound Pro Promise
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We stand behind every product with our commitment to quality and customer satisfaction.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <reason.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
