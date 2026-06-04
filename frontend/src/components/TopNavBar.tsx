import React, { useState } from 'react';

interface TopNavBarProps {
    activeTab?: 'recent' | 'favorites';
    onTabChange?: (tab: 'recent' | 'favorites') => void;
}

const TopNavBar: React.FC<TopNavBarProps> = ({
    activeTab = 'favorites',
    onTabChange
}) => {
    const [searchQuery, setSearchQuery] = useState('');

    const tabs: Array<'recent' | 'favorites'> = ['recent', 'favorites'];

    return (
        <header className="flex justify-between items-center w-full px-12 h-20 bg-surface/70 backdrop-blur-xl sticky top-0 z-40 border-b border-outline-variant/30">
            <div className="flex items-center gap-8">
                <span className="font-display italic text-xl text-primary">
                    The Collection
                </span>
                <nav className="flex gap-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => onTabChange?.(tab)}
                            className={`text-[10px] uppercase tracking-[0.18em] font-semibold pb-1 transition-all ${activeTab === tab
                                ? 'text-primary border-b border-primary'
                                : 'text-on-surface-variant hover:text-on-surface'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative group">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-outline material-symbols-outlined text-[18px]">
                        search
                    </span>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search gallery"
                        className="bg-surface-container border border-outline-variant/40 rounded-full pl-10 pr-4 py-2 text-xs w-64 focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all outline-none text-on-surface placeholder:text-outline"
                    />
                </div>

                <div className="flex gap-2">
                    <button className="text-on-surface-variant hover:text-primary p-2 transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="text-on-surface-variant hover:text-primary p-2 transition-colors">
                        <span className="material-symbols-outlined">account_circle</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default TopNavBar;
