import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <ShoppingBag className="h-10 w-10 text-muted-foreground" />
      </div>
      <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Looks like you haven&apos;t added any products yet. Explore our collection
        and find your perfect pair of earbuds.
      </p>
      <Button className="mt-8 rounded-full" size="lg" asChild>
        <Link href="/shop">Start Shopping</Link>
      </Button>
    </div>
  );
}
