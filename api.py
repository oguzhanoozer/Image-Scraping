"""
FastAPI Backend for Image Scraper
Provides REST API endpoints for the image scraping functionality
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, HttpUrl
from typing import List, Optional, Dict
import uvicorn
from pathlib import Path
import asyncio
import uuid
from datetime import datetime

from image_scraper import ImageScraper

app = FastAPI(
    title="Image Scraper API",
    description="Web scraping API for collecting images from websites",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global state for tracking scraping jobs
scraping_jobs: Dict[str, dict] = {}

# Models
class ScrapeRequest(BaseModel):
    url: HttpUrl
    max_images: Optional[int] = 20
    delay: Optional[float] = 0.5

class ScrapeMultipleRequest(BaseModel):
    urls: List[HttpUrl]
    max_images_per_page: Optional[int] = 10

class JobStatus(BaseModel):
    job_id: str
    status: str  # pending, running, completed, failed
    progress: Dict
    images: List[str]
    created_at: str
    completed_at: Optional[str] = None


# Helper function to run scraping in background
def run_scraping_job(job_id: str, url: str, max_images: int, delay: float):
    """Background task for scraping"""
    try:
        scraping_jobs[job_id]['status'] = 'running'

        # Create unique output directory for this job
        output_dir = Path(f"output/{job_id}")
        output_dir.mkdir(parents=True, exist_ok=True)

        # Create scraper
        scraper = ImageScraper(output_dir=str(output_dir))

        # Step 1: Find all image URLs
        image_urls = scraper.get_images_from_url(url)
        found = len(image_urls)

        if not image_urls:
            scraping_jobs[job_id].update({
                'status': 'completed',
                'progress': {'found': 0, 'downloaded': 0, 'failed': 0},
                'images': [],
                'completed_at': datetime.now().isoformat()
            })
            return

        if max_images:
            image_urls = image_urls[:max_images]
            found = len(image_urls)

        # Update found count immediately
        scraping_jobs[job_id]['progress']['found'] = found

        downloaded = 0
        failed = 0

        # Step 2: Download one by one and update progress after each
        for i, img_url in enumerate(image_urls):
            import os as _os
            from urllib.parse import urlparse as _urlparse
            custom_name = f"image_{i+1:03d}{_os.path.splitext(_urlparse(img_url).path)[1] or '.jpg'}"
            success = scraper.download_image(img_url, custom_name)
            if success:
                downloaded += 1
            else:
                failed += 1

            # Live progress update
            scraping_jobs[job_id]['progress'] = {
                'found': found,
                'downloaded': downloaded,
                'failed': failed
            }

            import time as _time
            if i < len(image_urls) - 1:
                _time.sleep(delay)

        # Get final image list
        images = [f.name for f in output_dir.glob("*") if f.is_file()]

        scraping_jobs[job_id].update({
            'status': 'completed',
            'progress': {'found': found, 'downloaded': downloaded, 'failed': failed},
            'images': images,
            'completed_at': datetime.now().isoformat()
        })

    except Exception as e:
        scraping_jobs[job_id].update({
            'status': 'failed',
            'error': str(e),
            'completed_at': datetime.now().isoformat()
        })


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "Image Scraper API is running",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.post("/api/scrape", response_model=JobStatus)
async def scrape_images(request: ScrapeRequest, background_tasks: BackgroundTasks):
    """
    Start a new image scraping job
    
    - **url**: Target website URL
    - **max_images**: Maximum number of images to download (default: 20)
    - **delay**: Delay between downloads in seconds (default: 0.5)
    """
    # Generate unique job ID
    job_id = str(uuid.uuid4())
    
    # Initialize job status
    scraping_jobs[job_id] = {
        'job_id': job_id,
        'status': 'pending',
        'url': str(request.url),
        'progress': {'found': 0, 'downloaded': 0, 'failed': 0},
        'images': [],
        'created_at': datetime.now().isoformat(),
        'completed_at': None
    }
    
    # Add scraping task to background
    background_tasks.add_task(
        run_scraping_job,
        job_id,
        str(request.url),
        request.max_images,
        request.delay
    )
    
    return JobStatus(**scraping_jobs[job_id])


@app.get("/api/jobs/{job_id}", response_model=JobStatus)
async def get_job_status(job_id: str):
    """
    Get status of a scraping job
    
    - **job_id**: The unique job identifier
    """
    if job_id not in scraping_jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    
    return JobStatus(**scraping_jobs[job_id])


@app.get("/api/jobs")
async def list_jobs():
    """List all scraping jobs"""
    return {
        "jobs": list(scraping_jobs.values()),
        "total": len(scraping_jobs)
    }


@app.get("/api/images/{job_id}/{filename}")
async def get_image(job_id: str, filename: str):
    """
    Serve a downloaded image
    
    - **job_id**: The job identifier
    - **filename**: The image filename
    """
    image_path = Path(f"output/{job_id}/{filename}")
    
    if not image_path.exists():
        raise HTTPException(status_code=404, detail="Image not found")
    
    return FileResponse(image_path)


@app.delete("/api/jobs/{job_id}")
async def delete_job(job_id: str):
    """
    Delete a job and its downloaded images
    
    - **job_id**: The job identifier
    """
    if job_id not in scraping_jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Delete images directory
    output_dir = Path(f"output/{job_id}")
    if output_dir.exists():
        for file in output_dir.glob("*"):
            file.unlink()
        output_dir.rmdir()
    
    # Remove from jobs dict
    del scraping_jobs[job_id]
    
    return {"message": "Job deleted successfully"}


@app.get("/api/stats")
async def get_stats():
    """Get overall statistics"""
    total_jobs = len(scraping_jobs)
    completed_jobs = sum(1 for job in scraping_jobs.values() if job['status'] == 'completed')
    running_jobs = sum(1 for job in scraping_jobs.values() if job['status'] == 'running')
    failed_jobs = sum(1 for job in scraping_jobs.values() if job['status'] == 'failed')
    
    total_images = sum(
        len(job.get('images', []))
        for job in scraping_jobs.values()
        if job['status'] == 'completed'
    )
    
    return {
        "total_jobs": total_jobs,
        "completed": completed_jobs,
        "running": running_jobs,
        "failed": failed_jobs,
        "total_images_scraped": total_images
    }


if __name__ == "__main__":
    # Create output directory
    Path("output").mkdir(exist_ok=True)
    
    # Run server
    uvicorn.run(
        "api:app",
        host="0.0.0.0",
        port=8001,
        reload=True
    )
