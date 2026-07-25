"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Lock, CreditCard } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { CartSummary } from "@/components/cart/cart-summary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { ShippingInfo } from "@/types";

const initialForm: ShippingInfo = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "United States",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [shipping, setShipping] = useState<ShippingInfo>(initialForm);
  const [billing, setBilling] = useState<ShippingInfo>(initialForm);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [loading, setLoading] = useState(false);

  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Checkout" />
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <p className="text-lg text-muted-foreground">Your cart is empty.</p>
          <Button className="mt-6 rounded-full" onClick={() => router.push("/shop")}>
            Go to Shop
          </Button>
        </div>
      </>
    );
  }

  const handleShippingChange = (field: keyof ShippingInfo, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
    if (sameAsShipping) {
      setBilling((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Order placed successfully! Thank you for your purchase.");
      clearCart();
      router.push("/");
      setLoading(false);
    }, 2000);
  };

  return (
    <>
      <PageHeader
        title="Checkout"
        description="Complete your order securely"
      />

      <form onSubmit={handleSubmit} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section className="rounded-2xl border border-border/50 bg-card p-6 md:p-8">
              <h2 className="text-lg font-semibold">Shipping Information</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    required
                    value={shipping.firstName}
                    onChange={(e) => handleShippingChange("firstName", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    required
                    value={shipping.lastName}
                    onChange={(e) => handleShippingChange("lastName", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={shipping.email}
                    onChange={(e) => handleShippingChange("email", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={shipping.phone}
                    onChange={(e) => handleShippingChange("phone", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    required
                    value={shipping.address}
                    onChange={(e) => handleShippingChange("address", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    required
                    value={shipping.city}
                    onChange={(e) => handleShippingChange("city", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    required
                    value={shipping.state}
                    onChange={(e) => handleShippingChange("state", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    required
                    value={shipping.zipCode}
                    onChange={(e) => handleShippingChange("zipCode", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    required
                    value={shipping.country}
                    onChange={(e) => handleShippingChange("country", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-border/50 bg-card p-6 md:p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Billing Information</h2>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="sameAsShipping"
                    checked={sameAsShipping}
                    onCheckedChange={(checked) => {
                      setSameAsShipping(checked === true);
                      if (checked) setBilling(shipping);
                    }}
                  />
                  <Label htmlFor="sameAsShipping" className="text-sm font-normal">
                    Same as shipping
                  </Label>
                </div>
              </div>

              {!sameAsShipping && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="billFirstName">First Name</Label>
                    <Input
                      id="billFirstName"
                      required
                      value={billing.firstName}
                      onChange={(e) =>
                        setBilling((prev) => ({ ...prev, firstName: e.target.value }))
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="billLastName">Last Name</Label>
                    <Input
                      id="billLastName"
                      required
                      value={billing.lastName}
                      onChange={(e) =>
                        setBilling((prev) => ({ ...prev, lastName: e.target.value }))
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="billAddress">Address</Label>
                    <Input
                      id="billAddress"
                      required
                      value={billing.address}
                      onChange={(e) =>
                        setBilling((prev) => ({ ...prev, address: e.target.value }))
                      }
                      className="mt-1.5"
                    />
                  </div>
                </div>
              )}

              <Separator className="my-6" />

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <span>Payment will be processed securely at the next step</span>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-border/50 bg-card p-6">
                <h2 className="text-lg font-semibold">Order Items</h2>
                <div className="mt-4 space-y-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted/30">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-medium mt-1">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <CartSummary subtotal={subtotal} showCheckoutButton={false} />

              <Button
                type="submit"
                size="lg"
                className="w-full rounded-full"
                disabled={loading}
              >
                <Lock className="mr-2 h-4 w-4" />
                {loading ? "Processing..." : "Place Order"}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Your payment information is encrypted and secure.
              </p>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
