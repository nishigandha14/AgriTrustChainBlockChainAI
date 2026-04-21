// ============================================================
// FILE: frontend/src/screens/auth/RegisterScreen.js
// ROLE: Register screen — calls POST /api/auth/register
// ============================================================
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField    from '../../components/InputField';
import CustomButton  from '../../components/CustomButton';
import { register }  from '../../services/api';

const ROLES = ['farmer', 'consumer', 'distributor'];

export default function RegisterScreen({ navigation }) {
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [role,     setRole]     = useState('farmer');
  const [loading,  setLoading]  = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) { Alert.alert('Error', 'All fields required'); return; }
    setLoading(true);
    try {
      const res = await register(name, email, password, role);
      const { token, user } = res.data;
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      if (user.role === 'farmer') navigation.replace('FarmerHome');
      else                        navigation.replace('ConsumerHome');
    } catch (err) {
      Alert.alert('Registration Failed', err.response?.data?.message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Account</Text>
      </View>

      <View style={styles.form}>
        <InputField label="Full Name" value={name}     onChangeText={setName}     placeholder="Ramesh Patil" />
        <InputField label="Email"     value={email}    onChangeText={setEmail}    placeholder="you@email.com" keyboardType="email-address" />
        <InputField label="Password"  value={password} onChangeText={setPassword} placeholder="Min 4 chars" secureTextEntry />

        <Text style={styles.roleLabel}>I AM A</Text>
        <View style={styles.roleRow}>
          {ROLES.map(r => (
            <TouchableOpacity key={r} style={[styles.roleBtn, role === r && styles.roleActive]} onPress={() => setRole(r)}>
              <Text style={[styles.roleText, role === r && styles.roleTextActive]}>
                {r === 'farmer' ? '🧑‍🌾' : r === 'consumer' ? '🛒' : '🚚'} {r}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginTop: 10 }}>
          <CustomButton label="Create Account" onPress={handleRegister} loading={loading} icon="✨" />
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.link}>
          <Text style={styles.linkText}>Already registered? <Text style={styles.linkBold}>Login</Text></Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16 },
  backBtn:     { marginRight: 12 },
  backIcon:    { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  form:        { padding: 24 },
  roleLabel:   { fontSize: 12, fontWeight: '600', color: '#444', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  roleRow:     { flexDirection: 'row', gap: 8, marginBottom: 4 },
  roleBtn:     { flex: 1, borderWidth: 1.5, borderColor: '#e0e0d8', borderRadius: 10, padding: 10, alignItems: 'center', backgroundColor: '#f4f4f0' },
  roleActive:  { borderColor: '#2d6a4f', backgroundColor: '#e8f5e9' },
  roleText:    { fontSize: 12, color: '#666', textTransform: 'capitalize' },
  roleTextActive: { color: '#2d6a4f', fontWeight: '700' },
  link:        { marginTop: 10, alignItems: 'center' },
  linkText:    { fontSize: 13, color: '#666' },
  linkBold:    { color: '#2d6a4f', fontWeight: '700' },
});