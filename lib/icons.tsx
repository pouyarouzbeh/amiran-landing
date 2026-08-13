import type { LucideIcon, LucideProps } from "lucide-react";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  Box,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Heart,
  Leaf,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  UserPlus,
  Wheat,
  X,
} from "lucide-react";

export const iconMap = {
  arrowLeft: ArrowLeft,
  arrowUpLeft: ArrowUpLeft,
  badgeCheck: BadgeCheck,
  box: Box,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  help: CircleHelp,
  heart: Heart,
  leaf: Leaf,
  menu: Menu,
  message: MessageCircle,
  package: PackageCheck,
  phone: Phone,
  search: Search,
  send: Send,
  shield: ShieldCheck,
  shoppingBag: ShoppingBag,
  shoppingCart: ShoppingCart,
  sparkles: Sparkles,
  star: Star,
  truck: Truck,
  userPlus: UserPlus,
  wheat: Wheat,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = iconMap[name];
  return <Component aria-hidden="true" {...props} />;
}
