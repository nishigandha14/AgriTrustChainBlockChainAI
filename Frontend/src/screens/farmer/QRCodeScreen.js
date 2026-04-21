// ============================================================
// FILE: frontend/src/screens/farmer/QRCodeScreen.js
// ROLE: Shows the QR code for a product batch
//       QR encodes the product ID as a deep link URL
//       Consumer scans this to view product trace
// ============================================================
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import ScreenWrapper from '../../components/ScreenWrapper';
import CustomButton  from '../../components/CustomButton';

export default function QRCodeScreen({ route, navigation }) {
  const { product } = route.params;
  // This URL is what the QR encodes — in production this is your live API URL
  const qrValue = `http://192.168.31.116:5000/api/products/${product._id}`;

  const handleShare = async () => {
    await Share.share({ message: `Verify this AgriTrustChain product:\n${qrValue}` });
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Product QR Code</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productSub}>{product._id}</Text>

        {/* QR Code — from react-native-qrcode-svg */}
        <View style={styles.qrBox}>
          <QRCode
            value={qrValue}
            size={220}
            backgroundColor="white"
            color="#1a3a2a"
          />
        </View>

        <Text style={styles.scanNote}>Consumer scans this to view full product trace</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.cardTitle}>📦 Batch Summary</Text>
        {[
          ['Batch ID',    product._id],
          ['Trust Score', `${product.trustScore}/100`],
          ['Blockchain',  '✓ Stored'],
          ['Farmer',      product.farmerName],
        ].map(([k, v]) => (
          <View key={k} style={styles.row}>
            <Text style={styles.rowKey}>{k}</Text>
            <Text style={[styles.rowVal, k === 'Trust Score' && { color: product.trustScore >= 80 ? '#2e7d32' : '#c0392b' }]}>{v}</Text>
          </View>
        ))}
      </View>

      <View style={{ padding: 16, gap: 10 }}>
        <CustomButton label="Share QR Code" onPress={handleShare} variant="amber" icon="📤" />
        <CustomButton label="Back to Products" onPress={() => navigation.navigate('Products')} variant="secondary" />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  back:        { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  card:        { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#e0e0d8' },
  productName: { fontSize: 18, fontWeight: '700', color: '#1a3a2a', marginBottom: 4, textAlign: 'center' },
  productSub:  { fontSize: 11, color: '#888', fontFamily: 'monospace', marginBottom: 20 },
  qrBox:       { backgroundColor: '#fff', padding: 16, borderRadius: 12, borderWidth: 2, borderColor: '#1a3a2a' },
  scanNote:    { marginTop: 16, fontSize: 12, color: '#888', textAlign: 'center' },
  summaryCard: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 4, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#e0e0d8' },
  cardTitle:   { fontSize: 14, fontWeight: '700', color: '#1a3a2a', marginBottom: 10 },
  row:         { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0e8' },
  rowKey:      { fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 },
  rowVal:      { fontSize: 13, fontWeight: '600', color: '#1a3a2a' },
});