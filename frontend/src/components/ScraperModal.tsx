import React, { useState } from 'react';
import axios from 'axios';

interface ScraperModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: (jobId: string) => void;
}

const ScraperModal: React.FC<ScraperModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [url, setUrl] = useState('');
    const [maxImages, setMaxImages] = useState(20);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!url.trim()) {
            setError('Please enter a URL');
            return;
        }

        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            setError('URL must start with http:// or https://');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post('/api/scrape', {
                url: url.trim(),
                max_images: maxImages,
                delay: 0.5,
            });

            onSuccess?.(response.data.job_id);

            // Reset form
            setUrl('');
            setMaxImages(20);
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Failed to start scraping job');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
            onClick={onClose}
        >
            <div
                className="bg-surface-container rounded-3xl max-w-2xl w-full shadow-2xl border border-outline-variant/30"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="p-8 border-b border-outline-variant/20">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-3xl font-extrabold font-headline text-on-surface">
                            New Scraping Job
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-surface-container-high rounded-xl transition-colors"
                        >
                            <span className="material-symbols-outlined text-on-surface-variant">
                                close
                            </span>
                        </button>
                    </div>
                    <p className="text-sm text-on-surface-variant">
                        Extract images from any website by entering its URL below
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-8">
                    <div className="space-y-6">
                        {/* URL Input */}
                        <div>
                            <label
                                htmlFor="url"
                                className="block text-xs font-bold text-on-surface uppercase tracking-widest mb-3"
                            >
                                <span className="material-symbols-outlined text-sm align-middle mr-2">
                                    link
                                </span>
                                Website URL
                            </label>
                            <input
                                id="url"
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://example.com"
                                className="w-full px-4 py-4 bg-surface-container-low border border-outline-variant/30 rounded-xl text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                disabled={loading}
                            />
                        </div>

                        {/* Max Images Slider */}
                        <div>
                            <label
                                htmlFor="maxImages"
                                className="block text-xs font-bold text-on-surface uppercase tracking-widest mb-3"
                            >
                                <span className="material-symbols-outlined text-sm align-middle mr-2">
                                    photo_library
                                </span>
                                Maximum Images: {maxImages}
                            </label>
                            <div className="flex items-center gap-4">
                                <span className="text-xs text-on-surface-variant font-mono">5</span>
                                <input
                                    id="maxImages"
                                    type="range"
                                    min="5"
                                    max="100"
                                    value={maxImages}
                                    onChange={(e) => setMaxImages(parseInt(e.target.value))}
                                    className="flex-1 h-2 bg-surface-container-low rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-110"
                                    disabled={loading}
                                />
                                <span className="text-xs text-on-surface-variant font-mono">100</span>
                            </div>
                            <p className="text-xs text-on-surface-variant/70 mt-2">
                                Limit the number of images to download from the website
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="p-4 bg-error-container/20 border border-error/30 rounded-xl flex items-start gap-3">
                                <span className="material-symbols-outlined text-error">error</span>
                                <p className="text-sm text-error flex-1">{error}</p>
                            </div>
                        )}

                        {/* Info Box */}
                        <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                            <div className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-primary text-sm">
                                    info
                                </span>
                                <div className="text-xs text-on-surface-variant space-y-1">
                                    <p>• Images will be downloaded and stored in the output folder</p>
                                    <p>• Scraping respects rate limits to avoid overloading servers</p>
                                    <p>• Job progress can be monitored in real-time</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-8">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-4 rounded-xl bg-surface-container-highest border border-outline-variant/30 text-on-surface font-label text-[10px] uppercase tracking-widest hover:bg-surface-bright transition-all"
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="flex-1 px-6 py-4 rounded-xl bg-primary text-on-primary-container font-bold font-label text-[10px] uppercase tracking-widest hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="material-symbols-outlined text-sm animate-spin">
                                        autorenew
                                    </span>
                                    Starting...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-sm">play_arrow</span>
                                    Start Scraping
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ScraperModal;
