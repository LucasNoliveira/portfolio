'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { ProjectImage } from '../content/types';

interface Props {
  label: string;
  images: ProjectImage[];
}

/** Screenshot viewer: a row of tabs above one large image. Arrow keys move between tabs. */
export function ProjectGallery({ label, images }: Props) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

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
        </div>
      ))}
    </div>
  );
}
