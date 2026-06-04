import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">🖼️</div>
          <div>
            <h1 className="title">Image Scraper</h1>
            <p className="subtitle">Collect images from any website automatically</p>
          </div>
        </div>

        <div className="header-badges">
          <span className="badge">🚀 Fast</span>
          <span className="badge">🎯 Accurate</span>
          <span className="badge">💪 Powerful</span>
        </div>
      </div>
    </header>
  )
}

export default Header
