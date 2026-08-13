import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandMarkProps = {
  variant?: "horizontal" | "stacked";
  className?: string;
};

const brandLogo = {
  horizontal: {
    src: "/images/brand/amiran-logo-horizontal-on-dark.svg",
    width: 1116,
    height: 470,
    sizes: "(min-width: 640px) 128px, 120px",
  },
  stacked: {
    src: "/images/brand/amiran-logo-on-dark.svg",
    width: 683,
    height: 979,
    sizes: "(min-width: 640px) 136px, 128px",
  },
} as const;

export function BrandMark({ variant = "stacked", className }: BrandMarkProps) {
  const logo = brandLogo[variant];
  const isHorizontal = variant === "horizontal";

  return (
    <Link
      href="#home"
      dir="ltr"
      className={cn(
        "group relative inline-flex shrink-0 overflow-hidden border border-amber-200/15 bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(255,255,255,0.012))] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_9px_24px_rgba(1,13,9,0.18)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-amber-200/35 hover:bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.02))] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.065),0_11px_28px_rgba(1,13,9,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b3023]",
        isHorizontal
          ? "h-12 w-[7.5rem] rounded-xl sm:h-[3.25rem] sm:w-32"
          : "h-44 w-32 rounded-[1.75rem] sm:h-48 sm:w-[8.5rem]",
        className,
      )}
      aria-label="آمیران، صفحه اصلی"
    >
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        sizes={logo.sizes}
        loading={isHorizontal ? "eager" : "lazy"}
        unoptimized
        className={cn(
          "h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(224,164,58,0.16)] transition duration-300 group-hover:scale-[1.018]",
          isHorizontal ? "p-1" : "p-3",
        )}
      />
    </Link>
  );
}
