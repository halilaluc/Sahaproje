# Halı Saha Randevu Sistemi

Modern ve kullanıcı dostu halı saha randevu yönetim sistemi.

## 🚀 Özellikler

- ✅ Kullanıcı kayıt ve giriş sistemi (JWT Authentication)
- ✅ Takvim ile tarih seçimi
- ✅ 7/24 saat dilimi seçimi
- ✅ Dolu saatlerin otomatik engellenmesi
- ✅ Kullanıcı dashboard'u (yaklaşan ve geçmiş randevular)
- ✅ Admin paneli (tüm randevuları görüntüleme)
- ✅ E-posta bildirimleri (Resend API)
- ✅ Türkçe arayüz
- ✅ Modern ve minimal tasarım

## 🛠️ Teknolojiler

**Frontend:**
- React 19
- Tailwind CSS
- Shadcn/UI komponenleri
- React Router
- Axios
- date-fns (Türkçe tarih formatı)

**Backend:**
- FastAPI (Python)
- MongoDB (Motor async driver)
- JWT Authentication
- Resend (E-posta servisi)
- PassLib (Şifre hashleme)

## 📦 Kurulum

### Gereksinimler
- Node.js 16+
- Python 3.11+
- MongoDB

### 1. Repository'yi Klonlayın
```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Kurulumu
```bash
cd backend

# Virtual environment oluşturun
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Bağımlılıkları yükleyin
pip install -r requirements.txt

# .env dosyasını oluşturun
cp .env.example .env
```

**Backend .env dosyasını düzenleyin:**
```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="randevu_db"
CORS_ORIGINS="*"
RESEND_API_KEY="your_resend_api_key_here"
SENDER_EMAIL="onboarding@resend.dev"
JWT_SECRET="your-secret-key-here"
```

### 3. Frontend Kurulumu
```bash
cd frontend

# Bağımlılıkları yükleyin
yarn install

# .env dosyasını oluşturun
cp .env.example .env
```

**Frontend .env dosyasını düzenleyin:**
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### 4. Uygulamayı Çalıştırın

**Backend:**
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Frontend:**
```bash
cd frontend
yarn start
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## 🔑 Admin Hesabı Oluşturma

İlk admin hesabını oluşturmak için:

```python
# backend dizininde
python -c "
from passlib.context import CryptContext
import uuid
from datetime import datetime, timezone
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio
import os
from dotenv import load_dotenv

load_dotenv()
pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto')

async def create_admin():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    admin = {
        'id': str(uuid.uuid4()),
        'first_name': 'Admin',
        'last_name': 'User',
        'email': 'admin@example.com',
        'phone': '0555 000 00 00',
        'password': pwd_context.hash('admin123'),
        'role': 'admin',
        'created_at': datetime.now(timezone.utc).isoformat()
    }
    
    await db.users.insert_one(admin)
    print('Admin created: admin@example.com / admin123')
    client.close()

asyncio.run(create_admin())
"
```

## 📧 Resend API Key Alma

1. https://resend.com adresine gidin
2. Ücretsiz hesap oluşturun (3000 email/ay)
3. Dashboard → API Keys → "Create API Key"
4. API key'i kopyalayıp `.env` dosyasına ekleyin

## 🎨 Tasarım

Proje modern ve minimal tasarım prensiplerine göre tasarlanmıştır:
- **Renkler:** Turf Green (#10B981) ve Night Sky (#0F172A)
- **Tipografi:** Chivo (başlıklar), Inter (body)
- **Komponentler:** Shadcn/UI kütüphanesi

## 📱 Kullanım

1. **Kayıt Ol:** Ana sayfada "Randevu Al" butonuna tıklayın
2. **Giriş Yap:** E-posta ve şifrenizle giriş yapın
3. **Randevu Al:** Dashboard'dan "Yeni Randevu Al" butonuna tıklayın
4. **Tarih ve Saat Seç:** İstediğiniz tarihi takvimden, saati listeden seçin
5. **Onayla:** "Randevuyu Onayla" butonuna tıklayın
6. **E-posta Alın:** Randevu onay e-postası otomatik gönderilir

## 👨‍💼 Admin Paneli

Admin kullanıcıları:
- Tüm randevuları görüntüleyebilir
- Tarihe göre gruplu randevu listesi
- Kullanıcı bilgileri (ad, e-posta, telefon)
- Randevu silme yetkisi

## 🔐 Güvenlik

- JWT token tabanlı authentication
- Bcrypt ile şifre hashleme
- CORS koruması
- MongoDB ObjectId güvenliği
- Environment variable'lar ile API key koruması

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'inizi push edin (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 İletişim

Sorularınız için issue açabilirsiniz.
