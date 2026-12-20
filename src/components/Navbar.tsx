import { useState } from 'react';
import { formatTodayIndonesian } from '../utils/format';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  placeholder: string;
  onGoHome: () => void;
}

function SearchSvg() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function Navbar({
  searchQuery,
  onSearchChange,
  placeholder,
  onGoHome,
}: NavbarProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const todayLabel = formatTodayIndonesian();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-5 bg-white">
      <div className="mx-auto flex min-h-[60px] max-w-[1440px] items-center justify-between gap-4 px-4 md:min-h-[76px] md:gap-6 md:px-8 xl:px-[72px]">
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-4 border-0 bg-transparent py-1 text-left"
          onClick={onGoHome}
          aria-label="Kembali ke beranda Kanal Berita Portal Layanan Provinsi Jawa Timur"
        >
          <img
            src="/logo-jatim.png"
            alt="Portal Layanan Provinsi Jawa Timur"
            className="h-9 w-[162px] object-contain md:h-11 md:w-[198px]"
            width={198}
            height={44}
          />
        </button>

        <form
          className="relative hidden max-w-[420px] flex-1 items-center md:flex"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="desktop-search" className="sr-only">
            Cari berita
          </label>
          <span className="pointer-events-none absolute left-3.5 flex items-center text-ink-muted">
            <SearchSvg />
          </span>
          <input
            id="desktop-search"
            type="search"
            className="h-[42px] w-full rounded-lg border border-gray-5 bg-bg-subtle pr-10 pl-10 text-sm text-ink-strong transition-colors placeholder:text-ink-muted hover:border-[#c8c8c8] focus:border-primary-500 focus:bg-white motion-reduce:transition-none"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
          />
          {searchQuery && (
            <button
              type="button"
              className="absolute right-2 inline-flex size-7 items-center justify-center rounded-md border-0 bg-gray-6 text-xs font-semibold text-gray-1 hover:bg-gray-5"
              onClick={() => onSearchChange('')}
              aria-label="Hapus kata kunci pencarian"
            >
              ×
            </button>
          )}
        </form>

        <div className="hidden shrink-0 items-center lg:flex">
          <span className="whitespace-nowrap text-[13px] font-medium text-ink-muted">
            {todayLabel}
          </span>
        </div>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-gray-5 bg-gray-6 text-ink-strong hover:bg-gray-5 md:hidden"
          onClick={() => setMobileSearchOpen((prev) => !prev)}
          aria-label={mobileSearchOpen ? 'Tutup kolom pencarian' : 'Buka kolom pencarian'}
          aria-expanded={mobileSearchOpen}
          aria-controls="mobile-search-panel"
        >
          <SearchSvg />
        </button>
      </div>

      {mobileSearchOpen && (
        <div
          id="mobile-search-panel"
          className="border-t border-gray-5 bg-white px-4 pt-2.5 pb-3 md:hidden"
        >
          <form
            className="relative flex w-full items-center"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="mobile-search" className="sr-only">
              Cari berita
            </label>
            <span className="pointer-events-none absolute left-3.5 flex items-center text-ink-muted">
              <SearchSvg />
            </span>
            <input
              id="mobile-search"
              type="search"
              className="h-11 w-full rounded-lg border border-gray-5 bg-bg-subtle pr-11 pl-10 text-sm text-ink-strong placeholder:text-ink-muted focus:border-primary-500 focus:bg-white"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={placeholder}
            />
            {searchQuery && (
              <button
                type="button"
                className="absolute right-2 inline-flex size-8 items-center justify-center rounded-md border-0 bg-gray-6 text-xs font-semibold text-gray-1 hover:bg-gray-5"
                onClick={() => onSearchChange('')}
                aria-label="Hapus kata kunci pencarian"
              >
                ×
              </button>
            )}
          </form>
        </div>
      )}
    </header>
  );
}
