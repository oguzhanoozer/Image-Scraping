# 🖼️ Image Scraper - Web Görsel Toplama Uygulaması

## 📌 Proje Hakkında

**Image Scraper**, web sitelerinden otomatik olarak görsel toplayan modern bir full-stack web uygulamasıdır. Kullanıcılar herhangi bir web sitesinin URL'ini girerek, o sitedeki görselleri otomatik olarak indirip, organize edip görüntüleyebilirler.

### 🎯 Temel İşlev

1. **URL Girişi**: Kullanıcı bir web sitesi URL'i girer
2. **Görsel Bulma**: Uygulama sayfadaki tüm görselleri otomatik bulur
3. **İndirme**: Görseller sunucuya indirilir
4. **Görüntüleme**: Modern galeri arayüzünde görseller gösterilir
5. **Yönetim**: İndirilen görseller organize edilir ve yönetilebilir

---

## 🏗️ Mimari ve Teknolojiler

### Backend (Python + FastAPI)

- **FastAPI 0.110.0**: Modern Python web framework
- **Uvicorn 0.28.0**: ASGI server
- **BeautifulSoup4 4.12.3**: HTML parsing ve görsel bulma
- **Requests 2.31.0**: HTTP istekleri için
- **Pydantic 2.6.4**: Veri validasyonu

**Backend Görevleri:**

- Web sayfalarını analiz etme
- Görselleri bulma (img, picture, srcset, data-src)
- Görselleri indirme ve kaydetme
- Job (iş) yönetimi
- REST API sağlama

### Frontend (React + TypeScript + Vite)

- **React 19.2.0**: UI kütüphanesi
- **TypeScript 5.9.3**: Tip güvenli JavaScript
- **Vite 6.0.0**: Hızlı build tool ve dev server
- **Axios 1.7.0**: HTTP client

**Frontend Görevleri:**

- Kullanıcı arayüzü
- Form yönetimi (URL girişi, ayarlar)
- Real-time progress tracking
- Görsel galerisi
- Job listesi ve yönetimi
- İstatistik gösterimi

---

## ✨ Özellikler Detaylı

### 1. 🎯 Akıllı Görsel Bulma

- `<img>` taglerinden görsel bulma
- `<picture>` ve `<source>` taglerini destekleme
- Lazy-loading görselleri (`data-src`) yakalama
- `srcset` attribute'larını parse etme
- Relative URL'leri otomatik absolute'a çevirme

### 2. 📊 Job (İş) Yönetimi

Her scraping işlemi bir "job" olarak yönetilir:

- **Pending**: İş sıraya alındı
- **Running**: İşlem devam ediyor
- **Completed**: Başarıyla tamamlandı
- **Failed**: Hata oluştu

### 3. 📈 Real-time Progress Tracking

- Bulunan görsel sayısı
- İndirilen görsel sayısı
- Başarısız indirme sayısı
- Progress bar ile görsel ilerleme

### 4. 🖼️ Modern Görsel Galerisi

- Grid layout ile düzenli görünüm
- Lazy loading (görseller yüklendikçe görünür)
- Lightbox viewer (tam ekran görüntüleme)
- Hover effects ve animasyonlar
- Tekli görsel indirme

### 5. 📱 Responsive Tasarım

- Desktop, tablet, mobil uyumlu
- Dark theme modern arayüz
- Gradient renkler ve smooth animasyonlar

### 6. 🔒 Güvenlik ve Performans

- Rate limiting (sunuculara yük bindirmeme)
- Duplicate detection (tekrar eden görseller)
- Error handling (hata yönetimi)
- Background tasks (asenkron işlemler)

---

## 🚀 Nasıl Çalışır?

### Adım 1: Kullanıcı İsteği

```
Kullanıcı → Frontend Form → "https://example.com" + max_images: 20
```

### Adım 2: Backend İşlem

