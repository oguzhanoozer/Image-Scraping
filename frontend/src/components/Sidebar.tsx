import React from 'react';

interface SidebarProps {
    activeView: 'gallery' | 'jobs' | 'dashboard';
    onViewChange: (view: 'gallery' | 'jobs' | 'dashboard') => void;
    onNewScrape: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, onNewScrape }) => {
    const navItems = [
        { id: 'gallery' as const, icon: 'collections', label: 'Gallery' },
        { id: 'jobs' as const, icon: 'work_history', label: 'Jobs' },
        { id: 'dashboard' as const, icon: 'space_dashboard', label: 'Dashboard' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-full flex flex-col py-8 bg-surface-container-low w-64 border-r border-outline-variant/40 z-50">
            {/* Brand */}
            <div className="px-7 mb-12">
                <div className="flex items-center gap-2.5 mb-1">
                    <span className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-[20px]">image_search</span>
                    </span>
                    <div>
                        <h1 className="font-display text-3xl text-on-surface leading-none">
                            Atlas
                        </h1>
                        <p className="text-[9px] uppercase tracking-[0.22em] text-outline mt-0.5">
                            Visual Collector
                        </p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 flex flex-col gap-1 px-3">
                {navItems.map((item) => {
                    const active = activeView === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={`group flex items-center gap-3 py-3 px-4 rounded-xl transition-all ${active
                                ? 'bg-primary/10 text-primary border border-primary/25'
                                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                                }`}
                        >
                            <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                            <span className="text-[12px] uppercase tracking-[0.14em] font-semibold">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            <div className="px-6 mt-6">
                <button
                    onClick={onNewScrape}
                    className="w-full bg-primary text-on-primary font-semibold py-3.5 rounded-full flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-95 shadow-soft"
                >
                    <span className="material-symbols-outlined text-xl">add</span>
                    <span className="text-[12px] uppercase tracking-[0.12em]">
                        New scrape
                    </span>
                </button>
            </div>

            <footer className="mt-8 px-7 pt-6 border-t border-outline-variant/30">
                <p className="text-[10px] uppercase tracking-[0.18em] text-outline mb-1">
                    Built for
                </p>
                <p className="text-xs text-on-surface-variant leading-snug">
                    AI Engineer portfolio · Async scraping + image curation
                </p>
            </footer>
        </aside>
    );
};

export default Sidebar;
