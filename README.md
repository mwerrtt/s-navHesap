# SınavHesap

İzmir Ekonomi Üniversitesi Bilgisayar Programcılığı öğrencileri için final notu hesaplama uygulaması.

Vize ve proje notlarını girerek, dersi geçmek için finalden kaç almanız gerektiğini anında hesaplayın.

## Proje Amacı

Öğrencilerin ders değerlendirme ölçütlerine göre:

- Ara sınav / vize notunu
- Proje notunu
- Hedef geçme notunu
- Ders tipini

girerek finalden kaç almaları gerektiğini hesaplamasını sağlar.

## Kullanılan Teknolojiler

| Teknoloji | Kullanım |
|-----------|----------|
| Next.js 15 | Full-stack framework |
| TypeScript | Tip güvenliği |
| Tailwind CSS 4 | Styling |
| PostgreSQL | Veritabanı |
| Prisma | ORM |
| Zod | Validasyon |
| bcryptjs | Şifre hashleme |
| jose | JWT oturum yönetimi |
| Docker | Konteynerizasyon |

## Ders Değerlendirme Oranları

| Ders | Proje | Vize | Final |
|------|-------|------|-------|
| Nesne Tabanlı Programlama | %30 | %30 | %40 |
| Görsel Programlama | %30 | %30 | %40 |
| Veri Tabanı | %35 | %25 | %40 |

### Hesaplama Formülü

```
Gerekli Final = (Hedef Not - Proje × ProjeOran - Vize × VizeOran) / FinalOran
```

Örnek (NTP): Vize 50, Proje 70, Hedef 60 → `(60 - 70×0.30 - 50×0.30) / 0.40 = 60.00`

> Not: PostgreSQL host portu varsayılan olarak `5433` kullanılır (5432 meşgulse). `docker-compose.yml` içinden değiştirilebilir.

## Ekran Görüntüleri

> Ana Sayfa
> ![Ana Sayfa](./docs/screenshots/home.png)

> Sonuç Kartı
> ![Sonuç](./docs/screenshots/result.png)

> Admin Dashboard
> ![Admin](./docs/screenshots/admin.png)

## Docker ile Çalıştırma (Önerilen)

```bash
# Repoyu klonla
git clone https://github.com/mwerrtt/s-navHesap.git
cd s-navHesap

# Tek komutla ayağa kaldır
docker compose up --build
```

Uygulama: http://localhost:3000

> Migration ve seed işlemleri uygulama başlarken otomatik çalışır.

## Manuel Kurulum

### Gereksinimler

- Node.js 20+
- PostgreSQL 16+
- npm

### Adımlar

```bash
# Repoyu klonla
git clone https://github.com/mwerrtt/s-navHesap.git
cd s-navHesap

# Bağımlılıkları yükle
npm install

# Ortam değişkenlerini ayarla
cp .env.example .env

# PostgreSQL'i başlat (Docker ile)
docker compose up postgres -d

# Migration
npm run db:migrate:deploy

# Seed
npm run db:seed

# Geliştirme sunucusu
npm run dev
```

## Veritabanı Komutları

```bash
# Prisma client oluştur
npm run db:generate

# Migration oluştur (geliştirme)
npm run db:migrate

# Migration uygula (production)
npm run db:migrate:deploy

# Seed verilerini yükle
npm run db:seed
```

## Admin Giriş Bilgileri

| Alan | Değer |
|------|-------|
| URL | http://localhost:3000/admin/login |
| E-posta | admin@sinavhesap.local |
| Şifre | Admin123! |

## Sayfalar

| Sayfa | Açıklama |
|-------|----------|
| `/` | Ana hesaplama sayfası |
| `/about` | Uygulama hakkında |
| `/admin/login` | Admin girişi |
| `/admin` | Dashboard |
| `/admin/courses` | Ders yönetimi (CRUD) |
| `/admin/calculations` | Hesaplama geçmişi |

## Proje Yapısı

```
src/
├── app/
│   ├── page.tsx              # Ana sayfa
│   ├── about/                # Hakkında
│   ├── admin/
│   │   ├── login/            # Admin giriş
│   │   └── (panel)/          # Admin panel sayfaları
│   └── api/                  # API routes
├── components/
│   ├── ui/                   # Temel UI bileşenleri
│   ├── layout/               # Header, Footer
│   ├── calculator/           # Hesaplama formu
│   └── admin/                # Admin bileşenleri
├── lib/
│   ├── prisma.ts             # Prisma client
│   ├── auth.ts               # Oturum yönetimi
│   ├── grade-calculator.ts   # Not hesaplama mantığı
│   └── validations.ts        # Zod şemaları
└── styles/
    └── globals.css           # Global stiller

prisma/
├── schema.prisma             # Veritabanı şeması
├── seed.ts                   # Seed verileri
└── migrations/               # Migration dosyaları
```

## GitHub'a Push

```bash
git init
git remote add origin https://github.com/mwerrtt/s-navHesap.git
git add .
git commit -m "Initial full-stack exam grade calculator app"
git branch -M main
git push -u origin main
```

## Lisans

Bu proje eğitim amaçlı geliştirilmiştir.
