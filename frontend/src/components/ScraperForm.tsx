import { useState } from 'react'
import './ScraperForm.css'

interface ScraperFormProps {
  onSubmit: (url: string, maxImages: number) => void
  loading: boolean
}

function ScraperForm({ onSubmit, loading }: ScraperFormProps) {
  const [url, setUrl] = useState('')
  const [maxImages, setMaxImages] = useState(20)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!url.trim()) {
      alert('Please enter a URL')
      return
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      alert('URL must start with http:// or https://')
      return
    }

    onSubmit(url, maxImages)
  }

  return (
    <div className="scraper-form-card">
      <h2 className="form-title">🎯 Start New Scraping Job</h2>

      <form onSubmit={handleSubmit} className="scraper-form">
        <div className="form-group">
          <label htmlFor="url" className="form-label">
            🔗 Website URL
          </label>
          <input
            type="url"
            id="url"
            className="form-input"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            required
          />
          <p className="form-help">
            Enter the complete URL of the webpage to scrape images from
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="maxImages" className="form-label">
            🖼️ Maximum Images: {maxImages}
          </label>
          <input
            type="range"
            id="maxImages"
            className="form-range"
            min="5"
            max="100"
            step="5"
            value={maxImages}
            onChange={(e) => setMaxImages(Number(e.target.value))}
            disabled={loading}
          />
          <div className="range-labels">
            <span>5</span>
            <span>50</span>
            <span>100</span>
          </div>
        </div>

        <button
          type="submit"
          className="btn-submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Starting...
            </>
          ) : (
            <>
              🚀 Start Scraping
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default ScraperForm
