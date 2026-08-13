import { Icon } from "@/lib/icons";
import type { ProcessStep as ProcessStepData } from "@/lib/types";

export function ProcessStep({ step }: { step: ProcessStepData }) {
  return (
    <article className="relative flex h-full flex-col items-center rounded-[1.5rem] border border-[#e1dacb] bg-[#fffefa]/90 px-5 py-7 text-center shadow-[0_12px_34px_rgba(23,61,43,0.06)]">
      <span className="grid size-14 place-items-center rounded-full border border-[#dfd4bd] bg-rice-100 text-forest-700 shadow-sm">
        <Icon name={step.icon} size={21} strokeWidth={1.7} />
      </span>
      <span className="mt-4 text-[11px] font-bold tracking-[0.2em] text-[#ad7d25]">{step.number}</span>
      <h3 className="mt-2 text-base font-bold text-[#06402e]">{step.title}</h3>
      <p className="mt-2 max-w-[13rem] text-xs font-medium leading-6 text-[#607a6d]">{step.description}</p>
    </article>
  );
}
