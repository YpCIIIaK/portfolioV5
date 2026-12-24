"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CHAPTERS, THREADS, TOTALS, threadStarts, type Bi, type Stop, type ThreadId } from "@/lib/evolution";
import { useEditor } from "@/lib/store";
import { useL } from "@/components/v6/ui";

const STARTS = threadStarts(CHAPTERS);
/** Index of each chapter's header among all rows. */
const HEAD_ROW = CHAPTERS.map((_, i) => CHAPTERS.slice(0, i).reduce((n, c) => n + 1 + c.stops.length, 0));
const MONTHS: Record<"ru" | "en", string[]> = {
  ru: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const noop = () => () => {};
/** The look chosen in the 6.0 showcase; the server always renders the default. */
function useSaved(key: string, fallback: string) {
  return useSyncExternalStore(
    noop,
    () => {
      try {
        return localStorage.getItem(key) ?? fallback;
      } catch {
        return fallback;
      }
    },
    () => fallback,
  );
}

/** The six lines beside a row. Rows touch, so the pieces join into continuous lines. */
function Rail({ row, stop, focus }: { row: number; stop?: ThreadId; focus: ThreadId | null }) {
  return (
    <div aria-hidden className="relative w-[66px] shrink-0 self-stretch sm:w-[132px]">
      {THREADS.map((t, i) => {
        const start = STARTS[t.id];
        if (row < start) return null;
        const dim = focus !== null && focus !== t.id;
        return (
          <span
            key={t.id}
            className="absolute bottom-0 w-[3px] -translate-x-1/2 transition-opacity sm:w-1"
            style={{
              left: `${((i + 0.5) / THREADS.length) * 100}%`,
              top: row === start ? 28 : 0,
              background: t.color,
              opacity: dim ? 0.15 : 1,
            }}
          >
            {stop === t.id && (
              <span
                className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-[var(--bg)] sm:h-5 sm:w-5 sm:border-4"
                style={{ borderColor: t.color, top: row === start ? 0 : 28 }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

function StopRow({ stop, row, focus }: { stop: Stop; row: number; focus: ThreadId | null }) {
  const { lang, l } = useL();
  const t = (b: Bi) => l(b[0], b[1]);
  const [y, m] = stop.date.split("-");
  const name = t(stop.name);
  const external = stop.href?.startsWith("http");
  const title = (
    <>
      {name}
      {stop.href && <ArrowUpRight size={16} className="ml-1 inline-block align-[-2px] text-[var(--muted)]" />}
    </>
  );
  const linkCls = "rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--a))]";
  return (
    <li
      className="flex gap-3 transition-opacity sm:gap-6"
    >
      <Rail row={row} stop={stop.thread} focus={focus} />
      <div
        className="min-w-0 flex-1 pb-6 pt-3.5 transition-opacity"
        style={{ opacity: focus && focus !== stop.thread ? 0.35 : 1 }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="text-[18px] font-semibold leading-7">
            {!stop.href ? (
              title
            ) : external ? (
              <a href={stop.href} target="_blank" rel="noreferrer" className={linkCls}>{title}</a>
            ) : (
              <Link href={stop.href} className={linkCls}>{title}</Link>
            )}
          </h3>
          <span className="text-[13px] tabular-nums text-[var(--muted)]">
            {MONTHS[lang === "en" ? "en" : "ru"][Number(m) - 1]} {y}
            {stop.lines && ` · ${stop.lines.toLocaleString(lang === "en" ? "en-US" : "ru-RU")} ${l("строк", "lines")}`}
          </span>
        </div>
        <p className="mt-0.5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">{t(stop.note)}</p>
      </div>
    </li>
  );
}

export function Evolution() {
  const { l, lang } = useL();
  const t = (b: Bi) => l(b[0], b[1]);
  const toggleLang = useEditor((s) => s.toggleLang);
  const hydrateSettings = useEditor((s) => s.hydrateSettings);
  const theme = useSaved("v6-theme", "night");
  const accent = useSaved("v6-accent", "violet");
  const [focus, setFocus] = useState<ThreadId | null>(null);

  useEffect(() => {
    hydrateSettings();
  }, [hydrateSettings]);

  const lastRow = HEAD_ROW[HEAD_ROW.length - 1] + CHAPTERS[CHAPTERS.length - 1].stops.length + 1;

  return (
    // The site locks body scrolling for the IDE layout, so this page scrolls its own container.
    <div
      lang={lang}
      data-v6-theme={theme}
      data-v6-accent={accent}
      className="v6 h-dvh w-full overflow-x-hidden overflow-y-auto font-sans"
    >
      <header className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 text-[14px] sm:px-6">
        <Link href="/" className="flex h-11 items-center gap-2 text-[var(--muted)] hover:text-[var(--fg)]">
          <ArrowLeft size={16} /> {l("На сайт", "Back to the site")}
        </Link>
        <button onClick={toggleLang} className="h-11 px-2 text-[var(--muted)] hover:text-[var(--fg)]">
          {lang === "en" ? "Русский" : "English"}
        </button>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <h1 className="mt-8 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          {l("От бота в архиве до 10 000 репозиториев", "From a zipped-up bot to 10,000 repositories")}
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
          {l(
            "Так менялись мои увлечения с 2022 года. Каждая линия начинается там, где появился новый интерес, и ни одна пока не закончилась.",
            "This is how my interests have changed since 2022. Each line begins where a new one appeared, and none has ended yet.",
          )}
        </p>

        <div role="group" aria-label={l("Выделить увлечение", "Highlight an interest")} className="mb-6 mt-8 flex flex-wrap gap-2">
          {THREADS.map((th) => (
            <button
              key={th.id}
              aria-pressed={focus === th.id}
              onClick={() => setFocus(focus === th.id ? null : th.id)}
              className="flex h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-[14px] transition-colors hover:bg-[var(--card-hover)] aria-pressed:border-[var(--fg)]"
            >
              <span className="h-3 w-3 rounded-full" style={{ background: th.color }} />
              {t(th.name)}
            </button>
          ))}
        </div>

        {CHAPTERS.map((c, ci) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`}>
            <div className="flex gap-3 sm:gap-6">
              <Rail row={HEAD_ROW[ci]} focus={focus} />
              <div className="min-w-0 flex-1 pb-5 pt-10">
                <p className="text-[14px] text-[var(--muted)]">{t(c.years)}</p>
                <h2 id={`${c.id}-h`} className="mt-1 text-balance text-[28px] font-semibold leading-tight tracking-tight sm:text-4xl">
                  {t(c.title)}
                </h2>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed">{t(c.text)}</p>
              </div>
            </div>
            <ul>
              {c.stops.map((s, si) => (
                <StopRow key={s.name[1]} stop={s} row={HEAD_ROW[ci] + 1 + si} focus={focus} />
              ))}
            </ul>
          </section>
        ))}

        <section className="flex gap-3 sm:gap-6">
          <Rail row={lastRow} focus={focus} />
          <div className="min-w-0 flex-1 pt-10">
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight sm:text-4xl">
              {l("Линии идут дальше", "The lines go on")}
            </h2>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {TOTALS.map((x) => (
                <div key={x.label[1]} className="flex flex-col-reverse">
                  <dt className="text-[14px] text-[var(--muted)]">{t(x.label)}</dt>
                  <dd className="text-2xl font-semibold tabular-nums sm:text-3xl">
                    {x.value.toLocaleString(lang === "en" ? "en-US" : "ru-RU")}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-[var(--muted)]">
              {l(
                "Данные GitHub на декабрь 2026, без библиотек, сборок, шаблонов и автоматических коммитов. На странице показаны не все проекты.",
                "GitHub data as of December 2026, without libraries, builds, templates or automated commits. Not every project is shown here.",
              )}
            </p>
            <a
              href="https://t.me/bigboyvova"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex h-12 items-center rounded-full bg-[var(--fg)] px-6 text-[15px] font-semibold text-[var(--bg)] hover:opacity-90"
            >
              {l("Обсудить следующий проект", "Talk about the next project")}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
