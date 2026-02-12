import React from 'react';
import { View, StyleSheet, ImageBackground, ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

const LandingScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1759210720456-c9814f721479?w=800' }}
        style={styles.hero}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.heroContent}>
            <Text style={styles.title}>Halı Saha{"\n"}Randevunuzu</Text>
            <Text style={styles.titleAccent}>Hemen Alın</Text>
            <Text style={styles.subtitle}>
              Modern ve hızlı randevu sistemiyle halı saha rezervasyonunuzu kolayca yapın.
            </Text>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('Auth')}
              style={styles.ctaButton}
              labelStyle={styles.ctaButtonText}
            >
              Randevu Al
            </Button>
          </View>
        </View>
      </ImageBackground>

      <ScrollView style={styles.features}>
        <Text style={styles.featuresTitle}>Neden Bizi Seçmelisiniz?</Text>
        
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>📅</Text>
          <Text style={styles.featureTitle}>Kolay Rezervasyon</Text>
          <Text style={styles.featureText}>
            İstediğiniz tarih ve saati seçerek anında randevu alın.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🕐</Text>
          <Text style={styles.featureTitle}>7/24 Erişim</Text>
          <Text style={styles.featureText}>
            İstediğiniz zaman, istediğiniz yerden randevu alabilirsiniz.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>📱</Text>
          <Text style={styles.featureTitle}>Mobil Uyumlu</Text>
          <Text style={styles.featureText}>
            Telefonunuzdan kolayca randevularınızı yönetin.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  hero: {
    height: 400,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
  },
  titleAccent: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#10B981',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#E2E8F0',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  ctaButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 25,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  features: {
    padding: 20,
  },
  featuresTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
    textAlign: 'center',
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
  },
});

export default LandingScreen;