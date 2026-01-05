# Projeyi Çalıştırma Rehberi

## Yöntem 1: Docker ile (Önerilen - En Kolay)

### Adım 1: .env dosyası oluştur

```bash
cat > .env << 'ENVEOF'
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/node_mongo_redis_test
REDIS_URI=redis://localhost:6379
JWT_SECRET=benim-super-gizli-jwt-anahtari-bunu-degistir
JWT_EXPIRES_IN=24h
ENVEOF
```

### Adım 2: Docker Compose ile başlat

```bash
docker compose up -d
```

### Adım 3: Logları kontrol et

```bash
docker compose logs -f api
```

### Adım 4: Test et

```bash
curl http://localhost:3000/check
```

### Durdurma

```bash
docker compose down
```

---

## Yöntem 2: Yerel Olarak (MongoDB ve Redis'in yüklü olması gerekir)

### Adım 1: Bağımlılıkları yükle

```bash
npm install
```

### Adım 2: MongoDB ve Redis'i başlat

- MongoDB: `mongod` (veya servis olarak başlat)
- Redis: `redis-server` (veya servis olarak başlat)

### Adım 3: .env dosyasını oluştur (yukarıdaki gibi)

### Adım 4: Sunucuyu başlat

```bash
# Production modu
npm start

# Development modu (otomatik yeniden başlatma)
npm run dev
```

---

## API Test Örnekleri

### 1. Kullanıcı Kaydı

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123456",
    "name": "Test User"
  }'
```

### 2. Giriş Yap

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123456"
  }'
```

### 3. Profil Bilgilerini Getir (TOKEN'ı yukarıdaki response'dan al)

```bash
curl -X GET http://localhost:3000/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 4. Profil Güncelle

```bash
curl -X PUT http://localhost:3000/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name"
  }'
```

### 5. Çıkış Yap

```bash
curl -X POST http://localhost:3000/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
