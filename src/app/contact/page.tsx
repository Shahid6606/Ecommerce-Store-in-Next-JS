"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setLoading(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We'd love to hear from you. Our team is here to help."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Get in Touch</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Have a question about our products, need help with an order, or want
              to explore partnership opportunities? Fill out the form and our team will
              respond within 24 hours.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-muted-foreground">support@airsoundpro.com</p>
                  <p className="text-muted-foreground">sales@airsoundpro.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-muted-foreground">1-800-AIRSOUND (247-7668)</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri, 9am-6pm PST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">
                    100 Market Street, Suite 300
                    <br />
                    San Francisco, CA 94105
                    <br />
                    United States
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Business Hours</p>
                  <p className="text-muted-foreground">
                    Monday - Friday: 9:00 AM - 6:00 PM PST
                    <br />
                    Saturday: 10:00 AM - 4:00 PM PST
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border/50 bg-card p-6 md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="contactEmail">Email</Label>
                <Input
                  id="contactEmail"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5"
                />
              </div>
            </div>
            <div className="mt-4">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" required className="mt-1.5" />
            </div>
            <div className="mt-4">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                required
                className="mt-1.5"
                placeholder="How can we help you?"
              />
            </div>
            <Button
              type="submit"
              className="mt-6 w-full rounded-full"
              size="lg"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-border/50">
          <div className="flex h-80 items-center justify-center bg-muted/30">
            <div className="text-center">
              <MapPin className="mx-auto h-10 w-10 text-primary" />
              <p className="mt-4 font-medium">AirSound Pro Headquarters</p>
              <p className="mt-1 text-sm text-muted-foreground">
                100 Market Street, San Francisco, CA 94105
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                Google Maps integration placeholder
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
