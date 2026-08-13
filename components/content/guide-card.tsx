import { Icon } from "@/lib/icons";
import type { GuideCardData } from "@/lib/types";

export function GuideCard({ guide, featured }: { guide: GuideCardData; featured?: boolean }) {
  return (
    <article className={featured ? "rounded-[1.5rem] border border-[#c9d9cc] bg-[#f3f7f2] p-6 shadow-soft sm:p-8" : "rounded-[1.5rem] border border-[#e1dacb] bg-[#fffefa] p-6 shadow-card sm:p-8"}>
      <div className={featured ? "grid size-12 place-items-center rounded-2xl bg-white text-forest-700 shadow-sm" : "grid size-12 place-items-center rounded-2xl bg-rice-100 text-forest-700"}>
        <Icon name={guide.icon} size={22} />
      </div>
      <p className="mt-7 text-xs font-bold text-forest-600">{guide.subtitle}</p>
      <h3 className="mt-2 text-2xl font-bold text-[#06402e]">{guide.title}</h3>
      <p className="mt-4 text-sm font-medium leading-7 text-[#607a6d]">{guide.description}</p>
    </article>
  );
}
