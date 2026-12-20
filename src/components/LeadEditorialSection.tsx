import type { NewsPost } from '../types/news';
import {
  formatRelativeTime,
  formatWibDateTime,
  parsePostTitle,
  upgradeThumbnailUrl,
} from '../utils/format';
import { ArticleImage } from './ArticleImage';

interface LeadEditorialSectionProps {
  leadPost: NewsPost;
  railPosts: NewsPost[];
  sourceLabel: string;
  onOpenPreview: (post: NewsPost) => void;
}

export function LeadEditorialSection({
  leadPost,
  railPosts,
  sourceLabel,
  onOpenPreview,
}: LeadEditorialSectionProps) {
  const leadParsed = parsePostTitle(leadPost.title);
  const leadWib = formatWibDateTime(leadPost.pubDate);

  return (
    <section
      className="mb-9 grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,812fr)_minmax(0,448fr)] lg:gap-9"
      aria-label="Berita utama dan terkini lainnya"
    >
      <article className="flex flex-col gap-3.5">
        <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-6">
          <ArticleImage
            src={upgradeThumbnailUrl(leadPost.thumbnail, 1000)}
            alt={leadParsed.cleanTitle}
            width={812}
            height={457}
            isHero
          />
        </div>

        <p className="m-0 text-xs font-medium text-ink-muted">
          {leadParsed.mediaTag ? `${leadParsed.mediaTag} · ` : ''}
          {`Berita Utama · ${sourceLabel}`}
          {leadWib ? ` · ${leadWib}` : ''}
        </p>

        <h1 className="m-0 text-[22px] font-bold leading-[1.3] tracking-[-0.02em] text-ink-strong md:text-[30px] md:leading-[1.27]">
          {leadParsed.cleanTitle}
        </h1>

        <p className="m-0 max-w-[72ch] text-[15px] leading-[1.6] text-gray-2">
          {leadPost.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-lg border border-transparent bg-primary-500 px-[18px] py-2.5 text-sm font-semibold leading-tight text-white transition-colors hover:bg-primary-600 active:bg-primary-700 motion-reduce:transition-none"
            onClick={() => onOpenPreview(leadPost)}
          >
            Baca Ringkasan
          </button>
        </div>
      </article>

      {railPosts.length > 0 && (
        <aside className="border-t-2 border-ink-strong pt-3" aria-label="Terkini lainnya">
          <h2 className="m-0 mb-3 text-base font-bold text-ink-strong">
            Terkini Lainnya
          </h2>
          <div className="flex flex-col divide-y divide-gray-5">
            {railPosts.map((post) => {
              const parsed = parsePostTitle(post.title);
              const relative = formatRelativeTime(post.pubDate);
              return (
                <article
                  key={post.link}
                  className="grid grid-cols-[minmax(0,1fr)_96px] items-start gap-3 py-4 first:pt-1.5 last:pb-0 md:grid-cols-[minmax(0,1fr)_116px] md:gap-4"
                >
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-medium text-ink-muted">
                        {sourceLabel}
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
                      className="line-clamp-3 border-0 bg-transparent p-0 text-left text-sm font-semibold leading-[1.38] text-ink-strong hover:text-primary-700 md:text-base"
                      onClick={() => onOpenPreview(post)}
                    >
                      {parsed.cleanTitle}
                    </button>
                    <p className="m-0 hidden line-clamp-2 text-[13px] leading-[1.46] text-gray-2 md:block">
                      {post.description}
                    </p>
                  </div>

                  <div className="h-[68px] w-24 shrink-0 overflow-hidden rounded-md bg-gray-6 md:h-[82px] md:w-[116px]">
                    <ArticleImage
                      src={upgradeThumbnailUrl(post.thumbnail, 400)}
                      alt={parsed.cleanTitle}
                      width={116}
                      height={82}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </aside>
      )}
    </section>
  );
}
