import { useState } from 'react'
import type { Job } from '../App'
import './ImageGallery.css'

interface ImageGalleryProps {
  job: Job
}

function ImageGallery({ job }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())

  const handleImageLoad = (filename: string) => {
    setLoadedImages(prev => new Set([...prev, filename]))
  }

  const downloadAllImages = async () => {
    // This would require a backend endpoint to create a zip file
    alert('Download all feature coming soon!')
  }

  if (job.images.length === 0 && job.status === 'completed') {
    return (
      <div className="gallery-card">
        <div className="gallery-header">
          <h2 className="gallery-title">🖼️ Images</h2>
        </div>
        <div className="empty-gallery">
          <div className="empty-icon">📭</div>
          <p>No images downloaded</p>
          <p className="empty-hint">The scraping job completed but no images were found</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="gallery-card">
        <div className="gallery-header">
          <div>
            <h2 className="gallery-title">🖼️ Images ({job.images.length})</h2>
            <p className="gallery-subtitle">
              {new URL(job.url).hostname}
            </p>
          </div>

          {job.images.length > 0 && (
            <button className="btn-download-all" onClick={downloadAllImages}>
              💾 Download All
            </button>
          )}
        </div>

        {job.status === 'running' && (
          <div className="loading-state">
            <div className="spinner-large"></div>
            <p>Scraping in progress...</p>
            <p className="loading-stats">
              {job.progress.downloaded} / {job.progress.found} images downloaded
            </p>
          </div>
        )}

        {job.status === 'completed' && job.images.length > 0 && (
          <div className="image-grid">
            {job.images.map((filename) => (
              <div
                key={filename}
                className="image-card"
                onClick={() => setSelectedImage(filename)}
              >
                {!loadedImages.has(filename) && (
                  <div className="image-skeleton">
                    <div className="skeleton-spinner"></div>
                  </div>
                )}
                <img
                  src={`/api/images/${job.job_id}/${filename}`}
                  alt={filename}
                  className={loadedImages.has(filename) ? 'loaded' : 'loading'}
                  onLoad={() => handleImageLoad(filename)}
                  onError={() => handleImageLoad(filename)}
                />
                <div className="image-overlay">
                  <div className="image-name">{filename}</div>
                  <div className="image-actions">
                    <button
                      className="btn-icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        window.open(`/api/images/${job.job_id}/${filename}`, '_blank')
                      }}
                      title="View full size"
                    >
                      🔍
                    </button>
                    <button
                      className="btn-icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        const link = document.createElement('a')
                        link.href = `/api/images/${job.job_id}/${filename}`
                        link.download = filename
                        link.click()
                      }}
                      title="Download"
                    >
                      💾
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="btn-close"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
            <img
              src={`/api/images/${job.job_id}/${selectedImage}`}
              alt={selectedImage}
            />
            <div className="lightbox-info">
              {selectedImage}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ImageGallery
