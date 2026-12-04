<div align="center">

<img src="assets/banner.svg" alt="SınavHesap — Know your target. Plan your final." width="100%" />

![Next.js](https://img.shields.io/badge/Next.js-15-111111?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-8B5CF6?style=flat-square&logo=prisma&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)

**Know what you need to score before your final exam.**

[Overview](#overview) · [Calculation](#calculation) · [Getting started](#getting-started) · [Architecture](#architecture) · [Türkçe](#türkçe)

</div>

## Overview

SınavHesap is a full-stack exam grade calculator designed for Computer Programming students at İzmir University of Economics. Enter a midterm score, a project score and a target grade, and calculate the final exam score needed based on the selected course's assessment weights.

The application interface is in Turkish. Its admin area manages courses and displays recorded calculation history.

## Features

<img src="assets/features.svg" alt="Weighted calculation, result classification, course management and calculation history" width="100%" />

- Weighted final score calculation with two-decimal rounding.
- Result classification: feasible, already safe, or impossible to reach.
- Configurable course assessment weights and active course selection.
- Server-side input validation with Zod (scores from 0 to 100; weights totaling 100%).
- Admin authentication using JWT sessions and bcrypt password hashing.
- Persistent course and calculation records using Prisma and PostgreSQL.
- Local Docker Compose configuration with migrations and seed data.

## Calculation

The required final score is calculated using fractional weights:

```text
Required final = (target − project × project weight − midterm × midterm weight)
                 / final weight
```

### Default seeded courses

| Course | Project | Midterm | Final |
| --- | ---: | ---: | ---: |
| Object-Oriented Programming | 30% | 30% | 40% |
| Visual Programming | 30% | 30% | 40% |
| Database | 35% | 25% | 40% |

### Example

For a midterm score of 50, project score of 70 and target grade of 60, with weights of 30%, 30% and 40%:

`(60 − 50 × 0.30 − 70 × 0.30) / 0.40 = 60.00`

| Status | Meaning |
| --- | --- |
| `ALREADY_SAFE` | Required score ≤ 0 |
| `CAN_PASS` | Required score > 0 and ≤ 100 |
| `IMPOSSIBLE` | Required score > 100 |

> [!NOTE]
> This is an independent educational calculator, not an official university grade system. Confirm current course weights, minimum final exam requirements, rounding and other passing rules with your instructor. The current implementation assumes a positive final weight; zero-weight courses need additional validation before use.

## Getting started

### Option 1 — Docker Compose (local development)

```bash
git clone https://github.com/mwerrtt/s-navHesap.git
cd s-navHesap
docker compose up --build
```

Open <http://localhost:3000>. The app entrypoint applies migrations and seeds initial records.

### Option 2 — Local development

Requirements: Node.js 20+, npm, PostgreSQL 16 (or Docker for the database).

```bash
git clone https://github.com/mwerrtt/s-navHesap.git
cd s-navHesap
npm ci
cp .env.example .env
docker compose up -d postgres
```

When using the Compose database from your host, set the port in `.env`'s `DATABASE_URL` to **5433**, not 5432. For a separately installed database, use its actual connection details. Replace `JWT_SECRET` with a strong random value.

```bash
npm run db:migrate:deploy
npm run db:seed
npm run dev
```

Open <http://localhost:3000>.

### Admin area and security

The admin login is at `/admin/login`. The seed script (`prisma/seed.ts`) creates a known local demo account. Use it only in a disposable local environment.

> [!WARNING]
> Do not expose the default Compose configuration to the public internet. Replace the hard-coded seed password, existing seeded account credentials, database credentials and JWT secret before deployment. The seed script does not reset an existing user's password. Calculation records are stored in the database; avoid entering sensitive data. Review authentication, authorization and deployment security before public use.

## Architecture

```mermaid
flowchart LR
    U[Student interface] --> A[Next.js API routes]
    D[Admin interface] --> H[JWT authentication]
    H --> A
    A --> V[Zod validation]
    V --> G[Grade calculator]
    V --> P[Prisma ORM]
    G --> P
    P --> DB[(PostgreSQL)]
```

| Layer | Technology |
| --- | --- |
| Web framework | Next.js 15 / React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Database | PostgreSQL 16 / Prisma 6 |
| Validation | Zod |
| Authentication | jose / bcryptjs |
| Local orchestration | Docker Compose |

### Pages and API

| Route | Purpose |
| --- | --- |
| `/` | Grade calculator |
| `/about` | Project information |
| `/admin/login` | Admin sign-in |
| `/admin` | Admin dashboard |
| `/admin/courses` | Course management |
| `/admin/calculations` | Calculation history |
| `GET /api/courses` | Active courses |
| `POST /api/calculate` | Calculate and save a result |
| `/api/admin/*` | Admin course and calculation endpoints |
| `/api/auth/login`, `/api/auth/logout` | Authentication endpoints |

### Repository structure

```text
s-navHesap/
├── src/
│   ├── app/                 # Pages, admin panel and API routes
│   ├── components/          # Calculator, admin and UI components
│   ├── lib/                 # Calculation, validation and authentication
│   └── styles/              # Global styling
├── prisma/                  # Schema, migrations and seed data
├── assets/                  # README illustrations
├── docker-compose.yml
├── Dockerfile
└── README.md
```

## Development

```bash
npm run build
npm run db:generate
npm run db:migrate
npm run db:migrate:deploy
npm run db:seed
```

The repository currently does not include a dedicated automated test suite. The graphics in this README are illustrations, not application screenshots. The setup and implementation are documented from the source code; no runtime verification or production deployment is claimed.

---

## Türkçe

**Finalden kaç alman gerektiğini sınavdan önce öğren.**

SınavHesap, İzmir Ekonomi Üniversitesi Bilgisayar Programcılığı öğrencileri için geliştirilmiş eğitim amaçlı bir not hesaplama uygulamasıdır. Vize, proje ve hedef notunu kullanarak seçilen dersin değerlendirme ağırlıklarına göre gereken final puanını hesaplar. Yönetim panelinden dersler ve değerlendirme oranları düzenlenebilir; hesaplama geçmişi PostgreSQL'de saklanır.

Yerelde çalıştırmak için Docker Compose kurulu olduğunda `docker compose up --build` komutunu kullan. Uygulama `http://localhost:3000` adresinde açılır. Manuel kurulumda Docker veritabanı için `.env` dosyasında 5433 portunu kullan. Varsayılan demo hesabı ve sırlar yalnızca yerel geliştirme içindir; canlı ortamda kullanılmamalıdır.

Sonuçlar resmî geçme garantisi değildir. Güncel ders ağırlıklarını, final alt sınırını ve üniversitenin değerlendirme kurallarını ayrıca doğrula.

---

<div align="center">

Developed by [mwerrtt](https://github.com/mwerrtt) · Educational project

</div>
