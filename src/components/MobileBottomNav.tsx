interface MobileBottomNavProps {
  activeTab: 'home' | 'sources';
  onSelectHome: () => void;
  onSelectSources: () => void;
}

export function MobileBottomNav({
  activeTab,
  onSelectHome,
  onSelectSources,
}: MobileBottomNavProps) {
  const itemClass = (active: boolean) =>
    `relative flex min-h-11 items-center justify-center border-0 bg-transparent text-xs ${
      active
        ? 'font-semibold text-primary-700 before:absolute before:inset-x-1/4 before:top-0 before:h-0.5 before:bg-primary-500 before:content-[""]'
        : 'font-medium text-ink-muted'
    }`;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-2 border-t border-gray-5 bg-white md:hidden"
      aria-label="Navigasi utama seluler"
    >
      <button
        type="button"
        className={itemClass(activeTab === 'home')}
        onClick={onSelectHome}
        aria-current={activeTab === 'home' ? 'page' : undefined}
      >
        Beranda
      </button>
      <button
        type="button"
        className={itemClass(activeTab === 'sources')}
        onClick={onSelectSources}
        aria-current={activeTab === 'sources' ? 'page' : undefined}
      >
        Media
      </button>
    </nav>
  );
}
