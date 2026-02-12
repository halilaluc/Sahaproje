import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Modal, Dimensions, RefreshControl, Alert, Linking } from 'react-native';
import { Appbar, Text, Button } from 'react-native-paper';
import axios from 'axios';

const { width } = Dimensions.get('window');

// WordPress REST API URL - değiştirin!
const WORDPRESS_API = 'https://your-wordpress-site.com/wp-json/hsr/v1/gallery';

// Demo fotoğraflar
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

const GalleryScreen = ({ navigation }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);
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
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchGallery();
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxVisible(true);
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    setSelectedImage(null);
  };

  const downloadImage = (imageUrl) => {
    Alert.alert(
      'Fotoğrafı İndir',
      'Fotoğraf tarayıcınızda açılacak. Uzun basarak kaydedebilirsiniz.',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Aç', onPress: () => Linking.openURL(imageUrl) }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Galeri" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {useDemo && (
          <View style={styles.demoNotice}>
            <Text style={styles.demoText}>
              ℹ️ Demo fotoğraflar gösteriliyor. WordPress kurulumundan sonra kendi fotoğraflarınız görünecek.
            </Text>
          </View>
        )}

        {loading ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Fotoğraflar yükleniyor...</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {images.map((image) => (
              <TouchableOpacity
                key={image.id}
                style={styles.gridItem}
                onPress={() => openLightbox(image)}
                activeOpacity={0.8}
              >
                <Image
                  source={{ uri: image.thumbnail_url }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
                {image.title && (
                  <View style={styles.overlay}>
                    <Text style={styles.imageTitle} numberOfLines={2}>
                      {image.title}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Lightbox Modal */}
      <Modal
        visible={lightboxVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeLightbox}
      >
        <View style={styles.lightbox}>
          <TouchableOpacity
            style={styles.lightboxClose}
            onPress={closeLightbox}
            activeOpacity={0.8}
          >
            <Text style={styles.lightboxCloseText}>✕</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => downloadImage(selectedImage?.image_url)}
            activeOpacity={0.8}
          >
            <Text style={styles.downloadButtonText}>⬇ İndir</Text>
          </TouchableOpacity>
          
          {selectedImage && (
            <View style={styles.lightboxContent}>
              {selectedImage.title && (
                <Text style={styles.lightboxTitle}>{selectedImage.title}</Text>
              )}
              <Image
                source={{ uri: selectedImage.image_url }}
                style={styles.lightboxImage}
                resizeMode="contain"
              />
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    elevation: 4,
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  demoNotice: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  demoText: {
    fontSize: 13,
    color: '#1E40AF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: (width - 44) / 2,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 8,
  },
  imageTitle: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  lightbox: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightboxClose: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
    padding: 10,
  },
  lightboxCloseText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  downloadButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  downloadButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  lightboxContent: {
    width: '90%',
    alignItems: 'center',
  },
  lightboxTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  lightboxImage: {
    width: '100%',
    height: '70%',
    borderRadius: 8,
  },
});

export default GalleryScreen;

export default GalleryScreen;
