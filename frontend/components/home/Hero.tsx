"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface pb-24 pt-16 sm:pt-20">
      <Container>
        {/* Free-listing notice: amber pill with dark text reads the same in
            light and dark themes (no theme-specific colours needed); the
            amber box-shadow gives the soft glow. */}
        <div className="mb-10 flex justify-center sm:mb-12">
          <p className="rounded-full bg-amber-400 px-5 py-2.5 text-center text-base font-extrabold tracking-tight text-amber-950 shadow-[0_0_24px_rgba(245,158,11,0.55)] sm:px-7 sm:py-3 sm:text-xl">
            {t("home.hero.freeListing")}
          </p>
        </div>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div className="flex flex-col items-start gap-7">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand">
              {t("home.hero.eyebrow")}
            </span>
            <h1 className="text-[42px] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-[54px] lg:text-[64px]">
              {t("home.hero.title")}
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              {t("home.hero.description")}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/cars" size="lg">
                {t("home.hero.buyCta")}
              </Button>
              <Button href="/sell/new" variant="secondary" size="lg">
                {t("home.hero.sellCta")}
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-background sm:aspect-[16/11]">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80"
              alt={t("home.hero.imageAlt")}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
