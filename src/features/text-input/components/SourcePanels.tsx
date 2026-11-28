import { useId } from 'react';

import { ImageIcon } from '@/components/icons';
import { Button } from '@/components/ui';

/** Type or paste: a large text area. */
export function TextPanel() {
  const textareaId = useId();
  const tipId = useId();

  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={textareaId} className="text-sm font-semibold">
        Your text
      </label>
      <textarea
        id={textareaId}
        name="text"
        rows={8}
        aria-describedby={tipId}
        placeholder="Paste a paragraph from an article, a book, a lesson or an email…"
        className="w-full resize-y rounded-2xl border-[1.5px] border-line-strong bg-surface px-5 py-4 font-display text-lg leading-relaxed text-ink placeholder:text-subtle sm:text-xl"
      />
      <p id={tipId} className="text-sm text-subtle">
        Tip: give at least a full sentence. More context means a more precise meaning.
      </p>
    </div>
  );
}

/** Snap a page: the camera frame. The camera itself is connected in a later step. */
export function ScanPanel() {
  const corner = 'absolute size-8 border-highlight';

  return (
    <div className="flex flex-col items-center gap-5 rounded-panel bg-ink p-6 text-paper sm:p-8">
      <div className="relative flex h-60 w-full max-w-md items-center justify-center rounded-2xl bg-ink-soft">
        <span
          aria-hidden="true"
          className={`${corner} top-4 left-4 rounded-tl-md border-t-[3px] border-l-[3px]`}
        />
        <span
          aria-hidden="true"
          className={`${corner} top-4 right-4 rounded-tr-md border-t-[3px] border-r-[3px]`}
        />
        <span
          aria-hidden="true"
          className={`${corner} bottom-4 left-4 rounded-bl-md border-b-[3px] border-l-[3px]`}
        />
        <span
          aria-hidden="true"
          className={`${corner} right-4 bottom-4 rounded-br-md border-r-[3px] border-b-[3px]`}
        />
        <span className="text-[0.9375rem] text-paper/80">Point your camera at the page</span>
      </div>
      <Button variant="highlight">Start camera</Button>
      <p className="text-center text-sm text-paper/80">
        Sensnap turns the photo into text you can select from.
      </p>
    </div>
  );
}

/** Upload a photo or a screenshot. */
export function PhotoPanel() {
  const inputId = useId();

  return (
    <label
      htmlFor={inputId}
      className="flex cursor-pointer flex-col items-center gap-3 rounded-panel border-2 border-dashed border-line-strong bg-surface px-6 py-12 text-center"
    >
      <ImageIcon width={40} height={40} className="text-accent" />
      <span className="text-[1.0625rem] font-semibold">Drop a photo or screenshot here</span>
      <span className="text-sm text-subtle">JPG or PNG of a page, a worksheet or a sign</span>
      <input id={inputId} name="photo" type="file" accept="image/*" className="text-sm" />
    </label>
  );
}
