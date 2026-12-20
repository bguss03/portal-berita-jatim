import type { ApiEndpointPath } from '../types/news';
import { formatCategoryLabel } from '../utils/format';

interface CategoryTabsProps {
  paths: ApiEndpointPath[];
  activeCategory: string;
  totalCount: number;
  isLoading: boolean;
  onSelectCategory: (categoryName: string) => void;
}

export function CategoryTabs({
  paths,
  activeCategory,
  totalCount,
  isLoading,
  onSelectCategory,
}: CategoryTabsProps) {
  // Hide category bar for sources like jpnn/kumparan that only have 'terbaru'
  if (paths.length <= 1) return null;

  return (
    <nav className="border-b border-gray-5 bg-white" aria-label="Kategori berita">
      <div className="mx-auto flex min-h-[46px] max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8 xl:px-[72px]">
        <div
          className="no-scrollbar flex items-stretch gap-[18px] overflow-x-auto md:gap-6"
          role="tablist"
          aria-label="Pilih kategori berita"
        >
          {paths.map((item) => {
            const isActive = item.name === activeCategory;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`relative min-h-[46px] shrink-0 whitespace-nowrap border-0 bg-transparent px-0.5 text-[13px] ${
                  isActive
                    ? 'font-semibold text-primary-700 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary-500 after:content-[""]'
                    : 'font-medium text-ink-muted hover:text-ink-strong'
                }`}
                onClick={() => onSelectCategory(item.name)}
              >
                {formatCategoryLabel(item.name)}
              </button>
            );
          })}
        </div>
        <span
          className="hidden shrink-0 whitespace-nowrap text-xs font-medium text-ink-muted md:block"
          aria-live="polite"
        >
          {isLoading ? 'Memuat...' : `${totalCount} berita tersedia`}
        </span>
      </div>
    </nav>
  );
}
