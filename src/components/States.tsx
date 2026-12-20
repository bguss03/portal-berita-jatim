interface LoadingSkeletonProps {
  sourceLabel: string;
}

export function LoadingSkeleton({ sourceLabel }: LoadingSkeletonProps) {
  return (
    <section aria-busy="true" aria-live="polite">
      <p className="m-0 mb-5 text-[13px] font-medium text-ink-muted">
        {`Memuat berita dari ${sourceLabel}...`}
      </p>

      <div className="mb-9 grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,812fr)_minmax(0,448fr)] lg:gap-9">
        <div className="flex flex-col gap-3.5">
          <div className="aspect-video w-full animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
          <div className="h-3.5 w-60 animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
          <div className="h-8 w-[92%] animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
          <div className="h-8 w-[74%] animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
          <div className="h-[18px] w-full animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
        </div>

        <div className="border-t-2 border-ink-strong pt-3">
          <div className="mb-4 h-5 w-[140px] animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
          <div className="flex flex-col divide-y divide-gray-5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="grid grid-cols-[minmax(0,1fr)_96px] items-start gap-3 py-4 first:pt-1.5 last:pb-0 md:grid-cols-[minmax(0,1fr)_116px] md:gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="h-3 w-[120px] animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
                  <div className="h-[18px] w-full animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
                  <div className="h-[18px] w-[78%] animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none" />
                </div>
                <div className="h-[68px] w-24 animate-pulse rounded-md bg-gray-5 motion-reduce:animate-none md:h-[82px] md:w-[116px]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div
      className="mx-auto my-10 flex max-w-[520px] flex-col items-center gap-3 rounded-lg border border-gray-5 bg-bg-subtle px-7 py-9 text-center"
      role="status"
    >
      <h1 className="m-0 text-xl font-bold text-ink-strong">{title}</h1>
      <p className="m-0 text-sm leading-[1.55] text-gray-2">{description}</p>
      <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
        <button
          type="button"
          className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-primary-500 bg-white px-[18px] py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 motion-reduce:transition-none"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  fallbackSourceLabel?: string;
  onSwitchFallback?: () => void;
}

export function ErrorState({
  message,
  onRetry,
  fallbackSourceLabel,
  onSwitchFallback,
}: ErrorStateProps) {
  return (
    <div
      className="mx-auto my-10 flex max-w-[520px] flex-col items-center gap-3 rounded-lg border border-error-border bg-error-50 px-7 py-9 text-center"
      role="alert"
    >
      <h1 className="m-0 text-xl font-bold text-error-900">Gagal memuat berita</h1>
      <p className="m-0 text-sm leading-[1.55] text-gray-2">{message}</p>
      <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
        <button
          type="button"
          className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-transparent bg-error-700 px-[18px] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-error-900 motion-reduce:transition-none"
          onClick={onRetry}
        >
          Coba Lagi
        </button>
        {fallbackSourceLabel && onSwitchFallback && (
          <button
            type="button"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-gray-5 bg-white px-[18px] py-2.5 text-sm font-semibold text-ink-strong transition-colors hover:border-[#c8c8c8] hover:bg-bg-subtle motion-reduce:transition-none"
            onClick={onSwitchFallback}
          >
            {`Buka ${fallbackSourceLabel}`}
          </button>
        )}
      </div>
    </div>
  );
}
