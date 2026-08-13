import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

import { CategoryCard } from "./category-card";

type CategoryGridProps = {
  categories: Category[];
  className?: string;
};

export function CategoryGrid({ categories, className }: CategoryGridProps) {
  return (
    <div className={cn("grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6", className)}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          className="md:last:col-span-2 md:last:w-[calc(50%-0.625rem)] md:last:justify-self-center lg:last:col-span-1 lg:last:w-full"
        />
      ))}
    </div>
  );
}
