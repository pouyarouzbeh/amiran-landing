import { Icon } from "@/lib/icons";

type RatingProps = {
  value: number;
  label?: string;
};

export function Rating({ value, label }: RatingProps) {
  return (
    <div className="flex items-center gap-1.5" aria-label={label ?? `امتیاز ${value} از ۵`}>
      <div className="flex gap-0.5 text-amber-500" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Icon key={index} name="star" className={index < value ? "fill-current" : "text-forest-800/15"} size={14} strokeWidth={1.5} />
        ))}
      </div>
      {label ? <span className="text-xs text-forest-800/50">{label}</span> : null}
    </div>
  );
}
