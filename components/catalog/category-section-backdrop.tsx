import Image from "next/image";

import type { ImageAsset } from "@/lib/types";

export function CategorySectionBackdrop({ background }: { background: ImageAsset }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[#fbf8f0]">
      <Image
        src={background.src}
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        style={background.position ? { objectPosition: background.position } : undefined}
        className="object-cover"
      />
    </div>
  );
}
