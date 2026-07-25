import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-32 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page Not Found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Button asChild className="rounded-full">
          <Link href="/">Go Home</Link>
        </Button>
        <Button variant="outline" asChild className="rounded-full">
          <Link href="/shop">Browse Shop</Link>
        </Button>
      </div>
    </div>
  );
}
