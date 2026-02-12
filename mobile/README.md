# Halı Saha Randevu - Mobil Uygulama

Halı Saha Randevu sisteminin React Native mobil uygulaması. iOS ve Android platformları için tek kod tabanı.

## 🚀 Özellikler

- ✅ Cross-platform (iOS + Android)
- ✅ Kullanıcı kayıt ve giriş
- ✅ Takvim ile tarih seçimi
- ✅ 7/24 saat dilimi seçimi
- ✅ Randevularımı görüntüleme
- ✅ Admin paneli
- ✅ Modern Material Design UI
- ✅ Türkçe arayüz
- ✅ Aynı backend API'yi kullanır

## 🛠️ Teknolojiler

- React Native (Expo)
- React Navigation
- React Native Paper (UI)
- Axios (API)
- AsyncStorage (Local Storage)
- date-fns (Tarih formatı)

## 📦 Kurulum

### Gereksinimler
- Node.js 16+
- npm veya yarn
- Expo Go app (test için)
- Android Studio veya Xcode (build için)

### 1. Bağımlılıkları Yükleyin
```bash
cd mobile
npm install
```

### 2. Backend URL'i Ayarlayın

`src/config/api.js` dosyasını açın ve API URL'i güncelleyin:

```javascript
const API_URL = 'https://your-backend-url.com/api';
```

### 3. Uygulamayı Çalıştırın

**Geliştirme Modu (Expo Go ile Test):**
```bash
npm start
```

QR kodu telefonunuzda Expo Go app ile tarayın.

**Android:**
```bash
npm run android
```

**iOS (sadece macOS):**
```bash
npm run ios
```

## 📱 Test Etme

### Expo Go ile Test (En Kolay)

1. Telefonunuza **Expo Go** uygulamasını indirin:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Terminalde `npm start` komutunu çalıştırın

3. QR kodu Expo Go ile tarayın

4. Uygulama telefonunuzda açılacak

### Emulator ile Test

**Android Emulator:**
```bash
# Android Studio'yu açın ve bir emulator başlatın
npm run android
```

**iOS Simulator (sadece macOS):**
```bash
npm run ios
```

## 🏗️ Production Build

### Android APK Oluşturma

```bash
# EAS Build ile (Önerilen)
npm install -g eas-cli
eas build -p android

# Veya yerel build
cd android
./gradlew assembleRelease
```

### iOS Build (macOS gerekli)

```bash
eas build -p ios
```

## 🔑 Backend Bağlantısı

Bu mobil uygulama, web sitesiyle aynı backend API'sini kullanır:

- **API Base URL:** Backend sunucunuzun URL'i
- **Endpoints:** Web sitesiyle aynı
- **Authentication:** JWT token
- **Database:** Aynı MongoDB

## 📂 Proje Yapısı

```
mobile/
├── App.js                 # Ana uygulama dosyası
├── app.json              # Expo konfigürasyonu
├── src/
│   ├── screens/          # Ekranlar
│   │   ├── LandingScreen.js
│   │   ├── AuthScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── BookingScreen.js
│   │   └── AdminScreen.js
│   ├── config/           # Konfigürasyon
│   │   └── api.js        # Axios API config
│   └── context/          # Context API
│       └── AuthContext.js
└── assets/              # Görseller ve ikonlar
```

## 🎨 Tasarım

- **Renkler:** Turf Green (#10B981), Night Sky (#0F172A)
- **UI Framework:** React Native Paper (Material Design)
- **Navigation:** React Navigation
- **Responsive:** Tüm ekran boyutlarına uyumlu

## 🔧 API Konfigürasyonu

`src/config/api.js` dosyasında backend URL'inizi ayarlayın:

```javascript
const API_URL = 'https://your-backend-url.com/api';
```

**Önemli:** Localhost kullanıyorsanız:
- Android emulator: `http://10.0.2.2:8001/api`
- iOS simulator: `http://localhost:8001/api`
- Fiziksel cihaz: Bilgisayarınızın IP adresi (örn: `http://192.168.1.100:8001/api`)

## 🐛 Sorun Giderme

### "Network request failed" hatası

- Backend URL'inin doğru olduğundan emin olun
- Backend sunucusunun çalıştığından emin olun
- Fiziksel cihazda test ediyorsanız, cihaz ve bilgisayar aynı WiFi'de olmalı

### Expo Go'da açılmıyor

- QR kodu doğru taradığınızdan emin olun
- Telefon ve bilgisayar aynı ağda olmalı
- `npm start -- --tunnel` komutunu deneyin

### Android build hatası

- `cd android && ./gradlew clean` çalıştırın
- Android Studio'da "Invalidate Caches / Restart" yapın

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'inizi push edin (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 Destek

Sorularınız için issue açabilirsiniz.