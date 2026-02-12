import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, X, Download } from 'lucide-react';

// WordPress REST API URL
const WORDPRESS_API = 'https://your-wordpress-site.com/wp-json/hsr/v1/gallery';

// Demo fotoğraflar - WordPress kurulana kadar
const demoImages = [
  {
    id: 1,
    title: 'Halı Saha Genel Görünüm',
    image_url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200',
    thumbnail_url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400'
  },
  {
    id: 2,
    title: 'Gece Aydınlatması',
    image_url: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=1200',
    thumbnail_url: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400'
  },
  {
    id: 3,
    title: 'Maç Anı',
    image_url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=1200',
    thumbnail_url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=400'
  },
  {
    id: 4,
    title: 'Saha Detay',
    image_url: 'https://images.unsplash.com/photo-1556817411-31f299e630c2?w=1200',
    thumbnail_url: 'https://images.unsplash.com/photo-1556817411-31f299e630c2?w=400'
  },
  {
    id: 5,
    title: 'Tribün Görünümü',
    image_url: 'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=1200',
    thumbnail_url: 'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=400'
  },
  {
    id: 6,
    title: 'Soyunma Odası',
    image_url: 'https://images.unsplash.com/photo-1526491109672-74740652b963?w=1200',
    thumbnail_url: 'https://images.unsplash.com/photo-1526491109672-74740652b963?w=400'
  }
];

const GalleryPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [useDemo, setUseDemo] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await axios.get(WORDPRESS_API);
      if (response.data && response.data.length > 0) {
        setImages(response.data);
        setUseDemo(false);
      } else {
        setImages(demoImages);
      }
    } catch (error) {
      console.log('WordPress API kullanılamıyor, demo fotoğraflar gösteriliyor');
      setImages(demoImages);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = async (imageUrl, imageName) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = imageName || 'halisaha-foto.jpg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('İndirme hatası:', error);
      alert('Fotoğraf indirilemedi');
    }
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
              <h1 className="text-2xl font-bold text-slate-900">Galeri</h1>
            </div>
            <button
              onClick={onLogout}
              className="text-slate-600 hover:text-red-600 font-medium hover:bg-red-50 rounded-lg px-4 py-2 transition-colors"
            >
              Çıkış
            </button>
          </div>
        </div>
      </header>

      {/* Gallery Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {useDemo && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-8">
            <p className="text-blue-800 text-sm">
              ℹ️ Demo fotoğraflar gösteriliyor. WordPress kurulumundan sonra kendi fotoğraflarınız görünecek.
            </p>
          </div>
        )}
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Fotoğraflar yükleniyor...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image) => (
              <div
                key={image.id}
                data-testid={`gallery-item-${image.id}`}
                className="relative group overflow-hidden rounded-2xl aspect-square bg-slate-200"
              >
                <img
                  src={image.thumbnail_url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {image.title && (
                      <h3 className="text-white font-semibold text-lg mb-2">{image.title}</h3>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadImage(image.image_url, image.title);
                      }}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      İndir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            data-testid="close-lightbox"
            className="absolute top-4 right-4 text-white hover:text-emerald-400 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <button
            className="absolute top-4 left-4 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            onClick={() => downloadImage(selectedImage.image_url, selectedImage.title)}
          >
            <Download className="w-5 h-5" />
            İndir
          </button>
          <div className="max-w-5xl max-h-[90vh] flex flex-col items-center">
            {selectedImage.title && (
              <h2 className="text-white text-2xl font-bold mb-4">{selectedImage.title}</h2>
            )}
            <img
              src={selectedImage.image_url}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;