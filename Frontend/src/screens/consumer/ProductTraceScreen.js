// ============================================================
// FILE: frontend/src/screens/consumer/ProductTraceScreen.js
// ROLE: Shows full supply chain journey of a scanned product
//       Includes blockchain TX, AI trust score, journey steps
// ============================================================
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import CustomButton  from '../../components/CustomButton';

const STEPS = (p) => [
  { icon: '🧑‍🌾', title: 'Farm Origin',  detail: `${p.farmerName} · ${p.location}`,         date: p.harvestDate },
  { icon: '🔬', title: 'Lab Testing',  detail: p.certifications || 'Standard quality check', date: p.harvestDate },
  { icon: '🚚', title: 'Distribution', detail: 'Direct farm-to-market route',               date: 'In transit'  },
  { icon: '🏪', title: 'Retail Ready', detail: 'Available for consumer purchase',            date: 'Today'       },
];

export default function ProductTraceScreen({ route, navigation }) {
  const { product } = route.params;
  const score = product.trustScore;
  const color = score >= 80 ? '#2e7d32' : score >= 60 ? '#f57f17' : '#c0392b';

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Product Trace</Text>
        <View style={styles.chip}><Text style={styles.chipText}>✓ Verified</Text></View>
      </View>

      {/* Product Hero */}
      <View style={styles.heroCard}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Text style={{ fontSize: 44 }}>🌾</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productSub}>{product.quantity} {product.unit} · {product.cropType}</Text>
          </View>
          <View style={[styles.trustCircle, { borderColor: color }]}>
            <Text style={[styles.trustScore, { color }]}>{score}</Text>
            <Text style={[styles.trustSub, { color }]}>/100</Text>
          </View>
        </View>
      </View>

      {/* Journey Steps */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🗺 Supply Chain Journey</Text>
        {STEPS(product).map((s, i) => (
          <View key={i}>
            <View style={styles.stepRow}>
              <View style={styles.stepDot}><Text>{s.icon}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stepTitle}>{s.title}</Text>
                <Text style={styles.stepDetail}>{s.detail}</Text>
                <Text style={styles.stepDetail}>{s.date}</Text>
              </View>
              <View style={styles.verified}><Text style={styles.verifiedText}>✓</Text></View>
            </View>
            {i < 3 && <View style={styles.stepLine} />}
          </View>
        ))}
      </View>

      {/* Blockchain */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>⛓ Blockchain Verification</Text>
        <View style={styles.blockBox}>
          <Text style={styles.blockLabel}>TX HASH</Text>
          <Text style={styles.blockVal}>{product.txHash}</Text>
          <Text style={[styles.blockLabel, { marginTop: 8 }]}>BLOCK</Text>
          <Text style={styles.blockVal}>#{product.blockNumber} · Confirmed · Immutable</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, padding: 16 }}>
        <View style={{ flex: 1 }}>
          <CustomButton label="Leave Review" onPress={() => navigation.navigate('ConsumerFeedback', { product })} icon="⭐" />
        </View>
        <View style={{ flex: 1 }}>
          <CustomButton label="See Reviews" onPress={() => navigation.navigate('ViewFeedback', { product })} variant="secondary" icon="💬" />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  back:        { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '700', flex: 1 },
  chip:        { backgroundColor: '#52b788', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  chipText:    { color: '#fff', fontSize: 10, fontWeight: '700' },
  heroCard:    { backgroundColor: '#fff', margin: 16, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#e0e0d8' },
  productName: { fontSize: 18, fontWeight: '800', color: '#1a3a2a' },
  productSub:  { fontSize: 12, color: '#888', marginTop: 3 },
  trustCircle: { width: 70, height: 70, borderRadius: 35, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
  trustScore:  { fontSize: 20, fontWeight: '800' },
  trustSub:    { fontSize: 9 },
  card:        { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#e0e0d8' },
  cardTitle:   { fontSize: 14, fontWeight: '700', color: '#1a3a2a', marginBottom: 14 },
  stepRow:     { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  stepDot:     { width: 32, height: 32, borderRadius: 16, backgroundColor: '#2d6a4f', alignItems: 'center', justifyContent: 'center' },
  stepLine:    { width: 2, height: 18, backgroundColor: '#e0e0d8', marginLeft: 15, marginVertical: 2 },
  stepTitle:   { fontWeight: '600', color: '#1a3a2a', fontSize: 13 },
  stepDetail:  { fontSize: 12, color: '#888', marginTop: 1 },
  verified:    { backgroundColor: '#e8f5e9', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  verifiedText: { color: '#2e7d32', fontWeight: '700', fontSize: 12 },
  blockBox:    { backgroundColor: '#1a3a2a', borderRadius: 10, padding: 14 },
  blockLabel:  { fontSize: 10, color: '#52b788', textTransform: 'uppercase', letterSpacing: 1 },
  blockVal:    { fontSize: 11, color: '#95d5b2', fontFamily: 'monospace', marginTop: 2 },
});