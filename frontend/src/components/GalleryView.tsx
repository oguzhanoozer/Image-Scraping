import React, { useState } from 'react';
import GalleryImageCard from './GalleryImageCard';

interface Job {
    job_id: string;
    url: string;
    status: string;
    progress: {
        found: number;
        downloaded: number;
        failed: number;
    };
    images: string[];
    created_at: string;
    completed_at?: string;
}

interface GalleryViewProps {
    job: Job | null;
    onDownloadAll?: () => void;
}

const GalleryView: React.FC<GalleryViewProps> = ({ job, onDownloadAll }) => {
    const [lightboxImage, setLightboxImage] = useState<string | null>(null);

    if (!job) {
        return (
            <section className="px-12 py-20">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-primary font-semibold mb-4">
                        Welcome to Atlas
                    </p>
                    <h1 className="font-display text-5xl md:text-7xl text-on-surface leading-[0.95] mb-6">
                        Point us at a page.
                        <br />
                        <em className="italic text-primary">We&apos;ll keep the pictures.</em>
                    </h1>
                    <p className="text-on-surface-variant text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                        Atlas runs an asynchronous BeautifulSoup pipeline against any URL,
                        downloads every image it finds, and gives you a curated gallery
                        you can browse and export.
                    </p>
                    <div className="flex items-center justify-center gap-3 flex-wrap">
                        {[
                            { icon: 'travel_explore', label: 'Crawl' },
                            { icon: 'download', label: 'Download' },
                            { icon: 'collections_bookmark', label: 'Curate' },
                            { icon: 'archive', label: 'Export' },
                        ].map((step) => (
                            <div key={step.label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container border border-outline-variant/30">
                                <span className="material-symbols-outlined text-primary text-[18px]">{step.icon}</span>
                                <span className="text-xs uppercase tracking-[0.14em] font-semibold text-on-surface-variant">
                                    {step.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    const hostname = new URL(job.url).hostname;
    const timeAgo = job.completed_at
        ? getTimeAgo(new Date(job.completed_at))
        : 'In Progress';

    const statusBadge = getStatusBadge(job.status);

    return (
        <>
            {/* Gallery Header */}
            <section className="px-12 py-12">
                <div className="flex justify-between items-end">
                    <div>
                        <nav className="flex gap-2 text-[10px] font-label uppercase tracking-widest text-outline mb-4">
                            <span className="hover:text-primary transition-colors cursor-pointer">
                                Jobs
                            </span>
                            <span>/</span>
                            <span className="text-primary">{hostname}</span>
                        </nav>

                        <h2 className="font-display text-6xl text-on-surface leading-[0.95]">
                            {hostname}
                        </h2>

                        <div className="flex gap-6 mt-4 items-center flex-wrap">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">
                                    image
                                </span>
                                <span className="text-sm font-label text-on-surface-variant uppercase tracking-widest">
                                    {job.images.length} Assets Found
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-tertiary text-sm">
                                    schedule
                                </span>
                                <span className="text-sm font-label text-on-surface-variant uppercase tracking-widest">
                                    Scraped {timeAgo}
                                </span>
                            </div>

                            <div className="h-1 w-1 bg-outline-variant rounded-full"></div>

                            {statusBadge}
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container-highest border border-outline-variant/20 text-on-surface font-label text-[10px] uppercase tracking-widest hover:bg-surface-bright transition-all">
                            <span className="material-symbols-outlined text-sm">filter_list</span>
                            Filter
                        </button>

                        <button
                            onClick={onDownloadAll}
                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary-container font-bold font-label text-[10px] uppercase tracking-widest hover:brightness-110 transition-all"
                        >
                            <span className="material-symbols-outlined text-sm">
                                download_for_offline
                            </span>
                            Download All
                        </button>
                    </div>
                </div>
            </section>

            {/* Editorial Image Grid */}
            <section className="px-12 pb-24">
                {job.images.length > 0 ? (
                    <div className="editorial-grid">
                        {job.images.map((filename) => (
                            <GalleryImageCard
                                key={filename}
                                filename={filename}
                                imageUrl={`/api/images/${job.job_id}/${filename}`}
                                onView={() => setLightboxImage(`/api/images/${job.job_id}/${filename}`)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-[40vh] text-center">
                        <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">
                            collections
                        </span>
                        <p className="text-on-surface-variant">
                            {job.status === 'running'
                                ? 'Scraping in progress... Images will appear here.'
                                : 'No images found for this job.'}
                        </p>
                    </div>
                )}
            </section>

            {/* Lightbox Modal */}
            {lightboxImage && (
                <div
                    className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-8"
                    onClick={() => setLightboxImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
                        onClick={() => setLightboxImage(null)}
                    >
                        <span className="material-symbols-outlined text-4xl">close</span>
                    </button>

                    <img
                        src={lightboxImage}
                        alt="Full size"
                        className="max-w-full max-h-full object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </>
    );
};

// Helper functions
function getTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
}

function getStatusBadge(status: string) {
    const badges: Record<string, React.ReactElement> = {
        completed: (
            <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Job Complete
            </span>
        ),
        running: (
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-xs animate-spin">
                    autorenew
                </span>
                Running
            </span>
        ),
        failed: (
            <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Failed
            </span>
        ),
        pending: (
            <span className="bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Pending
            </span>
        ),
    };

    return badges[status] || badges.pending;
}

export default GalleryView;
