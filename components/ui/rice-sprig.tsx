import type { ComponentPropsWithoutRef } from "react";

export function RiceSprig(props: ComponentPropsWithoutRef<"svg">) {
  return (
    <svg viewBox="0 0 132 78" fill="none" aria-hidden="true" {...props}>
      <path d="M7 70C34 63 54 47 73 32C90 19 107 12 126 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M37 57C35 45 37 36 44 27" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M56 45C55 33 59 23 66 16" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M76 30C79 19 86 11 95 6" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <g fill="currentColor">
        <ellipse cx="27" cy="63" rx="8" ry="3.4" transform="rotate(-20 27 63)" />
        <ellipse cx="39" cy="54" rx="8" ry="3.4" transform="rotate(-34 39 54)" />
        <ellipse cx="47" cy="45" rx="8" ry="3.4" transform="rotate(-48 47 45)" />
        <ellipse cx="52" cy="34" rx="8" ry="3.4" transform="rotate(-62 52 34)" />
        <ellipse cx="61" cy="37" rx="8" ry="3.4" transform="rotate(-30 61 37)" />
        <ellipse cx="67" cy="25" rx="8" ry="3.4" transform="rotate(-52 67 25)" />
        <ellipse cx="76" cy="20" rx="8" ry="3.4" transform="rotate(-36 76 20)" />
        <ellipse cx="87" cy="16" rx="8" ry="3.4" transform="rotate(-27 87 16)" />
        <ellipse cx="98" cy="12" rx="8" ry="3.4" transform="rotate(-20 98 12)" />
        <ellipse cx="109" cy="9" rx="8" ry="3.4" transform="rotate(-12 109 9)" />
        <ellipse cx="45" cy="60" rx="7.5" ry="3.2" transform="rotate(9 45 60)" />
        <ellipse cx="59" cy="51" rx="7.5" ry="3.2" transform="rotate(-5 59 51)" />
        <ellipse cx="72" cy="40" rx="7.5" ry="3.2" transform="rotate(-13 72 40)" />
      </g>
    </svg>
  );
}
