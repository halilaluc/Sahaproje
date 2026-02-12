import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Users, Shield } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1759210720456-c9814f721479?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMGZpZWxkJTIwbmlnaHQlMjBhcnRpZmljaWFsJTIwdHVyZiUyMHNvY2NlciUyMHBsYXllcnN8ZW58MHx8fHwxNzcwODc3NzI0fDA&ixlib=rb-4.1.0&q=85')`,
          }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.9))' }}></div>
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-center mb-6" style={{ letterSpacing: '-0.02em' }}>
            Halı Saha Randevunuzu
            <br />
            <span className="text-emerald-400">Hemen Alın</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 text-center mb-8 max-w-2xl">
            Modern ve hızlı randevu sistemiyle halı saha rezervasyonunuzu kolayca yapın. İstediğiniz tarih ve saati seçin, oynayın!
          </p>
          <button
            data-testid="hero-booking-button"
            onClick={() => navigate('/auth')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 text-lg"
          >
            Randevu Al
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-16">
            Neden Bizi Seçmelisiniz?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Calendar className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Kolay Rezervasyon</h3>
              <p className="text-slate-600">
                İstediğiniz tarih ve saati seçerek anında randevu alın. Karmaşık süreçler yok!
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">7/24 Erişim</h3>
              <p className="text-slate-600">
                İstediğiniz zaman, istediğiniz yerden randevu alabilirsiniz.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Kullanıcı Dostu</h3>
              <p className="text-slate-600">
                Modern ve sade arayüz ile kolayca randevularınızı yönetin.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Güvenli</h3>
              <p className="text-slate-600">
                Bilgileriniz güvende. Güvenli giriş sistemi ile koruma altındasınız.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Hemen Başlayın!
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Hesap oluşturun ve ilk randevunuzu dakikalar içinde alın.
          </p>
          <button
            data-testid="cta-booking-button"
            onClick={() => navigate('/auth')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 text-lg"
          >
            Ücretsiz Kayıt Ol
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 Halı Saha Randevu. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;