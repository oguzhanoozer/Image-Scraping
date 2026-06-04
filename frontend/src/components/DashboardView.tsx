import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Stats {
    total_jobs: number;
    completed: number;
    running: number;
    failed: number;
    total_images_scraped: number;
}

const DashboardView: React.FC = () => {
    const [stats, setStats] = useState<Stats>({
        total_jobs: 0,
        completed: 0,
        running: 0,
        failed: 0,
        total_images_scraped: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await axios.get('/api/stats');
            setStats(response.data);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <span className="material-symbols-outlined text-5xl text-primary animate-pulse">
                    analytics
                </span>
            </div>
        );
    }

    const statCards = [
        {
            label: 'Total Jobs',
            value: stats.total_jobs,
            icon: 'manufacturing',
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            borderColor: 'border-primary/30',
        },
        {
            label: 'Completed',
            value: stats.completed,
            icon: 'check_circle',
            color: 'text-tertiary',
            bgColor: 'bg-tertiary/10',
            borderColor: 'border-tertiary/30',
        },
        {
            label: 'Running',
            value: stats.running,
            icon: 'autorenew',
            color: 'text-secondary',
            bgColor: 'bg-secondary/10',
            borderColor: 'border-secondary/30',
            animated: stats.running > 0,
        },
        {
            label: 'Failed',
            value: stats.failed,
            icon: 'error',
            color: 'text-error',
            bgColor: 'bg-error/10',
            borderColor: 'border-error/30',
        },
        {
            label: 'Total Images',
            value: stats.total_images_scraped,
            icon: 'photo_library',
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            borderColor: 'border-primary/30',
        },
    ];

    return (
        <section className="px-12 py-12">
            <div className="mb-12">
                <p className="text-[11px] uppercase tracking-[0.22em] text-primary font-semibold mb-3">
                    The Atlas Ledger
                </p>
                <h2 className="font-display text-6xl text-on-surface mb-3 leading-none">
                    A catalog of <em className="italic text-primary">found things.</em>
                </h2>
                <p className="text-on-surface-variant max-w-2xl">
                    Every scrape, every image, every job. Atlas runs an async
                    BeautifulSoup pipeline against a site, downloads the assets it
                    finds, and quietly keeps the receipts here.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
                {statCards.map((card) => (
                    <div
                        key={card.label}
                        className={`p-6 rounded-2xl border ${card.borderColor} ${card.bgColor} backdrop-blur-sm transition-all hover:scale-105 hover:shadow-lg`}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className={`material-symbols-outlined text-3xl ${card.color} ${card.animated ? 'animate-spin' : ''
                                    }`}
                            >
                                {card.icon}
                            </span>
                        </div>

                        <div className="text-4xl font-black font-headline text-on-surface mb-1">
                            {card.value}
                        </div>

                        <div className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label">
                            {card.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* Additional Info Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Quick Actions */}
                <div className="p-8 rounded-2xl bg-surface-container border border-outline-variant/20">
                    <h3 className="text-2xl font-bold font-headline text-on-surface mb-6 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">
                            bolt
                        </span>
                        Quick Actions
                    </h3>

                    <div className="space-y-3">
                        <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-all text-left group">
                            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                                add_circle
                            </span>
                            <div>
                                <div className="font-bold text-on-surface">Start New Scrape</div>
                                <div className="text-xs text-on-surface-variant">
                                    Collect images from a website
                                </div>
                            </div>
                        </button>

                        <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-all text-left group">
                            <span className="material-symbols-outlined text-tertiary group-hover:scale-110 transition-transform">
                                grid_view
                            </span>
                            <div>
                                <div className="font-bold text-on-surface">View Gallery</div>
                                <div className="text-xs text-on-surface-variant">
                                    Browse collected images
                                </div>
                            </div>
                        </button>

                        <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-all text-left group">
                            <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">
                                download_for_offline
                            </span>
                            <div>
                                <div className="font-bold text-on-surface">Export All</div>
                                <div className="text-xs text-on-surface-variant">
                                    Download all images as ZIP
                                </div>
                            </div>
                        </button>
                    </div>
                </div>

                {/* System Status */}
                <div className="p-8 rounded-2xl bg-surface-container border border-outline-variant/20">
                    <h3 className="text-2xl font-bold font-headline text-on-surface mb-6 flex items-center gap-3">
                        <span className="material-symbols-outlined text-tertiary">
                            online_prediction
                        </span>
                        System Status
                    </h3>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-tertiary rounded-full animate-pulse"></div>
                                <span className="text-on-surface font-medium">Backend API</span>
                            </div>
                            <span className="text-xs text-tertiary font-bold uppercase tracking-widest">
                                Online
                            </span>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-tertiary rounded-full animate-pulse"></div>
                                <span className="text-on-surface font-medium">Scraper Engine</span>
                            </div>
                            <span className="text-xs text-tertiary font-bold uppercase tracking-widest">
                                Ready
                            </span>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-primary rounded-full"></div>
                                <span className="text-on-surface font-medium">Storage</span>
                            </div>
                            <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">
                                Available
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardView;
