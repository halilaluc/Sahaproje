import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserCircle, LogOut, Download, Camera } from 'lucide-react';

const LiveCameraPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [selectedCamera, setSelectedCamera] = useState(null);

  // UNV Kamera URL'leri - kendi kamera URL'lerinizle değiştirin
  const cameras = [
    {
      id: 1,
      name: 'Kamera 1 - Ana Saha',
      url: 'http://your-camera-1-ip:port/stream',
      thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400'
    },
    {
      id: 2,
      name: 'Kamera 2 - Tribün',
      url: 'http://your-camera-2-ip:port/stream',
      thumbnail: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400'
    },
    {
      id: 3,
      name: 'Kamera 3 - Giriş',
      url: 'http://your-camera-3-ip:port/stream',
      thumbnail: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=400'
    },
    {
      id: 4,
      name: 'Kamera 4 - Otopark',
      url: 'http://your-camera-4-ip:port/stream',
      thumbnail: 'https://images.unsplash.com/photo-1556817411-31f299e630c2?w=400'
    }
  ];

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                data-testid="back-button"
                onClick={() => navigate('/dashboard')}
                className="text-slate-600 hover:text-emerald-600 font-medium hover:bg-emerald-50 rounded-lg p-2 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <Camera className="w-6 h-6 text-emerald-600" />
                <h1 className="text-2xl font-bold text-slate-900">Canlı Kameralar</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-700">
                <UserCircle className="w-5 h-5" />
                <span className="font-medium">{user.first_name} {user.last_name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-slate-600 hover:text-red-600 font-medium hover:bg-red-50 rounded-lg px-4 py-2 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Çıkış
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <Camera className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-bold text-blue-900 mb-2">4 Adet UNV Marka Güvenlik Kamerası</h3>
              <p className="text-blue-700 text-sm">
                Halı sahamızı 7/24 izleyebilir, güvenlik ve konforunuz için anlık görüntülere ulaşabilirsiniz.
              </p>
            </div>
          </div>
        </div>

        {/* Camera Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {cameras.map((camera) => (
            <div
              key={camera.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative aspect-video bg-slate-900">
                {/* Placeholder - Gerçek kamera stream'i için iframe veya video tag kullanın */}
                <img
                  src={camera.thumbnail}
                  alt={camera.name}
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mb-3 mx-auto animate-pulse">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-white font-semibold text-lg mb-2">CANLI YAYIN</p>
                    <button
                      onClick={() => setSelectedCamera(camera)}
                      className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold hover:bg-emerald-500 hover:text-white transition-colors"
                    >
                      İzle
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-slate-900">{camera.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-slate-600">Aktif</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="bg-slate-100 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">📌 Kamera Konumları:</h3>
          <ul className="space-y-2 text-slate-700">
            <li>• <strong>Kamera 1:</strong> Ana saha - Maç alanı tam görünüm</li>
            <li>• <strong>Kamera 2:</strong> Tribün - Seyirci alanı</li>
            <li>• <strong>Kamera 3:</strong> Giriş - Tesis girişi</li>
            <li>• <strong>Kamera 4:</strong> Otopark - Araç park alanı</li>
          </ul>
        </div>
      </main>

      {/* Full Screen Camera Modal */}
      {selectedCamera && (
        <div className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4">
          <button
            data-testid="close-camera"
            className="absolute top-4 right-4 text-white hover:text-emerald-400 transition-colors z-10"
            onClick={() => setSelectedCamera(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="w-full max-w-6xl">
            <h2 className="text-white text-2xl font-bold mb-4 text-center">{selectedCamera.name}</h2>
            <div className="bg-slate-900 rounded-lg overflow-hidden aspect-video">
              {/* Gerçek kamera stream için: */}
              {/* <iframe src={selectedCamera.url} className="w-full h-full" frameBorder="0" /> */}
              {/* veya */}
              {/* <img src={selectedCamera.url} className="w-full h-full object-contain" /> */}
              
              {/* Şu an için placeholder */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center text-white">
                  <Camera className="w-20 h-20 mx-auto mb-4 animate-pulse" />
                  <p className="text-xl font-bold mb-2">Canlı Yayın</p>
                  <p className="text-slate-400">URL: {selectedCamera.url}</p>
                  <p className="text-sm text-slate-500 mt-4">Gerçek kamera stream'i için URL'i güncelleyin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveCameraPage;