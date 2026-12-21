"use client";

import { useState } from "react";
import { CookieBanner } from "@/components/cookie-banner";
import { NewsWidget } from "@/components/news-widget";

export function SiteChrome() {
  const [newsOpen, setNewsOpen] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex items-end gap-3 p-3 sm:p-4">
      <div className="min-w-0 flex-1">
        <CookieBanner hidden={newsOpen} />
      </div>
      <div className="ml-auto shrink-0">
        <NewsWidget onOpenChange={setNewsOpen} />
      </div>
    </div>
  );
}
