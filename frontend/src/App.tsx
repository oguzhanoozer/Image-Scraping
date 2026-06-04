import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import TopNavBar from './components/TopNavBar';
import GalleryView from './components/GalleryView';
import JobsView from './components/JobsView';
import DashboardView from './components/DashboardView';
import ScraperModal from './components/ScraperModal';

export interface Job {
    job_id: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    url: string;
    progress: {
        found: number;
        downloaded: number;
        failed: number;
    };
    images: string[];
    created_at: string;
    completed_at?: string;
    error?: string;
}

type ViewType = 'gallery' | 'jobs' | 'dashboard';

function App() {
    const [activeView, setActiveView] = useState<ViewType>('gallery');
    const [jobs, setJobs] = useState<Job[]>([]);
    const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const BASE_URL = '';

    // Fetch all jobs
    const fetchJobs = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/api/jobs`);
            setJobs(response.data.jobs || []);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        }
    };

    // Initial fetch
    useEffect(() => {
        fetchJobs();
    }, []);

    // Poll for updates when there are running jobs
    useEffect(() => {
        const hasRunningJobs = jobs.some(
            (job) => job.status === 'running' || job.status === 'pending'
        );

        if (!hasRunningJobs) return;

        const interval = setInterval(() => {
            fetchJobs();
        }, 2000);

        return () => clearInterval(interval);
    }, [jobs]);

    // Auto-select first job if none selected and viewing gallery
    useEffect(() => {
        if (activeView === 'gallery' && !selectedJobId && jobs.length > 0) {
            const completedJob = jobs.find((job) => job.status === 'completed');
            if (completedJob) {
                setSelectedJobId(completedJob.job_id);
            }
        }
    }, [activeView, jobs, selectedJobId]);

    // Handle new scraping job success
    const handleScrapeSuccess = (jobId: string) => {
        fetchJobs();
        setSelectedJobId(jobId);
        setActiveView('jobs'); // Switch to jobs view to see progress
    };

    // Handle job deletion
    const handleDeleteJob = async (jobId: string) => {
        try {
            await axios.delete(`${BASE_URL}/api/jobs/${jobId}`);
            setJobs((prev) => prev.filter((j) => j.job_id !== jobId));
            if (selectedJobId === jobId) {
                setSelectedJobId(null);
            }
        } catch (error: any) {
            alert(`Failed to delete job: ${error.response?.data?.detail || error.message}`);
        }
    };

    // Handle job selection
    const handleSelectJob = (jobId: string) => {
        setSelectedJobId(jobId);
        setActiveView('gallery');
    };

    // Get selected job object
    const selectedJob = jobs.find((job) => job.job_id === selectedJobId) || null;

    // Handle download all for gallery
    const handleDownloadAll = async () => {
        if (!selectedJob || selectedJob.images.length === 0) return;

        const confirmed = confirm(
            `Download all ${selectedJob.images.length} images from this job?`
        );
        if (!confirmed) return;

        // Download each image
        for (const filename of selectedJob.images) {
            const imageUrl = `${BASE_URL}/api/images/${selectedJob.job_id}/${filename}`;
            const link = document.createElement('a');
            link.href = imageUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            await new Promise((resolve) => setTimeout(resolve, 100)); // Small delay between downloads
        }
    };

    return (
        <div className="flex min-h-screen bg-surface">
            {/* Sidebar */}
            <Sidebar
                activeView={activeView}
                onViewChange={setActiveView}
                onNewScrape={() => setIsModalOpen(true)}
            />

            {/* Main Content */}
            <main className="ml-64 min-h-screen flex flex-col flex-1">
                {/* Top Navigation Bar */}
                <TopNavBar />

                {/* Content Area */}
                <div className="flex-1">
                    {activeView === 'gallery' && (
                        <GalleryView job={selectedJob} onDownloadAll={handleDownloadAll} />
                    )}

                    {activeView === 'jobs' && (
                        <JobsView
                            jobs={jobs}
                            selectedJobId={selectedJobId}
                            onSelectJob={handleSelectJob}
                            onDeleteJob={handleDeleteJob}
                        />
                    )}

                    {activeView === 'dashboard' && <DashboardView />}
                </div>
            </main>

            {/* Scraper Modal */}
            <ScraperModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleScrapeSuccess}
            />

            {/* FAB - Quick Scrape */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-10 right-10 w-14 h-14 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lift hover:scale-110 active:scale-95 transition-all z-50"
                aria-label="New scrape"
            >
                <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                >
                    bolt
                </span>
            </button>
        </div>
    );
}

export default App;
