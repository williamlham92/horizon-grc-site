"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { IconClose, IconNews } from "@/components/icons";

type NewsItem = {
  id: string;
  date: string;
  category: string;
  headline: string;
  summary: string;
  source_name: string;
  source_url: string;
};

type NewsFeed = {
  feed_title: string;
  last_updated: string;
  items: NewsItem[];
};

const MIN_KEY = "horizon_news_minimized";
const READ_KEY = "horizon_news_read_ids";

function formatUpdated(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatItemDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function NewsWidget({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const titleId = useId();
  const [feed, setFeed] = useState<NewsFeed | null>(null);
  const [open, setOpen] = useState(false);
  const readKey = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("horizon-news-read", onStoreChange);
      window.addEventListener("storage", onStoreChange);
      return () => {
        window.removeEventListener("horizon-news-read", onStoreChange);
        window.removeEventListener("storage", onStoreChange);
      };
    },
    () => localStorage.getItem(READ_KEY) || "[]",
    () => "[]",
  );
  const readIds = useMemo(() => {
    try {
      const stored = JSON.parse(readKey) as string[];
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }, [readKey]);

  useEffect(() => {
    fetch("/data/news.json")
      .then((response) => response.json())
      .then((data: NewsFeed) => setFeed(data))
      .catch(() => setFeed(null));
  }, []);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const unread = useMemo(() => {
    if (!feed) return false;
    return feed.items.some((item) => !readIds.includes(item.id));
  }, [feed, readIds]);

  function close() {
    setOpen(false);
    localStorage.setItem(MIN_KEY, "1");
  }

  function toggle() {
    if (open) {
      close();
      return;
    }
    setOpen(true);
    localStorage.setItem(MIN_KEY, "0");
    if (feed) {
      const ids = feed.items.map((item) => item.id);
      localStorage.setItem(READ_KEY, JSON.stringify(ids));
      window.dispatchEvent(new Event("horizon-news-read"));
    }
  }

  return (
    <div className="no-print pointer-events-auto flex flex-col items-end gap-3">
      {open && feed ? (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="w-[min(100vw-1.5rem,24rem)] overflow-hidden rounded-2xl border border-line bg-paper-2 shadow-[0_22px_60px_rgba(12,27,58,0.2)]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
            <div>
              <h2 id={titleId} className="text-sm font-semibold">
                {feed.feed_title}
              </h2>
              <p className="text-xs text-muted">Updated {formatUpdated(feed.last_updated)}</p>
              <Link
                href="/enforcement-heatmap/"
                onClick={close}
                className="mt-2 inline-flex text-xs font-semibold text-deep hover:underline"
              >
                Open the enforcement heatmap
              </Link>
            </div>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line"
              aria-label="Minimize news updates"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>
          <ul className="max-h-[min(28rem,60vh)] space-y-4 overflow-y-auto px-4 py-4">
            {feed.items.map((item) => (
              <li key={item.id} className="border-b border-line pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-muted">
                  <span>{formatItemDate(item.date)}</span>
                  <span className="rounded-full bg-deep/10 px-2 py-0.5 font-semibold text-deep dark:bg-sky/15 dark:text-sky">
                    {item.category}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-5">{item.headline}</p>
                <p className="mt-1 text-sm leading-5 text-muted">{item.summary}</p>
                <a
                  href={item.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex text-sm font-semibold text-deep hover:underline"
                >
                  Read source · {item.source_name}
                </a>
              </li>
            ))}
          </ul>
          <div className="border-t border-line px-4 py-3">
            <Link
              href="/enforcement-heatmap/"
              onClick={close}
              className="inline-flex w-full items-center justify-center rounded-full bg-deep px-4 py-2 text-sm font-semibold text-white hover:bg-primary"
            >
              View the 2026 litigation themes heatmap
            </Link>
          </div>
        </section>
      ) : null}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Minimize privacy news" : "Open privacy and regulatory news"}
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-deep text-white shadow-[0_12px_30px_rgba(30,64,175,0.35)] hover:bg-primary"
      >
        <IconNews className="h-6 w-6" />
        {unread ? (
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
        ) : null}
      </button>
    </div>
  );
}
