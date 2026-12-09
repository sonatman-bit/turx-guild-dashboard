# TURX Bank Sync (WoW Addon + Otomatik Senkronizasyon)

WoW: Forever (ve Classic / Retail) içinde Guild Bank'ı açtığınızda tüm sekmeleri, eşyaları, altın miktarını ve son banka hareketlerini otomatik olarak tarayıp TURX Guild Dashboard'a gönderir.

## En Hızlı Kurulum (Önerilen — Tek Tık)

1. TURX Guild Dashboard'da **Guild Bank** sayfasına gidin (GM veya Officer hesabı ile).
2. Sağ üstteki **Otomatik Addon Senkronizasyonu** butonuna tıklayın.
3. **Tek Tık Kurulum İndir (.bat)** butonundan `TURXBankSync-Kurulum.bat` dosyasını indirip çift tıklayın.
   - WoW klasörünüzü otomatik bulur ve `Interface\AddOns\TURXBankSync` eklentisini kurar.
   - Arka plan takipçisini (PowerShell watcher) başlatır ve Windows başlangıcına ekler.
4. Oyuna girip Guild Bank'ı açın:
   - Tüm sekmeler otomatik taranır.
   - Guild Bank penceresinin sağ üstündeki **TURX Siteye Gonder** butonuna basın (veya `/reload` yapın / oyundan çıkın).
   - 2 saniye içinde site otomatik güncellenir!

## Oyun İçi Komutlar

- `/turxbank` veya `/tb`: Kopyala-yapıştır penceresini açar (yedek manuel aktarım için).
- `/turxbank scan`: Açık Guild Bank'ı tekrar tarar.
- `/turxbank bankalt`: Guild Bank yerine Bank Alt karakterinin çantalarını + kişisel bankasını tarar.
- `/turxbank sync`: Tarama sonucunu diske yazmak için arayüzü yeniler (`/reload`), böylece arka plan takipçisi hemen siteye gönderir.
