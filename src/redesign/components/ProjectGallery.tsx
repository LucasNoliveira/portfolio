'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { ProjectImage } from '../content/types';

interface Props {
  label: string;
  images: ProjectImage[];
  expandLabel: string;
  closeLabel: string;
}

/** Screenshot viewer: a row of tabs above one large image. Arrow keys move between tabs. */
export function ProjectGallery({ label, images, expandLabel, closeLabel }: Props) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);

  const go = (index: number) => {
    const next = (index + images.length) % images.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); }
    else if (event.key === 'Home') { event.preventDefault(); go(0); }
    else if (event.key === 'End') { event.preventDefault(); go(images.length - 1); }
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="mb-3 flex flex-wrap gap-2">
        {images.map((image, i) => (
          <button
            key={image.src}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            type="button"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(event) => onKeyDown(event, i)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm ${
              i === active ? 'border-ink bg-ink text-paper' : 'border-rule text-muted hover:text-ink'
            }`}
          >
            {image.label}
          </button>
        ))}
      </div>
      {images.map((image, i) => (
        <div
          key={image.src}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          className="overflow-hidden rounded-xl border border-rule bg-paper-2"
        >
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            aria-label={`${expandLabel}: ${image.label}`}
            className="block w-full cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              width={1600}
              height={900}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="block h-auto w-full"
            />
          </button>
        </div>
      ))}
      <dialog
        ref={dialog}
        aria-label={images[active].alt}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="m-auto max-h-[94vh] max-w-[96vw] overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute -top-11 right-0 cursor-pointer rounded-full bg-paper px-4 py-1.5 text-sm text-ink"
        >
          {closeLabel}
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[active].src} alt={images[active].alt} className="block max-h-[90vh] max-w-[96vw] rounded-lg object-contain" />
      </dialog>
    </div>
  );
}
