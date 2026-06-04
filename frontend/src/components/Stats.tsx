import './Stats.css'

export interface AppStats {
  total_jobs: number
  completed: number
  running: number
  failed: number
  total_images_scraped: number
}

interface StatsProps {
  stats: AppStats
}

function Stats({ stats }: StatsProps) {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-content">
          <div className="stat-value">{stats.total_jobs}</div>
          <div className="stat-label">Total Jobs</div>
        </div>
      </div>

      <div className="stat-card success">
        <div className="stat-icon">✅</div>
        <div className="stat-content">
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="stat-card running">
        <div className="stat-icon">🔄</div>
        <div className="stat-content">
          <div className="stat-value">{stats.running}</div>
          <div className="stat-label">Running</div>
        </div>
      </div>

      <div className="stat-card failed">
        <div className="stat-icon">❌</div>
        <div className="stat-content">
          <div className="stat-value">{stats.failed}</div>
          <div className="stat-label">Failed</div>
        </div>
      </div>

      <div className="stat-card highlight">
        <div className="stat-icon">🖼️</div>
        <div className="stat-content">
          <div className="stat-value">{stats.total_images_scraped}</div>
          <div className="stat-label">Images Scraped</div>
        </div>
      </div>
    </div>
  )
}

export default Stats
