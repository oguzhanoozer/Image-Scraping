import React from 'react';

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

interface JobsViewProps {
    jobs: Job[];
    selectedJobId: string | null;
    onSelectJob: (jobId: string) => void;
    onDeleteJob?: (jobId: string) => void;
}

const JobsView: React.FC<JobsViewProps> = ({
    jobs,
    selectedJobId,
    onSelectJob,
    onDeleteJob,
}) => {
    if (jobs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center px-12">
                <span className="material-symbols-outlined text-7xl text-primary/30 mb-6">
                    work_off
                </span>
                <h3 className="text-2xl font-bold text-on-surface mb-2 font-headline">
                    No Scraping Jobs Yet
                </h3>
                <p className="text-on-surface-variant text-sm">
                    Click "New Scrape" to start collecting images from a website.
                </p>
            </div>
        );
    }

    return (
        <section className="px-12 py-12">
            <div className="mb-8">
                <h2 className="text-4xl font-extrabold font-headline text-on-surface mb-2">
                    Scraping Jobs
                </h2>
                <p className="text-on-surface-variant text-sm">
                    Manage and monitor all your image collection tasks
                </p>
            </div>

            <div className="grid gap-4 max-w-5xl">
                {jobs.map((job) => (
                    <JobCard
                        key={job.job_id}
                        job={job}
                        isSelected={selectedJobId === job.job_id}
                        onClick={() => onSelectJob(job.job_id)}
                        onDelete={() => onDeleteJob?.(job.job_id)}
                    />
                ))}
            </div>
        </section>
    );
};

interface JobCardProps {
    job: Job;
    isSelected: boolean;
    onClick: () => void;
    onDelete: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSelected, onClick, onDelete }) => {
    const hostname = new URL(job.url).hostname;
    const progress = job.progress.downloaded / (job.progress.found || 1) * 100;
    const statusColor = getStatusColor(job.status);
    const statusIcon = getStatusIcon(job.status);

    return (
        <div
            onClick={onClick}
            className={`relative p-6 rounded-2xl border transition-all cursor-pointer ${isSelected
                ? 'bg-surface-container-high border-primary/50 shadow-lg shadow-primary/10'
                : 'bg-surface-container border-outline-variant/20 hover:border-outline-variant/50'
                }`}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <span
                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${statusColor}`}
                        >
                            {statusIcon && (
                                <span className="material-symbols-outlined text-xs mr-1 inline-block align-middle">
                                    {statusIcon}
                                </span>
                            )}
                            {job.status}
                        </span>
                    </div>

                    <h3 className="text-xl font-bold text-on-surface mb-1 font-headline">
                        {hostname}
                    </h3>

                    <p className="text-xs text-on-surface-variant truncate mb-3">
                        {job.url}
                    </p>

                    <div className="flex gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-sm">
                                photo_library
                            </span>
                            <span className="text-on-surface-variant">
                                {job.progress.downloaded} downloaded
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-tertiary text-sm">
                                search
                            </span>
                            <span className="text-on-surface-variant">
                                {job.progress.found} found
                            </span>
                        </div>

                        {job.progress.failed > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-error text-sm">
                                    error
                                </span>
                                <span className="text-on-surface-variant">
                                    {job.progress.failed} failed
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {job.status === 'completed' && onDelete && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Delete this job and all its images?')) {
                                onDelete();
                            }
                        }}
                        className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
                        title="Delete Job"
                    >
                        <span className="material-symbols-outlined">delete</span>
                    </button>
                )}
            </div>

            {/* Progress Bar */}
            {job.status === 'running' && (
                <div className="mt-4">
                    <div className="flex justify-between text-xs text-on-surface-variant mb-1">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Timestamp */}
            <div className="mt-4 text-xs text-on-surface-variant/70">
                Created: {new Date(job.created_at).toLocaleString()}
            </div>
        </div>
    );
};

// Helper functions
function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        completed: 'bg-secondary-container text-on-secondary-container',
        running: 'bg-primary-container text-on-primary-container',
        failed: 'bg-error-container text-on-error-container',
        pending: 'bg-surface-container-highest text-on-surface-variant',
    };
    return colors[status] || colors.pending;
}

function getStatusIcon(status: string): string | null {
    const icons: Record<string, string> = {
        completed: 'check_circle',
        running: 'autorenew',
        failed: 'error',
        pending: 'schedule',
    };
    return icons[status] || null;
}

export default JobsView;
