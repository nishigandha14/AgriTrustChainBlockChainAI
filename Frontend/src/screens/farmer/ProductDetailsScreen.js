// ============================================================
// FILE: frontend/src/screens/farmer/ProductDetailsScreen.js
// ROLE: Full details of a product, trust score, blockchain TX
// ============================================================
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import CustomButton  from '../../components/CustomButton';

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const score = product.trustScore;
  const color = score >= 80 ? '#2e7d32' : score >= 60 ? '#f57f17' : '#c0392b';

  const rows = [
    ['Farmer',       product.farmerName],
    ['Location',     product.location],
    ['Harvest Date', product.harvestDate],
    ['Quantity',     `${product.quantity} ${product.unit}`],
    ['Certifications', product.certifications || 'None'],
    ['Status',       product.status || 'Verified'],
  ];

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={styles.chip}><Text style={styles.chipText}>✓ On Blockchain</Text></View>
      </View>

      <View style={styles.heroCard}>
        <Text style={{ fontSize: 44, marginBottom: 8 }}>🌾</Text>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productSub}>{product.cropType} · {product.quantity} {product.unit}</Text>
        <View style={{ height: 1, backgroundColor: '#e0e0d8', marginVertical: 16 }} />
        <View style={[styles.trustCircle, { borderColor: color }]}>
          <Text style={[styles.trustScore, { color }]}>{score}</Text>
          <Text style={[styles.trustSub, { color }]}>/ 100</Text>
        </View>
        <Text style={[styles.trustLabel, { color }]}>
          {score >= 80 ? 'High Trust' : score >= 60 ? 'Medium Trust' : 'Low Trust'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🤖 AI Trust Breakdown</Text>
        {(product.trustReasons || ['✓ All checks passed.']).map((r, i) => (
          <Text key={i} style={[styles.reason, { color: r.startsWith('✓') ? '#2e7d32' : '#c0392b' }]}>{r}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📋 Product Info</Text>
        {rows.map(([k, v]) => (
          <View key={k} style={styles.row}>
            <Text style={styles.rowKey}>{k}</Text>
            <Text style={styles.rowVal}>{v}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>⛓ Blockchain Record</Text>
        <View style={styles.blockBox}>
          <Text style={styles.blockLabel}>TX HASH</Text>
          <Text style={styles.blockVal}>{product.txHash}</Text>
          <Text style={[styles.blockLabel, { marginTop: 8 }]}>BLOCK NUMBER</Text>
          <Text style={styles.blockVal}>#{product.blockNumber}</Text>
          <Text style={[styles.blockLabel, { marginTop: 8 }]}>NETWORK</Text>
          <Text style={styles.blockVal}>Ethereum (Ganache)</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, padding: 16 }}>
        <View style={{ flex: 1 }}>
          <CustomButton label="View QR" onPress={() => navigation.navigate('QRCode', { product })} icon="📱" />
        </View>
        <View style={{ flex: 1 }}>
          <CustomButton label="Reviews" onPress={() => navigation.navigate('ViewFeedback', { product })} variant="secondary" icon="💬" />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  back:        { color: '#fff', fontSize: 22, marginRight: 4 },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '700', flex: 1 },
  chip:        { backgroundColor: '#52b788', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  chipText:    { color: '#fff', fontSize: 10, fontWeight: '700' },
  heroCard:    { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#e0e0d8' },
  productName: { fontSize: 20, fontWeight: '800', color: '#1a3a2a', textAlign: 'center', marginBottom: 4 },
  productSub:  { fontSize: 13, color: '#888' },
  trustCircle: { width: 90, height: 90, borderRadius: 45, borderWidth: 5, alignItems: 'center', justifyContent: 'center' },
  trustScore:  { fontSize: 26, fontWeight: '800' },
  trustSub:    { fontSize: 10, fontWeight: '600' },
  trustLabel:  { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: 8 },
  card:        { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#e0e0d8' },
  cardTitle:   { fontSize: 14, fontWeight: '700', color: '#1a3a2a', marginBottom: 10 },
  reason:      { fontSize: 13, paddingVertical: 3 },
  row:         { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0e8' },
  rowKey:      { fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 },
  rowVal:      { fontSize: 13, fontWeight: '600', color: '#1a3a2a', maxWidth: '55%', textAlign: 'right' },
  blockBox:    { backgroundColor: '#1a3a2a', borderRadius: 10, padding: 14 },
  blockLabel:  { fontSize: 10, color: '#52b788', textTransform: 'uppercase', letterSpacing: 1 },
  blockVal:    { fontSize: 12, color: '#95d5b2', fontFamily: 'monospace', marginTop: 2, flexWrap: 'wrap' },
});