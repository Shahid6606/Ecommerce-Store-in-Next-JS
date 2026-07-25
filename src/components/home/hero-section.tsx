"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/aceternity/spotlight";
import { TextGenerateEffect } from "@/components/aceternity/text-generate-effect";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#0071e3" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              New: AirSound Pro Max — Now Available
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Hear Every
              <br />
              <TextGenerateEffect
                words="Detail. Feel Every Beat."
                className="text-primary"
              />
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed">
              Premium wireless earbuds engineered for audiophiles. Crystal-clear
              sound, all-day comfort, and cutting-edge technology — starting at
              just $39.99.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/shop">
                  Shop Now
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/products/airsound-pro-max">
                  <Play className="mr-1 h-4 w-4" />
                  Explore Max
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-8 text-sm text-muted-foreground">
              <div>
                <p className="text-2xl font-bold text-foreground">50K+</p>
                <p>Happy Customers</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">4.8★</p>
                <p>Average Rating</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">30-Day</p>
                <p>Free Returns</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 to-primary/20">
              <Image
                src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop"
                alt="AirSound Pro wireless earbuds"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 rounded-2xl border border-border/50 bg-background/80 p-4 shadow-xl backdrop-blur-xl md:-left-8"
            >
              <p className="text-sm font-medium">Free Shipping</p>
              <p className="text-xs text-muted-foreground">On orders over $50</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -top-4 rounded-2xl border border-border/50 bg-background/80 p-4 shadow-xl backdrop-blur-xl md:-right-8"
            >
              <p className="text-sm font-medium">2-Year Warranty</p>
              <p className="text-xs text-muted-foreground">Extended protection</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
