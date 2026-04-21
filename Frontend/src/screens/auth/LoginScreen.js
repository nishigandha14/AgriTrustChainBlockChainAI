// ============================================================
// FILE: frontend/src/screens/auth/LoginScreen.js
// ROLE: Login screen — calls POST /api/auth/login
//       Saves token to AsyncStorage, routes by role
// ============================================================
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField    from '../../components/InputField';
import CustomButton  from '../../components/CustomButton';
import { login }     from '../../services/api';

export default function LoginScreen({ navigation }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Error', 'Please fill all fields'); return; }
    setLoading(true);
    try {
      const res  = await login(email, password);
      const { token, user } = res.data;
      // Save token + user for later use
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      // Route by role
      if (user.role === 'farmer') navigation.replace('FarmerHome');
      else                        navigation.replace('ConsumerHome');
    } catch (err) {
      Alert.alert('Login Failed', err.response?.data?.message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroIcon}>🌾</Text>
        <Text style={styles.heroTitle}>AgriTrustChain</Text>
        <Text style={styles.heroSub}>Blockchain + AI Supply Chain</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.heading}>Welcome back</Text>

        <InputField label="Email"    value={email}    onChangeText={setEmail}    placeholder="you@email.com" keyboardType="email-address" />
        <InputField label="Password" value={password} onChangeText={setPassword} placeholder="••••••" secureTextEntry />

        <CustomButton label="Login" onPress={handleLogin} loading={loading} icon="🔐" />

        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.link}>
          <Text style={styles.linkText}>Don't have an account? <Text style={styles.linkBold}>Register</Text></Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: '#1a3a2a', alignItems: 'center', paddingVertical: 44, paddingHorizontal: 20 },
  heroIcon:  { fontSize: 52, marginBottom: 10 },
  heroTitle: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 6 },
  heroSub:   { fontSize: 14, color: '#95d5b2' },
  form:      { padding: 24 },
  heading:   { fontSize: 22, fontWeight: '700', color: '#1a3a2a', marginBottom: 20 },
  link:      { marginTop: 8, alignItems: 'center' },
  linkText:  { fontSize: 13, color: '#666' },
  linkBold:  { color: '#2d6a4f', fontWeight: '700' },
});