import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Modal, Dimensions, RefreshControl } from 'react-native';
import { Appbar, Text } from 'react-native-paper';
import axios from 'axios';

const { width } = Dimensions.get('window');

// WordPress REST API URL - değiştirin!
const WORDPRESS_API = 'https://your-wordpress-site.com/wp-json/hsr/v1/gallery';

const GalleryScreen = ({ navigation }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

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
        {loading ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Fotoğraflar yükleniyor...</Text>
          </View>
        ) : images.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📷</Text>
            <Text style={styles.emptyTitle}>Henüz fotoğraf eklenmemiş</Text>
            <Text style={styles.emptyText}>Yakında eklenecek!</Text>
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
              {selectedImage.description && (
                <Text style={styles.lightboxDescription} numberOfLines={3}>
                  {selectedImage.description}
                </Text>
              )}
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
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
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
  lightboxDescription: {
    color: '#E2E8F0',
    fontSize: 14,
    marginTop: 16,
    textAlign: 'center',
  },
});

export default GalleryScreen;
