# Atlas — Visual Collector

Point Atlas at any URL. It runs an asynchronous BeautifulSoup pipeline, downloads every image it can find, and gives you a curated dark-mode gallery with full job history.

**Frontend live:** _add Vercel URL_  ·  **API live:** _add Railway URL_

---

## What this demonstrates

| Skill | Where it shows up |
|---|---|
| **Async I/O at scale** | `image_scraper.py` runs concurrent downloads with progress reporting |
| **Background jobs** | FastAPI `BackgroundTasks` track job status in memory |
| **REST API design** | `/api/jobs`, `/api/images/{id}/{filename}`, `/api/stats` |
| **Polling UI** | React polls `/api/jobs` every 2 s when a job is running |
| **Editorial UX** | Cormorant display font + warm dark palette + gallery grid |

## Stack

- **Backend:** FastAPI · BeautifulSoup4 · requests · lxml
- **Frontend:** React 19 + Vite + Tailwind v3 · TypeScript (Cormorant + Inter Tight)

## Run locally

```bash
# Backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn api:app --reload   # http://localhost:8000

# Frontend
cd frontend
npm install
npm run dev   # http://localhost:5173
```

## Deploy

- **Backend → Railway / Fly.io:** root `Dockerfile`. Mount a volume for the `images/` directory if you want persistence.
- **Frontend → Vercel:** root `frontend/`. Set `VITE_API_URL` to the backend URL.

## File map

```
api.py                          # FastAPI app
image_scraper.py                # Async crawler + downloader
frontend/src/
  App.tsx                       # Layout + view routing
  components/
    Sidebar.tsx                 # Atlas brand + nav
    TopNavBar.tsx               # Tabs + search
    GalleryView.tsx             # Empty-state hero + gallery grid
    DashboardView.tsx           # Stats overview
    JobsView.tsx + JobsList.tsx # Job queue
    ScraperModal.tsx            # New-scrape modal
  index.css                     # Atlas tokens
  tailwind.config.js            # Color palette
```

---

> Built as part of an AI Engineer portfolio.
