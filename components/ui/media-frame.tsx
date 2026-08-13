import Image from "next/image";
import type { CSSProperties } from "react";

import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  asset: ImageAsset;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
};

export function MediaFrame({ asset, className, imageClassName, sizes = "100vw", priority, fill = true }: MediaFrameProps) {
  const style = asset.position ? ({ objectPosition: asset.position } satisfies CSSProperties) : undefined;

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill={fill}
        priority={priority}
        sizes={sizes}
        style={style}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
