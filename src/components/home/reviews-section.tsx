"use client";

import { BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import { featuredReviews } from "@/data/reviews";
import { StarRating } from "@/components/shared/star-rating";

export function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Loved by Thousands
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            See what our customers are saying about AirSound Pro.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-2xl border border-border/50 bg-card p-6"
            >
              <StarRating rating={review.rating} size="md" />
              <h3 className="mt-4 font-semibold">{review.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {review.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium">{review.author}</p>
                  {review.verified && (
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <BadgeCheck className="h-3 w-3 text-primary" />
                      Verified Purchase
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
