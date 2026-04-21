// ============================================================
// FILE: frontend/src/screens/farmer/AddProductScreen.js
// ROLE: Farmer adds a new crop batch
//       Calls POST /api/products
//       Backend: calculates trust score + stores on blockchain
// ============================================================
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField    from '../../components/InputField';
import CustomButton  from '../../components/CustomButton';
import { addProduct } from '../../services/api';

export default function AddProductScreen({ navigation }) {
  const [form, setForm] = useState({
    name: '', cropType: 'wheat', quantity: '',
    unit: 'kg', harvestDate: '', location: '',
    certifications: '', description: '',
  });
  const [loading, setLoading] = useState(false);

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async () => {
    if (!form.name || !form.quantity || !form.harvestDate || !form.location) {
      Alert.alert('Missing Fields', 'Name, Quantity, Harvest Date and Location are required.'); return;
    }
    setLoading(true);
    try {
      const res = await addProduct(form);
      const product = res.data.product;
      Alert.alert('✅ Success', `Trust Score: ${product.trustScore}/100\nStored on Blockchain!`,
        [{ text: 'View QR', onPress: () => navigation.navigate('QRCode', { product }) }]);
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Product</Text>
      </View>

      <View style={styles.form}>
        {/* Crop Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🌱 Crop Information</Text>
          <InputField label="Product Name" value={form.name} onChangeText={set('name')} placeholder="e.g. Organic Wheat Batch A" />
          <Text style={styles.fieldLabel}>CROP TYPE</Text>
          <View style={styles.chipRow}>
            {['wheat','rice','cotton','tomato','onion','sugarcane'].map(c => (
              <TouchableOpacity key={c} style={[styles.chip, form.cropType===c && styles.chipActive]} onPress={() => set('cropType')(c)}>
                <Text style={[styles.chipText, form.cropType===c && styles.chipTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><InputField label="Quantity" value={form.quantity} onChangeText={set('quantity')} placeholder="500" keyboardType="numeric" /></View>
            <View style={{ width: 80 }}><InputField label="Unit" value={form.unit} onChangeText={set('unit')} placeholder="kg" /></View>
          </View>
        </View>

        {/* Origin Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📍 Origin Details</Text>
          <InputField label="Harvest Date (YYYY-MM-DD)" value={form.harvestDate} onChangeText={set('harvestDate')} placeholder="2025-03-15" />
          <InputField label="Farm Location" value={form.location} onChangeText={set('location')} placeholder="Village, District, State" />
          <InputField label="Certifications (optional)" value={form.certifications} onChangeText={set('certifications')} placeholder="Organic, FSSAI" />
          <InputField label="Description (optional)" value={form.description} onChangeText={set('description')} placeholder="Any extra notes" />
        </View>

        {/* AI Note */}
        <View style={styles.aiNote}>
          <Text style={styles.aiText}>🤖 AI Trust Score is auto-calculated from data completeness, quantity & certifications after submission.</Text>
        </View>

        <CustomButton label={loading ? 'Processing…' : 'Submit & Generate QR'} onPress={handleSubmit} loading={loading} icon="🚀" />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  backIcon:    { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  form:        { padding: 16 },
  card:        { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: '#e0e0d8', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  cardTitle:   { fontSize: 15, fontWeight: '700', color: '#1a3a2a', marginBottom: 12 },
  fieldLabel:  { fontSize: 11, fontWeight: '600', color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  chipRow:     { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  chip:        { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f4f4f0', borderWidth: 1, borderColor: '#e0e0d8' },
  chipActive:  { backgroundColor: '#e8f5e9', borderColor: '#2d6a4f' },
  chipText:    { fontSize: 12, color: '#666', textTransform: 'capitalize' },
  chipTextActive: { color: '#2d6a4f', fontWeight: '700' },
  aiNote:      { backgroundColor: '#e8f5e9', borderRadius: 10, padding: 12, marginBottom: 14, borderWidth: 1, borderColor: '#c8e6c9' },
  aiText:      { fontSize: 12, color: '#2e7d32', lineHeight: 18 },
});