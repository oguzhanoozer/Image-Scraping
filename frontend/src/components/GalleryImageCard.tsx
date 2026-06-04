import React, { useState } from 'react';

interface GalleryImageCardProps {
    filename: string;
    imageUrl: string;
    onDownload?: () => void;
    onView?: () => void;
}

const GalleryImageCard: React.FC<GalleryImageCardProps> = ({
    filename,
    imageUrl,
    onDownload,
    onView,
}) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    // Extract file size info (mocked for now)
    const fileInfo = '1920 x 1080 • 2.4 MB';

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onDownload?.();
    };

    return (
        <div className="group relative aspect-[4/5] bg-surface-container-low rounded-2xl overflow-hidden cursor-pointer">
            {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary animate-pulse">
                        image
                    </span>
                </div>
            )}

            <img
                src={imageUrl}
                alt={filename}
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
            />

            <div className="absolute inset-0 bg-surface-container-lowest/90 opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-6 flex flex-col justify-end">
                <div className="flex flex-col gap-1 mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                    <span className="text-xs font-label text-primary uppercase tracking-widest truncate">
                        {filename}
                    </span>
                    <span className="text-[10px] font-label text-on-surface-variant/80 uppercase tracking-widest">
                        {fileInfo}
                    </span>
                </div>

                <div className="flex gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-400 delay-75">
                    <button
                        onClick={onView}
                        className="p-3 bg-surface-container-highest/60 backdrop-blur-md rounded-xl hover:bg-primary hover:text-on-primary-container transition-all"
                        title="View Full Size"
                    >
                        <span className="material-symbols-outlined">fullscreen</span>
                    </button>

                    <button
                        onClick={handleDownload}
                        className="p-3 bg-surface-container-highest/60 backdrop-blur-md rounded-xl hover:bg-primary hover:text-on-primary-container transition-all"
                        title="Download Image"
                    >
                        <span className="material-symbols-outlined">download</span>
                    </button>

                    <button
                        onClick={() => setIsFavorite(!isFavorite)}
                        className="p-3 bg-surface-container-highest/60 backdrop-blur-md rounded-xl hover:bg-primary hover:text-on-primary-container transition-all ml-auto"
                        title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    >
                        <span
                            className="material-symbols-outlined"
                            style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
                        >
                            favorite
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GalleryImageCard;
