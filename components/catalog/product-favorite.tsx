"use client";

import { useState } from "react";

import { IconButton } from "@/components/ui";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

type ProductFavoriteProps = {
  productName: string;
  addLabel: string;
  removeLabel: string;
  className?: string;
};

export function ProductFavorite({ productName, addLabel, removeLabel, className }: ProductFavoriteProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const actionLabel = isFavorite ? removeLabel : addLabel;

  return (
    <IconButton
      aria-label={`${actionLabel}: ${productName}`}
      aria-pressed={isFavorite}
      className={cn(
        "size-11 border-[#b9b8b1] bg-white/95 text-[#0a3e2e] shadow-[0_3px_10px_rgba(14,45,33,0.12)] backdrop-blur-sm hover:border-[#0a3e2e]",
        isFavorite && "!border-[#0a3e2e] !bg-[#0a3e2e] !text-white",
        className,
      )}
      onClick={() => setIsFavorite((current) => !current)}
    >
      <Icon name="heart" size={25} fill={isFavorite ? "currentColor" : "none"} strokeWidth={1.75} />
    </IconButton>
  );
}