```python
1. FastAPI endpoint: POST /api/scrape
2. Job oluşturulur (UUID ile)
3. Background task başlatılır
4. BeautifulSoup ile HTML parse edilir
5. Tüm img/picture tagları bulunur
6. URL'ler normalize edilir
7. Görseller sırayla indirilir
8. Her indirme sonrası job güncellenir
```

### Adım 3: Frontend Güncelleme

```typescript
1. Job ID alınır
2. Her 1 saniyede bir job durumu sorgulanır (polling)
3. Progress bar güncellenir
4. İndirilen görseller görüntülenir
5. Job tamamlandığında polling durur
```

### Adım 4: Görsel Görüntüleme

```
GET /api/images/{job_id}/{filename}
→ Frontend galeri componentine yüklenir
→ Kullanıcı lightbox ile görüntüler
```

---

## 📁 Proje Yapısı

```
34-image-scraping/
│
├── api.py                    # FastAPI backend server
├── image_scraper.py          # Core scraping logic
├── requirements.txt          # Python dependencies
├── setup.sh                  # Kurulum scripti
├── start_app.sh             # Başlatma scripti
│
├── frontend/                 # React uygulaması
│   ├── src/
│   │   ├── App.tsx          # Ana uygulama logic
│   │   ├── main.tsx         # Entry point
│   │   ├── index.css        # Global styles
│   │   │
│   │   └── components/
│   │       ├── Header.tsx           # Üst başlık
│   │       ├── ScraperForm.tsx      # URL girişi formu
│   │       ├── JobsList.tsx         # Job listesi (sol panel)
│   │       ├── ImageGallery.tsx     # Görsel galerisi (sağ panel)
│   │       └── Stats.tsx            # İstatistikler dashboard
│   │
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── output/                   # İndirilen görseller (job_id klasörleri)
│   ├── {job-uuid-1}/
│   │   ├── image_001.jpg
│   │   ├── image_002.png
│   │   └── ...
│   └── {job-uuid-2}/
│       └── ...
│
└── README_FULLSTACK.md       # Detaylı teknik dokümantasyon
```

---

## 🔄 Veri Akışı

### Backend API Endpoints

#### `POST /api/scrape`

Yeni scraping işi başlatır.

**Request:**

```json
{
  "url": "https://example.com",
  "max_images": 20,
  "delay": 0.5
}
```

**Response:**

```json
{
  "job_id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "pending",
  "url": "https://example.com",
  "progress": {
    "found": 0,
    "downloaded": 0,
    "failed": 0
  },
  "images": [],
  "created_at": "2026-04-03T10:00:00"
}
```

#### `GET /api/jobs/{job_id}`

Job durumunu sorgular.

**Response:**

```json
{
  "job_id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "completed",
  "url": "https://example.com",
  "progress": {
    "found": 25,
    "downloaded": 20,
    "failed": 5
  },
  "images": [
    "image_001.jpg",
    "image_002.png",
    ...
  ],
  "created_at": "2026-04-03T10:00:00",
  "completed_at": "2026-04-03T10:00:15"
}
```

#### `GET /api/images/{job_id}/{filename}`

Görseli serve eder.

#### `DELETE /api/jobs/{job_id}`

Job ve görsellerini siler.

#### `GET /api/stats`

Genel istatistikleri döner.

**Response:**

```json
{
  "total_jobs": 10,
  "completed": 8,
  "running": 1,
  "failed": 1,
  "total_images_scraped": 150
}
```

---

## 🎨 Kullanıcı Arayüzü Bileşenleri

### 1. Header Component

- Uygulama logosu ve başlık
- Özellik badge'leri (Fast, Accurate, Powerful)
- Gradient background

### 2. Scraper Form Component

- URL input field
- Max images slider (5-100)
- "Start Scraping" button
- Loading state gösterimi

### 3. Stats Component

- Total Jobs: Toplam iş sayısı
- Completed: Tamamlanan işler
- Running: Aktif işler (animasyonlu ikon)
- Failed: Başarısız işler
- Total Images: Toplam indirilen görsel

### 4. Jobs List Component (Sol Panel)

Her job için:

