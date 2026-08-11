# 🚀 Detaylı Token Checker

Bu proje, [@Swozinc](https://www.youtube.com/@Swozinc) tarafından geliştirilen açık kaynaklı ve topluluk destekli bir uygulamadır. Token listelerini hızlı ve detaylı bir şekilde analiz ederek her bir hesap hakkında kapsamlı bilgi üretir.

## ✨ Özellikler

| Özellik | Açıklama |
|---------|----------|
| 🔑 Toplu Token Check | `token.txt` içindeki tüm token'ları tek seferde kontrol eder |
| 📊 Detaylı Rapor | Hesap yaşı, mail/telefon doğrulaması, Nitro durumu ve rozetler |
| 🏷️ Rozet Tespiti | Discord Çalışanı, Partner, Bug Hunter, Geliştirici vb. rozetleri listeler |
| 📧 Mail Onaylı Filtresi | E-postası doğrulanmış hesapları ayrı dosyaya kaydeder |
| 🚫 Tekrar Eden Token Yönetimi | Aynı token'ı birden fazla kez kontrol etmez |
| ⚡ Eşzamanlı Kontrol | Aynı anda 3 token kontrol ederek süreci hızlandırır |
| 🔄 Daha Önce Checklenenler | Önceki çalışmalarda bulunan token'ları tekrar işlemez |
| 📁 Otomatik Çıktı | Tüm sonuçları `output/` klasörüne otomatik olarak kaydeder |

## 🛠️ Kurulum

Node.js (v18 veya üzeri) kurulu olması gerekir.

```bash
npm install
node index.js
```

## 📖 Kullanım

1. `npm install` komutu ile bağımlılıkları kur.
2. `data` klasörüne `token.txt` dosyasını ekle (her satıra bir token).
3. `node index.js` komutuyla başlat.
4. Kontrol tamamlanana kadar bekle; ilerleme çubuğu ve canlı istatistikler ekranda gösterilir.

> 💡 Kontrol sırasında aynı anda 3 token işlenir ve istekler arasında kısa bir bekleme yapılır.

## 📁 Çıktı Dosyaları

| Dosya | İçerik |
|-------|--------|
| `output/detayli_tokenlar.txt` | Tüm aktif token'ların detaylı bilgileri (yaş, mail, telefon, Nitro, rozetler) |
| `output/gecersiz_tokenlar.txt` | Geçersiz / çalışmayan token'lar |
| `output/mail_onayli.txt` | E-postası doğrulanmış token'lar |
| `output/fixtoken.txt` | Tüm geçerli token'lar (sonraki çalışmalarda tekrar checklenmez) |

## 📊 Raporlanan Bilgiler

- 👤 **Kullanıcı Adı** — Token sahibinin tag'i
- 📅 **Hesap Yaşı** — Gün cinsinden hesap açılış süresi
- 📧 **Mail Onaylı** — E-posta doğrulaması durumu
- 📱 **Telefon Onaylı** — Telefon doğrulaması durumu
- 💎 **Nitro Durumu** — Nitro, Nitro Classic veya Nitro Basic
- 🏅 **Rozetler** — Hesaplarda bulunan tüm rozetler

## 💬 Destek ve Topluluk

Herhangi bir sorunla karşılaşırsanız veya yardım almak isterseniz, destek sunucumuza katılabilirsiniz:

[![Discord Banner](https://api.weblutions.com/discord/invite/json/)](https://discord.gg/json)

## 🪪 Lisans

Bu proje, [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) ile lisanslanmıştır. Detaylar için `LICENSE` dosyasına göz atabilirsiniz.

## 📄 Sorumluluk Reddi Beyanı

Bu araç yalnızca eğitim amaçlı ve kavram ispatı için hazırlanmıştır. Üçüncü tarafların gerçekleştirdiği yasadışı, beklenmedik eylemlerden ve Kullanım Şartları ihlallerinden sorumlu değilim.

This tool was made for educational purposes and proof of concepts. I'm not accountable for any unlawful, unprecedented action and any violation of ToS administered by a third party.
