"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "horizon_cookie_notice_ack";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("horizon-cookie-notice", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("horizon-cookie-notice", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(KEY) !== "1";
}

function getServerSnapshot() {
  return false;
}

export function CookieBanner({ hidden }: { hidden?: boolean }) {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!visible || hidden) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and local storage notice"
      className="no-print pointer-events-auto max-w-md rounded-2xl border border-line bg-paper-2 p-4 shadow-[0_18px_50px_rgba(12,27,58,0.16)]"
    >
      <p className="text-sm leading-6 text-ink">
        We use only essential cookies and local storage needed to run this site, such as remembering your theme preference and this notice. We don&apos;t use advertising or analytics cookies.{" "}
        <Link href="/privacy-policy/" className="font-semibold text-deep underline-offset-2 hover:underline">
          Privacy Policy
        </Link>
      </p>
      <button
        type="button"
        className="mt-3 rounded-full bg-deep px-4 py-2 text-sm font-semibold text-white hover:bg-primary"
        onClick={() => {
          localStorage.setItem(KEY, "1");
          window.dispatchEvent(new Event("horizon-cookie-notice"));
        }}
      >
        Got it
      </button>
    </div>
  );
}
