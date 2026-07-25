"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/products";
import { SortOption, ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

interface ShopFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: ProductCategory;
  onCategoryChange: (value: ProductCategory) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  priceRange: string;
  onPriceRangeChange: (value: string) => void;
  showMobileFilters: boolean;
  onToggleMobileFilters: () => void;
}

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "name", label: "Name A-Z" },
];

const priceRanges = [
  { value: "all", label: "All Prices" },
  { value: "0-50", label: "Under $50" },
  { value: "50-80", label: "$50 - $80" },
  { value: "80-100", label: "$80 - $100" },
];

export function ShopFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  showMobileFilters,
  onToggleMobileFilters,
}: ShopFiltersProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between lg:hidden">
        <h2 className="font-semibold">Filters</h2>
        <Button variant="outline" size="sm" onClick={onToggleMobileFilters}>
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          {showMobileFilters ? "Hide" : "Show"} Filters
        </Button>
      </div>

      <div className={cn("space-y-6", !showMobileFilters && "hidden lg:block")}>
        <div>
          <Label htmlFor="search" className="mb-2 block">
            Search
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>
        </div>

        <div>
          <Label className="mb-2 block">Category</Label>
          <Select value={category} onValueChange={(v) => onCategoryChange(v as ProductCategory)}>
            <SelectTrigger className="rounded-xl">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="mb-2 block">Price Range</Label>
          <Select value={priceRange} onValueChange={onPriceRangeChange}>
            <SelectTrigger className="rounded-xl">
              <SelectValue placeholder="Select price range" />
            </SelectTrigger>
            <SelectContent>
              {priceRanges.map((range) => (
                <SelectItem key={range.value} value={range.value}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="mb-2 block">Sort By</Label>
          <Select value={sort} onValueChange={(v) => onSortChange(v as SortOption)}>
            <SelectTrigger className="rounded-xl">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
