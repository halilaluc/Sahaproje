import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Modal, RefreshControl } from 'react-native';
import { Appbar, Text, Card } from 'react-native-paper';

const LiveCameraScreen = ({ navigation }) => {
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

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

  const openCamera = (camera) => {
    setSelectedCamera(camera);
    setModalVisible(true);
  };

  const closeCamera = () => {
    setModalVisible(false);
    setSelectedCamera(null);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Canlı Kameralar" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        {/* Info Banner */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <View style={styles.infoContent}>
              <Text style={styles.infoIcon}>📹</Text>
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>4 Adet UNV Marka Güvenlik Kamerası</Text>
                <Text style={styles.infoDescription}>
                  Halı sahamızı 7/24 izleyebilir, güvenlik ve konforunuz için anlık görüntülere ulaşabilirsiniz.
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Camera Grid */}
        <View style={styles.grid}>
          {cameras.map((camera) => (
            <Card key={camera.id} style={styles.cameraCard}>
              <TouchableOpacity
                onPress={() => openCamera(camera)}
                activeOpacity={0.8}
              >
                <View style={styles.cameraContainer}>
                  <Image
                    source={{ uri: camera.thumbnail }}
                    style={styles.cameraImage}
                    resizeMode="cover"
                  />
                  <View style={styles.cameraOverlay}>
                    <View style={styles.liveIndicator}>
                      <View style={styles.liveDot} />
                      <Text style={styles.liveText}>CANLI</Text>
                    </View>
                    <View style={styles.watchButton}>
                      <Text style={styles.watchButtonText}>İzle</Text>
                    </View>
                  </View>
                </View>
                <Card.Content>
                  <Text style={styles.cameraName}>{camera.name}</Text>
                  <View style={styles.statusRow}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Aktif</Text>
                  </View>
                </Card.Content>
              </TouchableOpacity>
            </Card>
          ))}
        </View>

        {/* Camera Locations */}
        <Card style={styles.locationsCard}>
          <Card.Content>
            <Text style={styles.locationsTitle}>📍 Kamera Konumları:</Text>
            <Text style={styles.locationItem}>• Kamera 1: Ana saha - Maç alanı tam görünüm</Text>
            <Text style={styles.locationItem}>• Kamera 2: Tribün - Seyirci alanı</Text>
            <Text style={styles.locationItem}>• Kamera 3: Giriş - Tesis girişi</Text>
            <Text style={styles.locationItem}>• Kamera 4: Otopark - Araç park alanı</Text>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Full Screen Camera Modal */}
      <Modal
        visible={modalVisible}
        transparent={false}
        animationType="slide"
        onRequestClose={closeCamera}
      >
        <View style={styles.modalContainer}>
          <Appbar.Header style={styles.modalHeader}>
            <Appbar.BackAction onPress={closeCamera} color="white" />
            <Appbar.Content 
              title={selectedCamera?.name || 'Canlı Kamera'} 
              titleStyle={styles.modalTitle}
            />
          </Appbar.Header>
          <View style={styles.cameraStreamContainer}>
            {/* Gerçek kamera stream için WebView veya Image component kullanın */}
            {/* <WebView source={{ uri: selectedCamera?.url }} /> */}
            <View style={styles.streamPlaceholder}>
              <Text style={styles.placeholderIcon}>📹</Text>
              <Text style={styles.placeholderTitle}>Canlı Yayın</Text>
              <Text style={styles.placeholderUrl}>URL: {selectedCamera?.url}</Text>
              <Text style={styles.placeholderHint}>
                Gerçek kamera stream'i için URL'i güncelleyin
              </Text>
            </View>
          </View>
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
  infoCard: {
    marginBottom: 20,
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    borderWidth: 1,
  },
  infoContent: {
    flexDirection: 'row',
    gap: 12,
  },
  infoIcon: {
    fontSize: 32,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  cameraCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
  },
  cameraContainer: {
    position: 'relative',
    aspectRatio: 16/9,
    backgroundColor: '#0F172A',
  },
  cameraImage: {
    width: '100%',
    height: '100%',
    opacity: 0.5,
  },
  cameraOverlay: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 12,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'white',
    marginRight: 4,
  },
  liveText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  watchButton: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  watchButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cameraName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#64748B',
  },
  locationsCard: {
    marginBottom: 20,
    backgroundColor: '#F1F5F9',
  },
  locationsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
  locationItem: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  modalHeader: {
    backgroundColor: '#0F172A',
  },
  modalTitle: {
    color: 'white',
    fontWeight: 'bold',
  },
  cameraStreamContainer: {
    flex: 1,
  },
  streamPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  placeholderIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  placeholderUrl: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 16,
  },
  placeholderHint: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },
});

export default LiveCameraScreen;