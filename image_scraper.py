"""
Image Scraper - Web Sitelerinden Görsel Toplama Aracı
Portfolio Projesi #34
"""

import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import os
from pathlib import Path
import time
from typing import List, Optional
import mimetypes
import urllib3

# SSL uyarılarını devre dışı bırak
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)


class ImageScraper:
    """Web sitelerinden görsel toplayan scraper sınıfı"""
    
    def __init__(self, output_dir: str = "images"):
        """
        Args:
            output_dir: İndirilen görsellerin kaydedileceği klasör
        """
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True)
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9,tr;q=0.8',
            'Accept-Encoding': 'gzip, deflate',
            'DNT': '1',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
        })
        
    def get_images_from_url(self, url: str) -> List[str]:
        """
        Verilen URL'den tüm görsel URL'lerini çıkarır
        
        Args:
            url: Scraping yapılacak web sayfası URL'i
            
        Returns:
            Görsel URL'lerinin listesi
        """
        try:
            # Referer header ekle
            headers = {
                'Referer': url
            }
            response = self.session.get(url, timeout=15, headers=headers, verify=False)
            response.raise_for_status()
            response.encoding = response.apparent_encoding or 'utf-8'
            soup = BeautifulSoup(response.text, 'lxml')
            
            image_urls = []
            
            # img taglerinden
            for img in soup.find_all('img'):
                img_url = img.get('src') or img.get('data-src')
                if img_url:
                    # Relative URL'leri absolute'a çevir
                    full_url = urljoin(url, img_url)
                    image_urls.append(full_url)
            
            # picture > source taglerinden
            for source in soup.find_all('source'):
                src = source.get('srcset') or source.get('src')
                if src:
                    full_url = urljoin(url, src.split(',')[0].split()[0])
                    image_urls.append(full_url)
            
            return list(set(image_urls))  # Tekrarları kaldır
            
        except Exception as e:
            print(f"❌ URL'den görseller alınırken hata: {e}")
            return []
    
    def download_image(self, image_url: str, custom_name: Optional[str] = None) -> bool:
        """
        Tek bir görseli indirir
        
        Args:
            image_url: İndirilecek görselin URL'i
            custom_name: Özel dosya adı (opsiyonel)
            
        Returns:
            Başarılı ise True
        """
        try:
            response = self.session.get(image_url, timeout=15, stream=True, verify=False)
            response.raise_for_status()
            
            # Dosya adını belirle
            if custom_name:
                filename = custom_name
            else:
                # URL'den dosya adını çıkar
                parsed_url = urlparse(image_url)
                filename = os.path.basename(parsed_url.path)
                
                # Eğer uzantı yoksa, content-type'dan al
                if not os.path.splitext(filename)[1]:
                    content_type = response.headers.get('content-type', '')
                    ext = mimetypes.guess_extension(content_type.split(';')[0])
                    filename = f"{filename}{ext or '.jpg'}"
            
            # Dosya yolunu oluştur
            filepath = self.output_dir / filename
            
            # Dosyayı kaydet
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            
            print(f"✅ İndirildi: {filename}")
            return True
            
        except Exception as e:
            print(f"❌ Görsel indirilemedi ({image_url}): {e}")
            return False
    
    def scrape_and_download(self, url: str, max_images: Optional[int] = None, 
                           delay: float = 0.5) -> dict:
        """
        URL'den görselleri bulup indirir
        
        Args:
            url: Scraping yapılacak sayfa
            max_images: Maksimum indirilecek görsel sayısı
            delay: İndirmeler arası bekleme süresi (saniye)
            
        Returns:
            İstatistik bilgileri içeren dict
        """
        print(f"\n🔍 Görseller aranıyor: {url}")
        
        image_urls = self.get_images_from_url(url)
        
        if not image_urls:
            print("⚠️ Hiç görsel bulunamadı!")
            return {'found': 0, 'downloaded': 0, 'failed': 0}
        
        print(f"📊 Bulunan görsel sayısı: {len(image_urls)}")
        
        if max_images:
            image_urls = image_urls[:max_images]
            print(f"📌 İndirilecek: {len(image_urls)} görsel")
        
        downloaded = 0
        failed = 0
        
        for i, img_url in enumerate(image_urls, 1):
            print(f"\n[{i}/{len(image_urls)}] İndiriliyor...", end=' ')
            
            # Dosya adı: image_001.jpg, image_002.jpg vb.
            custom_name = f"image_{i:03d}{os.path.splitext(urlparse(img_url).path)[1] or '.jpg'}"
            
            if self.download_image(img_url, custom_name):
                downloaded += 1
            else:
                failed += 1
            
            # Rate limiting - sunucuya yük bindirmemek için
            if i < len(image_urls):
                time.sleep(delay)
        
        stats = {
            'found': len(image_urls),
            'downloaded': downloaded,
            'failed': failed
        }
        
        print(f"\n{'='*60}")
        print(f"📈 İSTATİSTİKLER:")
        print(f"   🔍 Bulunan: {stats['found']}")
        print(f"   ✅ İndirilen: {stats['downloaded']}")
        print(f"   ❌ Başarısız: {stats['failed']}")
        print(f"{'='*60}\n")
        
        return stats
    
    def scrape_multiple_pages(self, urls: List[str], max_images_per_page: Optional[int] = None):
        """
        Birden fazla sayfadan görsel toplar
        
        Args:
            urls: Scraping yapılacak URL listesi
            max_images_per_page: Her sayfa için maksimum görsel sayısı
        """
        total_stats = {'found': 0, 'downloaded': 0, 'failed': 0}
        
        for idx, url in enumerate(urls, 1):
            print(f"\n{'='*60}")
            print(f"Sayfa {idx}/{len(urls)}")
            print(f"{'='*60}")
            
            stats = self.scrape_and_download(url, max_images_per_page)
            
            total_stats['found'] += stats['found']
            total_stats['downloaded'] += stats['downloaded']
            total_stats['failed'] += stats['failed']
            
            # Sayfalar arası bekleme
            if idx < len(urls):
                time.sleep(2)
        
        print(f"\n{'#'*60}")
        print(f"📊 TOPLAM İSTATİSTİKLER ({len(urls)} sayfa)")
        print(f"{'#'*60}")
        print(f"   🔍 Toplam Bulunan: {total_stats['found']}")
        print(f"   ✅ Toplam İndirilen: {total_stats['downloaded']}")
        print(f"   ❌ Toplam Başarısız: {total_stats['failed']}")
        print(f"{'#'*60}\n")


def main():
    """Ana fonksiyon - örnek kullanım"""
    
    # Scraper oluştur
    scraper = ImageScraper(output_dir="images")
    
    # Örnek 1: Tek sayfa scraping
    print("=" * 60)
    print("ÖRNEK 1: Tek Sayfa Scraping")
    print("=" * 60)
    
    url = "https://unsplash.com/"  # Örnek URL (değiştirilebilir)
    
    # İlk 10 görseli indir
    scraper.scrape_and_download(url, max_images=10)
    
    # Örnek 2: Çoklu sayfa scraping
    # urls = [
    #     "https://example.com/page1",
    #     "https://example.com/page2",
    #     "https://example.com/page3"
    # ]
    # scraper.scrape_multiple_pages(urls, max_images_per_page=5)


if __name__ == "__main__":
    print("""
    ╔════════════════════════════════════════════════════════════╗
    ║           IMAGE SCRAPER - Görsel Toplama Aracı            ║
    ║                    Portfolio Projesi #34                   ║
    ╚════════════════════════════════════════════════════════════╝
    """)
    
    main()
