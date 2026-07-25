import { BadgeCheck } from "lucide-react";
import { Review } from "@/types";
import { StarRating } from "@/components/shared/star-rating";

interface ProductReviewsProps {
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
}

export function ProductReviews({
  reviews,
  averageRating,
  totalReviews,
}: ProductReviewsProps) {
  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <div className="text-center">
          <p className="text-4xl font-bold">{averageRating.toFixed(1)}</p>
          <StarRating rating={averageRating} size="md" className="mt-1 justify-center" />
          <p className="mt-1 text-sm text-muted-foreground">
            {totalReviews.toLocaleString()} reviews
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-2xl border border-border/50 p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-medium">{review.author}</p>
                  {review.verified && (
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <BadgeCheck className="h-3 w-3 text-primary" />
                      Verified Purchase
                    </p>
                  )}
                </div>
              </div>
              <span className="text-xs text-muted-foreground">
                {new Date(review.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
            <StarRating rating={review.rating} size="sm" className="mt-3" />
            <h4 className="mt-2 font-semibold">{review.title}</h4>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {review.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
