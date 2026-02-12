import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, X } from 'lucide-react';

// WordPress REST API URL - değiştirin!
const WORDPRESS_API = 'https://your-wordpress-site.com/wp-json/hsr/v1/gallery';

const GalleryPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await axios.get(WORDPRESS_API);
      setImages(response.data);
    } catch (error) {
      console.error('Gallery fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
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
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Fotoğraflar yükleniyor...</p>
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
            <p className="text-xl font-bold text-slate-900 mb-2">Henüz fotoğraf eklenmemiş</p>
            <p className="text-slate-600">Yakında eklenecek!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image) => (
              <div
                key={image.id}
                data-testid={`gallery-item-${image.id}`}
                className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square"
                onClick={() => openLightbox(image)}
              >
                <img
                  src={image.thumbnail_url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {image.title && (
                      <h3 className="text-white font-semibold text-lg">{image.title}</h3>
                    )}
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
          onClick={closeLightbox}
        >
          <button
            data-testid="close-lightbox"
            className="absolute top-4 right-4 text-white hover:text-emerald-400 transition-colors"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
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
