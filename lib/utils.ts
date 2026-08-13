export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const persianNumberFormatter = new Intl.NumberFormat("fa-IR", {
  maximumFractionDigits: 0,
});

export function formatPersianNumber(value: number) {
  return persianNumberFormatter.format(value);
}

export function getDiscountPercentage(amount: number, compareAtAmount?: number) {
  if (!compareAtAmount || compareAtAmount <= amount) {
    return null;
  }

  return Math.round(((compareAtAmount - amount) / compareAtAmount) * 100);
}

export function normalizePersianSearch(value: string) {
  return value
    .normalize("NFKD")
    .toLocaleLowerCase("fa-IR")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\u200f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
