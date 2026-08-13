import Link from "next/link";

import { Icon } from "@/lib/icons";
import type { AuthLinks } from "@/lib/types";
import { cn } from "@/lib/utils";

type AuthActionsProps = {
  links: AuthLinks;
  className?: string;
  stretch?: boolean;
  onNavigate?: () => void;
};

export function AuthActions({ links, className, stretch = false, onNavigate }: AuthActionsProps) {
  return (
    <nav className={cn("flex items-center", className)} aria-label={links.ariaLabel}>
      <Link
        href={links.account.href}
        prefetch={false}
        onClick={onNavigate}
        className={cn(
          "group relative isolate inline-flex min-h-11 min-w-[8.75rem] items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-amber-200/65 bg-gradient-to-b from-amber-300 to-amber-500 px-4 text-sm font-bold leading-none text-forest-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_8px_22px_rgba(3,18,12,0.3)] transition duration-200 hover:-translate-y-0.5 hover:from-amber-200 hover:to-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950",
          stretch && "w-full min-w-0",
        )}
      >
        <Icon name={links.account.icon} size={18} strokeWidth={1.8} className="shrink-0" />
        <span>{links.account.label}</span>
      </Link>
    </nav>
  );
}
