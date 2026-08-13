import type { CSSProperties } from "react";

import type { TrustItem as TrustItemData } from "@/lib/types";
import { cn } from "@/lib/utils";

import { TrustIcon } from "./trust-icon";
import styles from "./trust-strip.module.css";

type TrustItemProps = {
  item: TrustItemData;
  sequence: number;
  className?: string;
};

type TrustSequenceStyle = CSSProperties & {
  "--trust-order": number;
};

export function TrustItem({ item, sequence, className }: TrustItemProps) {
  const sequenceStyle: TrustSequenceStyle = { "--trust-order": sequence };

  return (
    <li className={cn(styles.item, className)} style={sequenceStyle}>
      <TrustIcon name={item.icon} />
      <div className={cn(styles.itemCopy, "relative z-10 mt-3 min-w-0 text-center sm:ms-3 sm:mt-0 sm:text-start")}>
        <h3 className="text-[0.875rem] font-bold leading-6 text-forest-950 sm:text-[0.9375rem] xl:text-base">{item.title}</h3>
        <p className="mx-auto mt-1 max-w-[15rem] text-[0.68rem] font-medium leading-5 text-forest-800/60 sm:mx-0 sm:mt-1.5 sm:text-[0.72rem] sm:leading-5">
          {item.description}
        </p>
      </div>
    </li>
  );
}
