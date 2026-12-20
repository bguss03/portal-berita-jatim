import type { ApiSource } from '../types/news';
import { getSourceLabel } from '../services/api';

interface SourceSwitcherProps {
  sources: ApiSource[];
  activeSource: string;
  onSelectSource: (sourceName: string) => void;
}

export function SourceSwitcher({
  sources,
  activeSource,
  onSelectSource,
}: SourceSwitcherProps) {
  if (sources.length === 0) return null;

  return (
    <nav className="border-b border-gray-5 bg-bg-subtle" aria-label="Sumber media berita">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 xl:px-[72px]">
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto py-2.5"
          role="tablist"
          aria-label="Pilih media berita"
        >
          {sources.map((src) => {
            const isActive = src.name === activeSource;
            return (
              <button
                key={src.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs transition-colors motion-reduce:transition-none md:min-h-9 ${
                  isActive
                    ? 'border-primary-500 bg-primary-500 font-semibold text-white'
                    : 'border-gray-5 bg-white font-medium text-gray-1 hover:border-[#c2c2c2] hover:bg-gray-6'
                }`}
                onClick={() => onSelectSource(src.name)}
              >
                {getSourceLabel(src.name)}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