- Status badge (renk kodlu)
- Site hostname
- Progress istatistikleri
- Oluşturulma tarihi
- Progress bar (running durumunda)
- Delete button (completed durumunda)

Tıklanabilir - seçili job sağ panelde gösterilir.

### 5. Image Gallery Component (Sağ Panel)

- Job bilgileri (hostname, görsel sayısı)
- Grid layout (responsive)
- Lazy loaded images
- Hover overlay:
  - Dosya adı
  - View full size button (🔍)
  - Download button (💾)
- Lightbox viewer (modal)

---

## ⚙️ Kurulum ve Çalıştırma

### Otomatik Kurulum

```bash
./setup.sh
```

Bu script:

- Python ve Node.js versiyonlarını kontrol eder
- Python paketlerini yükler
- Frontend dependencies yükler
- Gerekli klasörleri oluşturur

### Otomatik Başlatma

```bash
./start_app.sh
```

Bu script:

- Backend'i başlatır (Port 8001)
- Frontend'i başlatır (Port 5174)
- Log dosyaları oluşturur
- Ctrl+C ile her ikisini de kapatır

### Manuel Başlatma

**Backend:**

```bash
python3 api.py
# http://localhost:8001
```

**Frontend:**

```bash
cd frontend
npm run dev
# http://localhost:5174
```

---

## 🎯 Kullanım Senaryoları

### Senaryo 1: E-ticaret Ürün Görselleri

```
URL: https://example-shop.com/products
Max Images: 50
→ Tüm ürün görsellerini toplar
→ Marketing için kullanılabilir
```

### Senaryo 2: Blog/Haber Sitesi Görselleri

```
URL: https://news-site.com/article
Max Images: 20
→ Haber görsellerini toplar
→ Arşivleme için kullanılabilir
```

### Senaryo 3: Sosyal Medya İçerik Toplama

```
URL: https://portfolio-site.com
Max Images: 100
→ Portfolio görsellerini toplar
→ İçerik analizi için kullanılabilir
```

---

## 🔧 Teknik Detaylar

### Background Task İşleyişi

```python
def run_scraping_job(job_id, url, max_images, delay):
    # 1. Job statusu 'running' yapılır
    # 2. Output klasörü oluşturulur
    # 3. ImageScraper instance oluşturulur
    # 4. Scraping yapılır
    # 5. Sonuçlar job objesine kaydedilir
    # 6. Status 'completed' veya 'failed' yapılır
```

### Frontend Polling Mekanizması

```typescript
useEffect(() => {
  const pollInterval = setInterval(async () => {
    const response = await axios.get(`/api/jobs/${jobId}`)
    updateJobState(response.data)
    
    if (response.data.status === 'completed' || 
        response.data.status === 'failed') {
      clearInterval(pollInterval)
    }
  }, 1000)
  
  return () => clearInterval(pollInterval)
}, [jobId])
```

### Rate Limiting

```python
# Her görsel indirme arasında delay
time.sleep(delay)  # default: 0.5 saniye

# Sunucuya yük bindirmemek için
# Her istekte User-Agent header gönderilir
```

### Duplicate Detection

```python
# Set kullanarak tekrar eden URL'ler filtrelenir
image_urls = list(set(image_urls))
```

---

## 🎨 Styling ve Tema

### CSS Variables

```css
:root {
  --primary: #6366f1;        /* İndigo */
  --secondary: #8b5cf6;      /* Violet */
  --success: #10b981;        /* Green */
  --danger: #ef4444;         /* Red */
  --bg: #0f172a;            /* Dark blue */
  --bg-card: #1e293b;       /* Slate */
  --text: #f1f5f9;          /* Light */
}
```

### Gradient Backgrounds

- Header: Indigo → Violet
- Buttons: Primary → Secondary
- Cards: Subtle transparency + backdrop-filter

### Animations

- Status badge spinning (running state)
- Progress bar shimmer
- Hover lift effects
- Fade in/out transitions

---

## 🚨 Hata Yönetimi

### Backend Errors

