"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/shared/star-rating";
import { useCart } from "@/context/cart-context";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = calculateDiscount(product.price, product.compareAtPrice);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={cn("group", className)}
    >
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1">
        <Link href={`/products/${product.slug}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-muted/30">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {discount > 0 && (
              <Badge variant="sale" className="absolute left-3 top-3">
                -{discount}%
              </Badge>
            )}
            {product.badge && !discount && (
              <Badge variant="new" className="absolute left-3 top-3">
                {product.badge}
              </Badge>
            )}
            {product.badge && discount > 0 && (
              <Badge
                variant="secondary"
                className="absolute left-3 top-10 bg-background/80 backdrop-blur-sm"
              >
                {product.badge}
              </Badge>
            )}
          </div>
        </Link>

        <div className="p-5">
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
              {product.tagline}
            </p>
          </Link>

          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={product.rating} size="sm" />
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold">{formatPrice(product.price)}</span>
              {product.compareAtPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <Button
              size="sm"
              className="rounded-full"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="sr-only">Add to cart</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
