import type { LucideIcon } from "lucide-react";
import { Camera, ChefHat, CookingPot, MessagesSquare } from "lucide-react";

import type { TrustIconName } from "@/lib/types";
import { cn } from "@/lib/utils";

import styles from "./trust-strip.module.css";

const trustIconMap = {
  cookingMatch: CookingPot,
  cookingGuide: ChefHat,
  realProductView: Camera,
  directAnswers: MessagesSquare,
} satisfies Record<TrustIconName, LucideIcon>;

type TrustIconProps = {
  name: TrustIconName;
  className?: string;
};

export function TrustIcon({ name, className }: TrustIconProps) {
  const PrimaryIcon = trustIconMap[name];

  return (
    <span className={cn(styles.iconFrame, className)} aria-hidden="true">
      <PrimaryIcon className={styles.primaryIcon} size={36} strokeWidth={1.55} />
    </span>
  );
}
