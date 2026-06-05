#!/bin/sh
set -e

echo "Veritabanı migration'ları uygulanıyor..."
npx prisma migrate deploy

echo "Seed verileri yükleniyor..."
npx prisma db seed

echo "Uygulama başlatılıyor..."
exec node server.js
