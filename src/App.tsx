import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import type { ApiSource, NewsPost } from './types/news';
import {
  fetchNewsFeed,
  fetchSources,
  getDefaultCategory,
  getErrorMessage,
  getSourceLabel,
} from './services/api';
import { formatCategoryLabel } from './utils/format';
import { Navbar } from './components/Navbar';
import { SourceSwitcher } from './components/SourceSwitcher';
import { CategoryTabs } from './components/CategoryTabs';
import { LeadEditorialSection } from './components/LeadEditorialSection';
import { NewsStripSection } from './components/NewsStripSection';
import { PaginationBar } from './components/PaginationBar';
import { ArticleDrawer } from './components/ArticleDrawer';
import { EmptyState, ErrorState, LoadingSkeleton } from './components/States';
import { MobileBottomNav } from './components/MobileBottomNav';

const FIRST_PAGE_SIZE = 7;
const NEXT_PAGE_SIZE = 9;

function getTotalPages(totalItems: number): number {
  if (totalItems <= 0) return 1;
  if (totalItems <= FIRST_PAGE_SIZE) return 1;
  return 1 + Math.ceil((totalItems - FIRST_PAGE_SIZE) / NEXT_PAGE_SIZE);
}

export function App() {
  const [sources, setSources] = useState<ApiSource[]>([]);
  const [activeSource, setActiveSource] = useState<string>('cnn');
  const [activeCategory, setActiveCategory] = useState<string>('terbaru');
  const [sourcesError, setSourcesError] = useState<string | null>(null);

  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loadingFeed, setLoadingFeed] = useState<boolean>(true);
  const [feedError, setFeedError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  const [searchInput, setSearchInput] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);
  const [mobileNavTab, setMobileNavTab] = useState<'home' | 'sources'>('home');

  const sourceBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim().toLowerCase());
      setCurrentPage(1);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    setSourcesError(null);

    fetchSources(controller.signal)
      .then((endpoints) => {
        setSources(endpoints);
        const preferred =
          endpoints.find((s) => s.name === 'cnn') ?? endpoints[0];
        if (preferred) {
          setActiveSource(preferred.name);
          setActiveCategory(getDefaultCategory(preferred));
        }
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setSourcesError(getErrorMessage(err));
      });

    return () => controller.abort();
  }, [reloadKey]);

  useEffect(() => {
    if (!activeSource || !activeCategory) return;

    const controller = new AbortController();
    setLoadingFeed(true);
    setFeedError(null);

    fetchNewsFeed(activeSource, activeCategory, controller.signal)
      .then((data) => {
        setPosts(Array.isArray(data.posts) ? data.posts : []);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setFeedError(getErrorMessage(err));
        setPosts([]);
      })
      .finally(() => {
        setLoadingFeed(false);
      });

    return () => controller.abort();
  }, [activeSource, activeCategory, reloadKey]);

  const currentSourceObj = useMemo(
    () => sources.find((s) => s.name === activeSource),
    [sources, activeSource]
  );

  const sourceLabel = getSourceLabel(activeSource);
  const categoryLabel = formatCategoryLabel(activeCategory);

  const handleSelectSource = useCallback(
    (sourceName: string) => {
      const target = sources.find((s) => s.name === sourceName);
      setActiveSource(sourceName);
      setActiveCategory(target ? getDefaultCategory(target) : 'terbaru');
      setCurrentPage(1);
      setMobileNavTab('home');
    },
    [sources]
  );

  const handleSelectCategory = useCallback((categoryName: string) => {
    setActiveCategory(categoryName);
    setCurrentPage(1);
  }, []);

  const handleGoHome = useCallback(() => {
    setSearchInput('');
    setDebouncedQuery('');
    setCurrentPage(1);
    setMobileNavTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRetry = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  const activeItems = useMemo<NewsPost[]>(() => {
    if (!debouncedQuery) return posts;
    return posts.filter((item) => {
      const haystack = `${item.title} ${item.description}`.toLowerCase();
      return haystack.includes(debouncedQuery);
    });
  }, [posts, debouncedQuery]);

  const useEditorialLayout =
    !debouncedQuery && currentPage === 1 && activeItems.length >= 4;

  const totalItems = activeItems.length;
  const totalPages = getTotalPages(totalItems);
  const safePage = Math.min(currentPage, totalPages);

  const { pageSlice, startIndex, endIndex } = useMemo(() => {
    if (totalItems === 0) {
      return { pageSlice: [], startIndex: 0, endIndex: 0 };
    }
    if (safePage === 1) {
      const slice = activeItems.slice(0, FIRST_PAGE_SIZE);
      return { pageSlice: slice, startIndex: 1, endIndex: slice.length };
    }
    const offset = FIRST_PAGE_SIZE + (safePage - 2) * NEXT_PAGE_SIZE;
    const slice = activeItems.slice(offset, offset + NEXT_PAGE_SIZE);
    return {
      pageSlice: slice,
      startIndex: offset + 1,
      endIndex: offset + slice.length,
    };
  }, [activeItems, safePage, totalItems]);

  const fallbackSource = useMemo(
    () => sources.find((s) => s.name !== activeSource),
    [sources, activeSource]
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-1">
      <Navbar
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
        placeholder={`Cari berita ${sourceLabel}...`}
        onGoHome={handleGoHome} savedCount={0} isSavedView={false} onToggleSavedView={function (): void {
          throw new Error('Function not implemented.');
        } }      />

      <div ref={sourceBarRef}>
        <SourceSwitcher
          sources={sources}
          activeSource={activeSource}
          onSelectSource={handleSelectSource}
        />
      </div>

      {currentSourceObj && (
        <CategoryTabs
          paths={currentSourceObj.paths}
          activeCategory={activeCategory}
          totalCount={activeItems.length}
          isLoading={loadingFeed}
          onSelectCategory={handleSelectCategory}
        />
      )}

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-5 pb-[88px] md:px-8 md:pt-8 md:pb-10 xl:px-[72px]">
        {sourcesError && sources.length === 0 ? (
          <ErrorState message={sourcesError} onRetry={handleRetry} />
        ) : loadingFeed ? (
          <LoadingSkeleton sourceLabel={sourceLabel} />
        ) : feedError ? (
          <ErrorState
            message={feedError}
            onRetry={handleRetry}
            fallbackSourceLabel={
              fallbackSource ? getSourceLabel(fallbackSource.name) : undefined
            }
            onSwitchFallback={
              fallbackSource
                ? () => handleSelectSource(fallbackSource.name)
                : undefined
            }
          />
        ) : activeItems.length === 0 ? (
          <EmptyState
            title="Tidak ada berita yang cocok"
            description={
              debouncedQuery
                ? `Kata kunci "${searchInput}" tidak ditemukan pada ${sourceLabel} ${categoryLabel}. Coba kata kunci lain atau ubah kategori.`
                : `Belum ada berita tersedia untuk ${sourceLabel} ${categoryLabel}.`
            }
            actionLabel={debouncedQuery ? 'Reset Pencarian' : 'Muat Ulang'}
            onAction={
              debouncedQuery ? () => setSearchInput('') : handleRetry
            }
          />
        ) : (
          <>
            {debouncedQuery && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink-strong pb-4">
                <div>
                  <h1 className="m-0 text-2xl font-bold tracking-[-0.02em] text-ink-strong">
                    {`Hasil pencarian: "${searchInput}"`}
                  </h1>
                  <p className="m-0 mt-1 text-[13px] text-ink-muted">
                    {`Ditemukan ${totalItems} berita di ${sourceLabel} ${categoryLabel}.`}
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex min-h-9 items-center justify-center rounded-lg border border-primary-500 bg-white px-3.5 py-2 text-[13px] font-semibold text-primary-700 hover:bg-primary-50"
                  onClick={() => setSearchInput('')}
                >
                  Reset Pencarian
                </button>
              </div>
            )}

            {useEditorialLayout ? (
              <>
                <LeadEditorialSection
                  leadPost={pageSlice[0]}
                  railPosts={pageSlice.slice(1, 4)}
                  sourceLabel={sourceLabel}
                  onOpenPreview={setSelectedPost}
                />
                <NewsStripSection
                  heading="Berita Lainnya"
                  posts={pageSlice.slice(4)}
                  defaultSourceLabel={sourceLabel}
                  onOpenPreview={setSelectedPost}
                />
              </>
            ) : (
              <>
                {!debouncedQuery && (
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink-strong pb-4">
                    <div>
                      <h1 className="m-0 text-2xl font-bold tracking-[-0.02em] text-ink-strong">
                        {`${sourceLabel} · ${categoryLabel}`}
                      </h1>
                      <p className="m-0 mt-1 text-[13px] text-ink-muted">
                        {`Halaman ${safePage} dari ${totalPages}`}
                      </p>
                    </div>
                  </div>
                )}
                <NewsStripSection
                  heading="Daftar Berita"
                  posts={pageSlice}
                  defaultSourceLabel={sourceLabel}
                  onOpenPreview={setSelectedPost}
                />
              </>
            )}

            <PaginationBar
              currentPage={safePage}
              totalPages={totalPages}
              startIndex={startIndex}
              endIndex={endIndex}
              totalItems={totalItems}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      <footer className="mb-16 border-t border-gray-5 bg-bg-subtle md:mb-0">
        <div className="mx-auto flex min-h-[60px] max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs text-ink-muted md:px-8 xl:px-[72px]">
          <span>Kanal Berita · Portal Layanan Provinsi Jawa Timur</span>
          <span>Hak cipta berita milik masing-masing media penerbit.</span>
        </div>
      </footer>

      <MobileBottomNav
        activeTab={mobileNavTab}
        onSelectHome={handleGoHome}
        onSelectSources={() => {
          setMobileNavTab('sources');
          sourceBarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <ArticleDrawer
        post={selectedPost}
        sourceLabel={sourceLabel}
        categoryLabel={categoryLabel}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}

export default App;
