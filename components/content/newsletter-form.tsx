"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui";
import { Icon } from "@/lib/icons";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <label className="sr-only" htmlFor="newsletter-email">ایمیل</label>
      <input id="newsletter-email" name="email" type="email" required placeholder="ایمیل شما برای خبرهای امیران" className="min-h-12 flex-1 rounded-full border border-white/15 bg-white/10 px-5 text-sm text-white outline-none placeholder:text-white/40 focus:border-rice-200 focus:ring-2 focus:ring-rice-200/20" />
      <Button type="submit" variant="light" className="min-h-12 shrink-0">
        <Icon name="send" size={16} />
        ثبت درخواست
      </Button>
      <p className="sr-only" aria-live="polite">{submitted ? "این فرم پس از اتصال سرویس خبرنامه فعال می‌شود." : ""}</p>
    </form>
  );
}
