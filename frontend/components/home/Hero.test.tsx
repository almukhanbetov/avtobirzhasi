import { afterEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { Hero } from "./Hero";

function renderHero() {
  return render(
    <LanguageProvider>
      <Hero />
    </LanguageProvider>,
  );
}

afterEach(() => {
  localStorage.clear();
});

describe("Hero — free-listing notice", () => {
  it("shows the notice above the eyebrow and the title", () => {
    renderHero();
    const notice = screen.getByText("Размещение объявлений бесплатно!!!");
    const eyebrow = screen.getByText("Автомобильная биржа Казахстана");
    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Найдите автомобиль по вашей цене");
    expect(notice.compareDocumentPosition(eyebrow) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(notice.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("uses the Kazakh text, not the raw key", async () => {
    localStorage.setItem("avtobirzhasi_lang", "kz");
    renderHero();
    await waitFor(() => expect(screen.getByText("Хабарландыру жариялау тегін!!!")).toBeTruthy());
    expect(screen.queryByText("home.hero.freeListing")).toBeNull();
  });
});
