import { Metadata } from "next";
import { getProductBySlug, products } from "@/data/products";

interface LayoutProps {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | AirSound Pro`,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default function ProductLayout({ children }: LayoutProps) {
  return children;
}
