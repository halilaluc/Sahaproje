import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, SegmentedButtons } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import api from '../config/api';

const AuthScreen = ({ navigation }) => {
  const { login } = useContext(AuthContext);
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const [registerForm, setRegisterForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', loginForm);
      const { access_token, user } = response.data;
      await login(access_token, user);
      navigation.navigate('Dashboard');
    } catch (error) {
      alert(error.response?.data?.detail || 'Giriş başarısız');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', registerForm);
      const { access_token, user } = response.data;
      await login(access_token, user);
      navigation.navigate('Dashboard');
    } catch (error) {
      alert(error.response?.data?.detail || 'Kayıt başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.title}>
            {mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
          </Text>

          <SegmentedButtons
            value={mode}
            onValueChange={setMode}
            buttons={[
              { value: 'login', label: 'Giriş Yap' },
              { value: 'register', label: 'Kayıt Ol' },
            ]}
            style={styles.segmented}
          />

          {mode === 'login' ? (
            <View style={styles.form}>
              <TextInput
                label="E-posta"
                value={loginForm.email}
                onChangeText={(text) => setLoginForm({ ...loginForm, email: text })}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
              <TextInput
                label="Şifre"
                value={loginForm.password}
                onChangeText={(text) => setLoginForm({ ...loginForm, password: text })}
                mode="outlined"
                secureTextEntry={!showPassword}
                right={<TextInput.Icon icon={showPassword ? 'eye-off' : 'eye'} onPress={() => setShowPassword(!showPassword)} />}
                style={styles.input}
              />
              <Button
                mode="contained"
                onPress={handleLogin}
                loading={loading}
                disabled={loading}
                style={styles.submitButton}
                labelStyle={styles.submitButtonText}
              >
                Giriş Yap
              </Button>
            </View>
          ) : (
            <View style={styles.form}>
              <View style={styles.row}>
                <TextInput
                  label="Ad"
                  value={registerForm.first_name}
                  onChangeText={(text) => setRegisterForm({ ...registerForm, first_name: text })}
                  mode="outlined"
                  style={[styles.input, styles.halfInput]}
                />
                <TextInput
                  label="Soyad"
                  value={registerForm.last_name}
                  onChangeText={(text) => setRegisterForm({ ...registerForm, last_name: text })}
                  mode="outlined"
                  style={[styles.input, styles.halfInput]}
                />
              </View>
              <TextInput
                label="E-posta"
                value={registerForm.email}
                onChangeText={(text) => setRegisterForm({ ...registerForm, email: text })}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
              <TextInput
                label="Telefon"
                value={registerForm.phone}
                onChangeText={(text) => setRegisterForm({ ...registerForm, phone: text })}
                mode="outlined"
                keyboardType="phone-pad"
                style={styles.input}
              />
              <TextInput
                label="Şifre"
                value={registerForm.password}
                onChangeText={(text) => setRegisterForm({ ...registerForm, password: text })}
                mode="outlined"
                secureTextEntry={!showPassword}
                right={<TextInput.Icon icon={showPassword ? 'eye-off' : 'eye'} onPress={() => setShowPassword(!showPassword)} />}
                style={styles.input}
              />
              <Button
                mode="contained"
                onPress={handleRegister}
                loading={loading}
                disabled={loading}
                style={styles.submitButton}
                labelStyle={styles.submitButtonText}
              >
                Kayıt Ol
              </Button>
            </View>
          )}

          <Button
            mode="text"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            Ana Sayfaya Dön
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 24,
    textAlign: 'center',
  },
  segmented: {
    marginBottom: 24,
  },
  form: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    marginBottom: 16,
  },
  halfInput: {
    flex: 1,
  },
  submitButton: {
    marginTop: 8,
    paddingVertical: 8,
    borderRadius: 25,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    marginTop: 8,
  },
});

export default AuthScreen;