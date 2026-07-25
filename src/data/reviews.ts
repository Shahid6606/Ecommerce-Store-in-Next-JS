import { Review } from "@/types";

export const reviews: Review[] = [
  {
    id: "rev-001",
    productId: "prod-001",
    author: "Sarah Mitchell",
    avatar: "SM",
    rating: 5,
    title: "Best earbuds I've ever owned",
    content:
      "The sound quality is incredible for the price. Bass is punchy without being overwhelming, and the battery life easily lasts me through a full work week. Comfortable enough to wear for hours.",
    date: "2025-11-15",
    verified: true,
  },
  {
    id: "rev-002",
    productId: "prod-001",
    author: "James Chen",
    avatar: "JC",
    rating: 5,
    title: "Perfect for my daily commute",
    content:
      "ANC works great on the subway. Touch controls are intuitive and the case is compact enough to fit in my pocket. Highly recommend!",
    date: "2025-10-28",
    verified: true,
  },
  {
    id: "rev-003",
    productId: "prod-003",
    author: "Emily Rodriguez",
    avatar: "ER",
    rating: 5,
    title: "Worth every penny",
    content:
      "The Max model is absolutely stunning. The titanium drivers produce crystal clear highs and deep, rich bass. The aluminum case feels premium and the fit is secure during workouts.",
    date: "2025-12-01",
    verified: true,
  },
  {
    id: "rev-004",
    productId: "prod-004",
    author: "Michael Thompson",
    avatar: "MT",
    rating: 4,
    title: "Great value for money",
    content:
      "For under $40, these are unbeatable. Sound is clear, connection is stable, and they're so light you forget you're wearing them. Only wish the case was slightly smaller.",
    date: "2025-11-20",
    verified: true,
  },
  {
    id: "rev-005",
    productId: "prod-005",
    author: "Alex Park",
    avatar: "AP",
    rating: 5,
    title: "Game changer for competitive play",
    content:
      "The 20ms latency is no joke — I can actually hear footsteps before my opponents. The boom mic is crystal clear and my teammates love the audio quality.",
    date: "2025-11-08",
    verified: true,
  },
  {
    id: "rev-006",
    productId: "prod-006",
    author: "Lisa Wang",
    avatar: "LW",
    rating: 5,
    title: "Finally, peace on flights",
    content:
      "These ANC earbuds block out airplane engine noise completely. Transparency mode is perfect for announcements. 44-hour battery means I never worry about charging on trips.",
    date: "2025-10-15",
    verified: true,
  },
  {
    id: "rev-007",
    productId: "prod-002",
    author: "David Kim",
    avatar: "DK",
    rating: 5,
    title: "Spatial audio is mind-blowing",
    content:
      "Watching movies with spatial audio feels like being in a theater. The adaptive EQ learned my preferences within a week. Build quality is exceptional.",
    date: "2025-12-05",
    verified: true,
  },
  {
    id: "rev-008",
    productId: "prod-001",
    author: "Rachel Green",
    avatar: "RG",
    rating: 4,
    title: "Solid all-around performer",
    content:
      "Great earbuds for everyday use. Call quality is excellent and the multipoint connection lets me switch between phone and laptop seamlessly.",
    date: "2025-09-22",
    verified: true,
  },
];

export const featuredReviews = reviews.slice(0, 6);

export function getReviewsByProductId(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}
