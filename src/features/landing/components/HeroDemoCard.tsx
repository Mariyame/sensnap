import { EyeOffIcon, LinesIcon } from '@/components/icons';
import { Badge, Highlight } from '@/components/ui';

/** A small preview of a result, next to the hero headline. */
export function HeroDemoCard() {
  return (
    <figure className="flex flex-col gap-6 rounded-panel border border-line bg-surface p-6 shadow-[0_24px_48px_-24px_rgb(27_36_48/0.25)] sm:p-8">
      <figcaption className="flex items-center gap-2 text-[0.8125rem] font-semibold text-subtle">
        <LinesIcon width={16} height={16} />
        Your text
      </figcaption>
      <p className="font-display text-xl leading-normal sm:text-2xl">
        Sara spent all night polishing her <Highlight>pitch</Highlight> for the new client.
      </p>
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-paper p-5">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="font-display text-2xl font-semibold">pitch</span>
          <Badge tone="accent">noun · in this sentence</Badge>
        </div>
        <p className="text-[1.0625rem] leading-normal">
          A short talk that tries to persuade someone to buy, invest or agree.
        </p>
        <p className="text-[0.9375rem] leading-normal text-muted">
          <strong className="text-ink">Example:</strong> Our pitch was only five minutes, but the
          investors loved it.
        </p>
        <p className="flex items-center gap-2 border-t border-dashed border-line-strong pt-3 text-[0.8125rem] text-subtle">
          <EyeOffIcon width={16} height={16} className="shrink-0" />
          Other dictionary meanings are hidden, so you can focus.
        </p>
      </div>
    </figure>
  );
}
