"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";

interface CartSummaryProps {
  subtotal: number;
  shipping?: number;
  showCheckoutButton?: boolean;
}

const FREE_SHIPPING_THRESHOLD = 50;

export function CartSummary({
  subtotal,
  shipping,
  showCheckoutButton = true,
}: CartSummaryProps) {
  const calculatedShipping =
    shipping ?? (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 5.99);
  const total = subtotal + calculatedShipping;

  return (
    <div className="rounded-2xl border border-border/50 bg-card p-6">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      <div className="mt-6 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="font-medium">
            {calculatedShipping === 0 ? "Free" : formatPrice(calculatedShipping)}
          </span>
        </div>
        {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
          <p className="text-xs text-muted-foreground">
            Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping
          </p>
        )}
        <Separator />
        <div className="flex justify-between">
          <span className="font-semibold">Total</span>
          <span className="text-lg font-bold">{formatPrice(total)}</span>
        </div>
      </div>
      {showCheckoutButton && (
        <Button className="mt-6 w-full rounded-full" size="lg" asChild disabled={subtotal === 0}>
          <Link href={subtotal > 0 ? "/checkout" : "#"}>Proceed to Checkout</Link>
        </Button>
      )}
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Taxes calculated at checkout
      </p>
    </div>
  );
}
