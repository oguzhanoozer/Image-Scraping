"""
Örnek Kullanım Senaryoları - Image Scraper
"""

from image_scraper import ImageScraper
import time


def example_1_basic_usage():
    """Örnek 1: Basit tek sayfa scraping"""
    print("\n" + "="*60)
    print("ÖRNEK 1: Basit Kullanım - Tek Sayfa")
    print("="*60 + "\n")
    
    scraper = ImageScraper(output_dir="images/example1")
    
    # Wikipedia'dan örnek görseller (eğitim amaçlı)
    url = "https://clasycare.com/?srsltid=AfmBOorsylcKbOK9iEeW_6vnIzGKvqszhEfimWrroHhWE5X8O5TYWSLq"
    # url = "https://en.wikipedia.org/wiki/Cat"
    scraper.scrape_and_download(url, max_images=5)


def example_2_multiple_pages():
    """Örnek 2: Çoklu sayfa scraping"""
    print("\n" + "="*60)
    print("ÖRNEK 2: Çoklu Sayfa Scraping")
    print("="*60 + "\n")
    
    scraper = ImageScraper(output_dir="images/example2")
    
    # Birden fazla Wikipedia sayfası
    urls = [
        "https://en.wikipedia.org/wiki/Dog",
        "https://en.wikipedia.org/wiki/Bird",
        "https://en.wikipedia.org/wiki/Fish"
    ]
    
    scraper.scrape_multiple_pages(urls, max_images_per_page=3)


def example_3_ecommerce_simulation():
    """Örnek 3: E-ticaret sitesi simülasyonu"""
    print("\n" + "="*60)
    print("ÖRNEK 3: E-Ticaret Ürün Görselleri")
    print("="*60 + "\n")
    
    scraper = ImageScraper(output_dir="images/products")
    
    # Unsplash'tan örnek ürün görselleri
    # (Gerçek e-ticaret sitesi yerine kullanıyoruz)
    url = "https://unsplash.com/s/photos/product"
    scraper.scrape_and_download(url, max_images=10, delay=1.0)


def example_4_custom_usage():
    """Örnek 4: Özelleştirilmiş kullanım"""
    print("\n" + "="*60)
    print("ÖRNEK 4: Özelleştirilmiş Scraping")
    print("="*60 + "\n")
    
    scraper = ImageScraper(output_dir="images/custom")
    
    # Custom headers ekle
    scraper.session.headers.update({
        'User-Agent': 'Mozilla/5.0 (Custom Bot/1.0)',
        'Accept-Language': 'tr-TR,tr;q=0.9'
    })
    
    # Daha yavaş scraping (güvenli mod)
    url = "https://en.wikipedia.org/wiki/Landscape"
    scraper.scrape_and_download(url, max_images=7, delay=2.0)


def example_5_get_urls_only():
    """Örnek 5: Sadece URL'leri al (indirme yok)"""
    print("\n" + "="*60)
    print("ÖRNEK 5: URL Listesi Alma")
    print("="*60 + "\n")
    
    scraper = ImageScraper(output_dir="images/temp")
    
    url = "https://en.wikipedia.org/wiki/Mountain"
    image_urls = scraper.get_images_from_url(url)
    
    print(f"✅ Bulunan {len(image_urls)} görsel URL'i:\n")
    for idx, img_url in enumerate(image_urls[:10], 1):  # İlk 10'unu göster
        print(f"{idx:2d}. {img_url}")
    
    if len(image_urls) > 10:
        print(f"\n... ve {len(image_urls) - 10} tane daha")


def example_6_single_image():
    """Örnek 6: Tek bir görseli indir"""
    print("\n" + "="*60)
    print("ÖRNEK 6: Tek Görsel İndirme")
    print("="*60 + "\n")
    
    scraper = ImageScraper(output_dir="images/single")
    
    # Doğrudan görsel URL'i
    image_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/1200px-Cat03.jpg"
    
    success = scraper.download_image(image_url, custom_name="cat_example.jpg")
    
    if success:
        print("\n✅ Tek görsel başarıyla indirildi!")
    else:
        print("\n❌ İndirme başarısız!")


def example_menu():
    """Kullanıcıya örnek seçeneklerini göster"""
    print("""
    ╔════════════════════════════════════════════════════════════╗
    ║           IMAGE SCRAPER - Örnek Kullanımlar                ║
    ║                    Portfolio Projesi #34                   ║
    ╚════════════════════════════════════════════════════════════╝
    
    Hangi örneği çalıştırmak istersiniz?
    
    1. Basit Kullanım - Tek Sayfa (5 görsel)
    2. Çoklu Sayfa Scraping (3 sayfa × 3 görsel)
    3. E-Ticaret Simülasyonu (10 ürün görseli)
    4. Özelleştirilmiş Scraping (custom headers)
    5. Sadece URL Listesi (indirme yok)
    6. Tek Görsel İndirme
    0. Tüm örnekleri sırayla çalıştır
    
    q. Çıkış
    """)
    
    choice = input("\nSeçiminiz (1-6, 0, q): ").strip()
    
    examples = {
        '1': example_1_basic_usage,
        '2': example_2_multiple_pages,
        '3': example_3_ecommerce_simulation,
        '4': example_4_custom_usage,
        '5': example_5_get_urls_only,
        '6': example_6_single_image
    }
    
    if choice == 'q':
        print("\n👋 Görüşmek üzere!\n")
        return
    
    if choice == '0':
        print("\n🚀 Tüm örnekler çalıştırılıyor...\n")
        for func in examples.values():
            func()
            time.sleep(2)  # Örnekler arası bekleme
        print("\n✅ Tüm örnekler tamamlandı!\n")
    elif choice in examples:
        examples[choice]()
    else:
        print("\n❌ Geçersiz seçim!\n")


if __name__ == "__main__":
    try:
        example_menu()
    except KeyboardInterrupt:
        print("\n\n⚠️ Program kullanıcı tarafından durduruldu.\n")
    except Exception as e:
        print(f"\n❌ Bir hata oluştu: {e}\n")
