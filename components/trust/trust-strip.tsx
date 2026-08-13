import { Container } from "@/components/ui";
import type { TrustContent } from "@/lib/types";
import { cn } from "@/lib/utils";

import { TrustItem } from "./trust-item";
import { TrustMotionList } from "./trust-motion-list";
import styles from "./trust-strip.module.css";

type TrustStripProps = {
  content: TrustContent;
  className?: string;
};

export function TrustStrip({ content, className }: TrustStripProps) {
  return (
    <section
      id="benefits"
      aria-label={content.ariaLabel}
      className={cn("relative z-10 scroll-mt-6 border-t border-[#e7dfd0]/70 bg-[var(--landing-surface)] px-3 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10", className)}
    >
      <Container className="!max-w-[82rem] !px-0">
        <div className={styles.orbitFrame}>
          <TrustMotionList className={styles.list}>
            {content.items.map((item, index) => (
              <TrustItem key={item.id} item={item} sequence={index} />
            ))}
          </TrustMotionList>
        </div>
      </Container>
    </section>
  );
}
