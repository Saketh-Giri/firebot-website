"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";

export interface GalleryItem {
  title: string;
  image: string;
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const item = active === null ? undefined : items[active];
  useLayoutEffect(() => {
    if (item && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      closeButton.current?.focus();
    }
  }, [item]);

  function step(direction: number) {
    setActive((current) =>
      current === null
        ? null
        : (current + direction + items.length) % items.length,
    );
  }

  return (
    <>
      <div className="gallery-grid">
        {items.map((entry, index) => (
          <button
            type="button"
            className="gallery-tile"
            key={entry.image}
            aria-haspopup="dialog"
            onClick={(event) => {
              opener.current = event.currentTarget;
              setActive(index);
            }}
          >
            <span className="thumb">
              <Image
                src={entry.image}
                alt=""
                fill
                sizes="(min-width: 1200px) 310px, (min-width: 640px) 45vw, 100vw"
              />
            </span>
            <span>{entry.title}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-labelledby={titleId}
        onClose={() => {
          setActive(null);
          opener.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            const lastButton =
              items.length > 1 ? nextButton.current : closeButton.current;
            const from = event.shiftKey ? closeButton.current : lastButton;
            const to = event.shiftKey ? lastButton : closeButton.current;
            if (event.target === from) {
              event.preventDefault();
              to?.focus();
            }
          }
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {item && active !== null && (
          <>
            <div className="flex items-center justify-between gap-4">
              <h2 id={titleId} className="text-xl sm:text-2xl">
                {item.title}
              </h2>
              <button
                type="button"
                ref={closeButton}
                className="icon-button"
                aria-label="Close photo"
                onClick={() => dialog.current?.close()}
              >
                <X size={22} aria-hidden />
              </button>
            </div>
            <div className="dialog-picture">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 1200px) 1160px, 100vw"
              />
            </div>
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                className="icon-button"
                aria-label="Previous photo"
                onClick={() => step(-1)}
                disabled={items.length < 2}
              >
                <ChevronLeft aria-hidden />
              </button>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="text-sm tabular-nums"
              >
                {active + 1} of {items.length}
                <span className="sr-only">, {item.title}</span>
              </p>
              <button
                type="button"
                ref={nextButton}
                className="icon-button"
                aria-label="Next photo"
                onClick={() => step(1)}
                disabled={items.length < 2}
              >
                <ChevronRight aria-hidden />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
