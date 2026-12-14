"use client";

import { ArrowRight, GitMerge, Phone, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ADMIN_CONTACT } from "@/lib/contact/adminContact";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// The left ("Купить сейчас по текущей цене") card always carries the
// Halyk QR payment area — identical on the homepage and on /buy, which
// both render this one component. The right card never does.
// The left card's description carries a `{phone}` placeholder that
// becomes a clickable tel: link to the admin number (same brand-blue
// as the other links on the card). Strings without it render as-is.
function renderDescription(text: string) {
  const parts = text.split("{phone}");
  if (parts.length === 1) return text;
  return parts.flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <a
            key={i}
            href={`tel:${ADMIN_CONTACT.telPhone}`}
            className="whitespace-nowrap font-semibold text-brand hover:text-brand-dark"
          >
            {ADMIN_CONTACT.telPhone}
          </a>,
          part,
        ],
  );
}

export function BuyingWays() {
  const { t } = useLanguage();

  const ways = [
    {
      icon: ShoppingBag,
      title: t("home.buyingWays.way1.title"),
      description: t("home.buyingWays.way1.description"),
      points: [
        t("home.buyingWays.way1.point1"),
        t("home.buyingWays.way1.point2"),
        t("home.buyingWays.way1.point3"),
        t("home.buyingWays.way1.point4"),
      ],
      href: "/cars",
      cta: t("home.buyingWays.way1.cta"),
      qr: true,
    },
    {
      icon: GitMerge,
      title: t("home.buyingWays.way2.title"),
      description: t("home.buyingWays.way2.description"),
      points: [
        t("home.buyingWays.way2.point1"),
        t("home.buyingWays.way2.point2"),
        t("home.buyingWays.way2.point3"),
      ],
      href: "/exchange",
      cta: t("home.buyingWays.way2.cta"),
      qr: false,
    },
  ];

  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          eyebrow={t("home.buyingWays.eyebrow")}
          title={t("home.buyingWays.title")}
          description={t("home.buyingWays.description")}
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {ways.map((way) => (
            <div
              key={way.title}
              className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-8 sm:p-10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand">
                <way.icon size={24} strokeWidth={2} />
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {way.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {renderDescription(way.description)}
                </p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {way.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[15px] text-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {point}
                  </li>
                ))}
              </ul>

              {way.qr ? (
                <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-background p-4 text-center sm:flex-row sm:items-center sm:gap-5 sm:p-5 sm:text-left">
                  {/* Plain, eager <img>: served straight from /public, a QR
                      must not be re-encoded or lazy-loaded. White padding
                      keeps it readable on the dark card. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/halyk-qr.jpg"
                    alt={t("buy.qr.imageAlt")}
                    width={595}
                    height={842}
                    loading="eager"
                    decoding="sync"
                    className="block h-auto w-[180px] max-w-full shrink-0 rounded-lg bg-white object-contain p-2 shadow-sm sm:w-[210px]"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-[14px] font-medium leading-snug text-foreground">
                      {t("buy.qr.text")}
                    </span>
                    <a
                      href={`tel:${ADMIN_CONTACT.telPhone}`}
                      className="inline-flex items-center gap-2 self-center text-[17px] font-semibold text-brand hover:text-brand-dark sm:self-start"
                    >
                      <Phone size={16} strokeWidth={2} />
                      {ADMIN_CONTACT.displayPhone}
                    </a>
                  </div>
                </div>
              ) : null}

              <Link
                href={way.href}
                className="mt-auto inline-flex items-center gap-2 text-[15px] font-semibold text-brand hover:text-brand-dark"
              >
                {way.cta}
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