- **URL Parse Error**: Geçersiz URL formatı
- **Network Error**: Siteye erişilememe
- **Parse Error**: HTML parse edilememe
- **Download Error**: Görsel indirilememe

Her hata loglanır ve job status'ü 'failed' yapılır.

### Frontend Errors

- **Network Error**: Backend'e erişilememe
- **Validation Error**: Form validasyonu
- **Image Load Error**: Görsel yüklenememe

Kullanıcıya anlamlı hata mesajları gösterilir.

---

## 📊 Performans

### Backend

- Asenkron işlem (background tasks)
- Streaming responses
- Memory efficient (görseller disk'e yazılır)
- Rate limiting ile throttling

### Frontend

- Lazy loading (görseller görünür oldukça yüklenir)
- Virtual scrolling (büyük listeler için)
- Debounced polling
- Optimized re-renders

---

## 🔒 Güvenlik ve En İyi Pratikler

### Güvenlik

- CORS yapılandırması
- Input validation (Pydantic)
- URL sanitization
- File path validation
- Rate limiting

### En İyi Pratikler

- ✅ robots.txt'e saygı gösterin
- ✅ Reasonable rate limits kullanın
- ✅ Yalnızca gerekli görselleri toplayın
- ✅ Site TOS'unu kontrol edin
- ✅ Educational/personal kullanım için

---

## 🎓 Öğrenme Değeri

Bu proje şunları öğretir:

### Backend

- FastAPI ile REST API geliştirme
- Background tasks ve asenkron işlemler
- Web scraping ve HTML parsing
- File handling ve storage
- Error handling ve logging

### Frontend

- React Hooks (useState, useEffect)
- TypeScript ile tip güvenliği
- Component-based architecture
- API integration ve polling
- CSS Grid ve Flexbox
- Responsive design

### DevOps

- Bash scripting
- Process management
- Port management
- Logging strategies

---

## 📈 Gelecek Geliştirmeler

### Planlanmış Özellikler

- [ ] Batch download (zip olarak indirme)
- [ ] Advanced filters (boyut, format)
- [ ] Duplicate image detection (hash-based)
- [ ] Authentication system
- [ ] Database integration (PostgreSQL)
- [ ] Queue system (Redis/Celery)
- [ ] WebSocket real-time updates
- [ ] Image preview thumbnails
- [ ] Search functionality
- [ ] Multiple page scraping

---

## 📄 Lisans ve Kullanım

Bu proje **educational purposes** (eğitim amaçlı) için geliştirilmiştir.

### Yasal Uyarı

- Web scraping yapmadan önce site TOS'unu okuyun
- robots.txt dosyasına uyun
- Ticari kullanım için izin alın
- Telif haklarına saygı gösterin

---

## 🤝 Katkıda Bulunma

Bu bir portfolio projesidir ancak önerileriniz her zaman değerlidir!

---

## 📞 Destek ve Sorun Giderme

### Sık Karşılaşılan Sorunlar

**Port zaten kullanımda:**

```bash
lsof -ti:8001 | xargs kill -9  # Backend
lsof -ti:5174 | xargs kill -9  # Frontend
```

**Dependencies eksik:**

```bash
./setup.sh  # Yeniden kurulum
```

**Frontend açılmıyor:**

- Browser cache temizle (Cmd+Shift+R)
- http:// kullan (https değil)
- Console'da hata kontrol et (F12)

**Görsel indirilemiyor:**

- URL doğru mu?
- İnternet bağlantısı var mı?
- Site erişilebilir mi?
- Rate limit aşıldı mı?

---

## 📚 Kaynaklar

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [BeautifulSoup Documentation](https://www.crummy.com/software/BeautifulSoup/)
- [Vite Documentation](https://vitejs.dev/)

---

**🎉 Proje Tamamlandı ve Çalışıyor!**

- Backend: <http://localhost:8001>
- Frontend: <http://localhost:5174>
- API Docs: <http://localhost:8001/docs>

**Made with ❤️ for learning and demonstration**
