import type { Job } from '../App'
import './JobsList.css'

interface JobsListProps {
  jobs: Job[]
  selectedJob: Job | null
  onSelectJob: (job: Job) => void
  onDeleteJob: (jobId: string) => void
}

function JobsList({ jobs, selectedJob, onSelectJob, onDeleteJob }: JobsListProps) {
  const getStatusIcon = (status: Job['status']) => {
    switch (status) {
      case 'pending': return '⏳'
      case 'running': return '🔄'
      case 'completed': return '✅'
      case 'failed': return '❌'
    }
  }

  const getStatusClass = (status: Job['status']) => {
    switch (status) {
      case 'pending': return 'status-pending'
      case 'running': return 'status-running'
      case 'completed': return 'status-completed'
      case 'failed': return 'status-failed'
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (jobs.length === 0) {
    return (
      <div className="jobs-list-card">
        <h2 className="jobs-title">📋 Scraping Jobs</h2>
        <div className="empty-state">
          <div className="empty-icon">🎯</div>
          <p>No jobs yet</p>
          <p className="empty-hint">Start a new scraping job to see results here</p>
        </div>
      </div>
    )
  }

  return (
    <div className="jobs-list-card">
      <h2 className="jobs-title">📋 Scraping Jobs ({jobs.length})</h2>

      <div className="jobs-list">
        {jobs.map((job) => (
          <div
            key={job.job_id}
            className={`job-item ${selectedJob?.job_id === job.job_id ? 'active' : ''}`}
            onClick={() => onSelectJob(job)}
          >
            <div className="job-header">
              <div className={`status-badge ${getStatusClass(job.status)}`}>
                <span>{getStatusIcon(job.status)}</span>
                {job.status}
              </div>

              {job.status === 'completed' && (
                <button
                  className="btn-delete"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteJob(job.job_id)
                  }}
                  title="Delete job"
                >
                  🗑️
                </button>
              )}
            </div>

            <div className="job-url" title={job.url}>
              {new URL(job.url).hostname}
            </div>

            <div className="job-stats">
              <div className="stat">
                <span className="stat-icon">📊</span>
                <span>{job.progress.found} found</span>
              </div>
              <div className="stat">
                <span className="stat-icon">✅</span>
                <span>{job.progress.downloaded} downloaded</span>
              </div>
              {job.progress.failed > 0 && (
                <div className="stat">
                  <span className="stat-icon">❌</span>
                  <span>{job.progress.failed} failed</span>
                </div>
              )}
            </div>

            <div className="job-time">
              {formatDate(job.created_at)}
            </div>

            {job.status === 'running' && (
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${job.progress.found > 0
                      ? (job.progress.downloaded / job.progress.found) * 100
                      : 0}%`
                  }}
                />
              </div>
            )}

            {job.error && (
              <div className="job-error">
                ⚠️ {job.error}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default JobsList
