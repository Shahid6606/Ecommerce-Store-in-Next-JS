"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      toast.success("Thanks for subscribing! Check your inbox for a welcome offer.");
      setEmail("");
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="border-t border-border/50 bg-muted/20 py-16">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-6 w-6 text-primary" />
        </div>
        <h2 className="mt-4 text-2xl font-bold">Get 10% Off Your First Order</h2>
        <p className="mt-2 text-muted-foreground">
          Subscribe to our newsletter for exclusive deals and product launches.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-full"
            required
          />
          <Button type="submit" className="shrink-0 rounded-full" disabled={loading}>
            {loading ? "..." : "Subscribe"}
          </Button>
        </form>
      </div>
    </section>
  );
}
