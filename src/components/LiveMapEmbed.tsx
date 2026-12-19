"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { AppWindow } from "./BrowserFrame";

/**
 * A working web app on a project page. Shows a still until the visitor asks
 * for it, so the page stays light; then loads the app in an iframe.
 */
export function LiveMapEmbed({
  src,
  title,
  poster,
  posterAlt,
}: {
  src: string;
  title: string;
  poster: StaticImageData;
  posterAlt: string;
}) {
  const [live, setLive] = useState(false);

  return (
    <AppWindow title={title}>
      <div className="relative aspect-[16/10] w-full bg-white">
        {live ? (
          <iframe src={src} title={`${title}, live map`} className="absolute inset-0 h-full w-full border-0" />
        ) : (
          <button
            type="button"
            onClick={() => setLive(true)}
            className="group absolute inset-0 block h-full w-full cursor-pointer"
            aria-label={`Load the live ${title} map`}
          >
            <Image src={poster} alt={posterAlt} placeholder="blur" priority sizes="(min-width: 1024px) 1040px, 100vw" className="h-full w-full object-cover object-top" />
            <span className="absolute inset-0 flex items-center justify-center bg-ink/10 transition-colors group-hover:bg-ink/20">
              <span className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg shadow-window">Try the live map</span>
            </span>
          </button>
        )}
      </div>
    </AppWindow>
  );
}
