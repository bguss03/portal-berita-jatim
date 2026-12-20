import { useEffect, useRef } from 'react';
import type { NewsPost } from '../types/news';
import {
  formatWibDateTime,
  getDomainFromUrl,
  parsePostTitle,
  upgradeThumbnailUrl,
} from '../utils/format';
import { ArticleImage } from './ArticleImage';

interface ArticleDrawerProps {
  post: NewsPost | null;
  sourceLabel: string;
  categoryLabel: string;
  onClose: () => void;
}

export function ArticleDrawer({
  post,
  sourceLabel,
  categoryLabel,
  onClose,
}: ArticleDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!post) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [post, onClose]);

  if (!post) return null;

  const parsed = parsePostTitle(post.title);
  const domain = getDomainFromUrl(post.link);
  const wibDate = formatWibDateTime(post.pubDate);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink-strong/45"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex h-full w-full max-w-[540px] flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-headline"
      >
        <div className="flex min-h-[68px] items-center justify-between gap-4 border-b border-gray-5 px-6 py-3">
          <span className="text-[13px] font-semibold text-ink-strong">
            {`${sourceLabel} · ${categoryLabel}`}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border-0 bg-gray-6 text-[15px] font-semibold text-gray-1 hover:bg-gray-5 md:size-9"
            onClick={onClose}
            aria-label="Tutup ringkasan berita"
          >
            ×
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-[18px] overflow-y-auto p-6">
          <div className="aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-gray-6">
            <ArticleImage
              src={upgradeThumbnailUrl(post.thumbnail, 960)}
              alt={parsed.cleanTitle}
              width={492}
              height={277}
              isHero
            />
          </div>

          <span className="text-[11px] font-medium text-ink-muted">{wibDate}</span>

          {parsed.mediaTag && (
            <div>
              <span className="inline-block rounded bg-ink-strong px-1.5 py-0.5 text-[10px] font-semibold leading-[1.3] tracking-[0.03em] text-white">
                {parsed.mediaTag}
              </span>
            </div>
          )}

          <h2
            id="drawer-headline"
            className="m-0 text-2xl font-bold leading-[1.33] tracking-[-0.01em] text-ink-strong"
          >
            {parsed.cleanTitle}
          </h2>

          <p className="m-0 text-[15px] leading-[1.67] text-gray-2">
            {post.description}
          </p>
        </div>

        <div className="border-t border-gray-5 bg-white px-6 py-[18px]">
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary-500 px-[18px] py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 active:bg-primary-700 motion-reduce:transition-none"
          >
            {`Baca Lengkap di ${domain} ↗`}
          </a>
        </div>
      </div>
    </div>
  );
}
