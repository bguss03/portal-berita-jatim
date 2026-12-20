import type { NewsPost } from '../types/news';
import {
  formatRelativeTime,
  parsePostTitle,
  upgradeThumbnailUrl,
} from '../utils/format';
import { ArticleImage } from './ArticleImage';

interface NewsStripSectionProps {
  heading: string;
  posts: NewsPost[];
  defaultSourceLabel: string;
  onOpenPreview: (post: NewsPost) => void;
}

export function NewsStripSection({
  heading,
  posts,
  defaultSourceLabel,
  onOpenPreview,
}: NewsStripSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="border-t-2 border-ink-strong pt-4" aria-label={heading}>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="m-0 text-xl font-bold text-ink-strong">{heading}</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
        {posts.map((post) => {
          const parsed = parsePostTitle(post.title);
          const relative = formatRelativeTime(post.pubDate);

          return (
            <article
              key={post.link}
              className="flex min-w-0 flex-col gap-2.5 border-b border-gray-5 pb-[18px] last:border-b-0 md:border-b-0 md:pb-0"
            >
              <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-6">
                <ArticleImage
                  src={upgradeThumbnailUrl(post.thumbnail, 640)}
                  alt={parsed.cleanTitle}
                  width={413}
                  height={232}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-medium text-ink-muted">
                  {defaultSourceLabel}
                  {relative ? ` · ${relative}` : ''}
                </span>
                {parsed.mediaTag && (
                  <span className="inline-block rounded bg-ink-strong px-1.5 py-0.5 text-[10px] font-semibold leading-[1.3] tracking-[0.03em] text-white">
                    {parsed.mediaTag}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="line-clamp-2 border-0 bg-transparent p-0 text-left text-[17px] font-semibold leading-[1.4] text-ink-strong hover:text-primary-700"
                onClick={() => onOpenPreview(post)}
              >
                {parsed.cleanTitle}
              </button>

              <p className="m-0 line-clamp-2 text-sm leading-[1.5] text-gray-2">
                {post.description}
              </p>

              <div className="mt-auto pt-1">
                <button
                  type="button"
                  className="border-0 bg-transparent py-1 text-[13px] font-semibold text-primary-700 hover:underline"
                  onClick={() => onOpenPreview(post)}
                >
                  Baca ringkasan
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
