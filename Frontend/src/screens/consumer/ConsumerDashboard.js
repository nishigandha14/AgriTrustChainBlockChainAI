// ============================================================
// FILE: frontend/src/screens/consumer/ConsumerDashboard.js
// ROLE: Consumer home — lists all products from all farmers
//       Calls GET /api/products
// ============================================================
import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import AsyncStorage    from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import ScreenWrapper   from '../../components/ScreenWrapper';
import CustomButton    from '../../components/CustomButton';
import { getAllProducts } from '../../services/api';

function TrustBadge({ score }) {
  const color = score >= 80 ? '#2e7d32' : score >= 60 ? '#f57f17' : '#c0392b';
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={[styles.badgeScore, { color }]}>{score}</Text>
      <Text style={[styles.badgeSub, { color }]}>/100</Text>
    </View>
  );
}

export default function ConsumerDashboard({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [user,     setUser]     = useState(null);

  useFocusEffect(useCallback(() => {
    (async () => {
      setLoading(true);
      const u = await AsyncStorage.getItem('user');
      if (u) setUser(JSON.parse(u));
      try { const res = await getAllProducts(); setProducts(res.data.products); }
      catch (e) { console.log(e); }
      finally { setLoading(false); }
    })();
  }, []));

  return (
    <ScreenWrapper scroll={false}>
      {/* Welcome Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerGreet}>Welcome 👋</Text>
        <Text style={styles.bannerName}>{user?.name || 'Consumer'}</Text>
        <Text style={styles.bannerSub}>Scan any product QR to verify authenticity</Text>
        <TouchableOpacity style={styles.scanBtn} onPress={() => navigation.navigate('Scan QR')}>
          <Text style={styles.scanBtnText}>📷  Scan QR Code</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Available Products</Text>
        <Text style={styles.listSub}>Tap to view full supply chain trace</Text>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 30 }} color="#2d6a4f" /> :
        products.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>🔍</Text>
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.emptySub}>Farmers will add products soon</Text>
          </View>
        ) : (
          <FlatList
            data={products}
            keyExtractor={i => i._id}
            contentContainerStyle={{ padding: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProductTrace', { product: item })}>
                <View style={styles.iconBox}><Text style={{ fontSize: 28 }}>🌾</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <Text style={styles.cardMeta}>by {item.farmerName} · {item.location}</Text>
                  <Text style={styles.cardMeta}>{item.quantity} {item.unit} · {new Date(item.createdAt).toLocaleDateString()}</Text>
                </View>
                <TrustBadge score={item.trustScore} />
              </TouchableOpacity>
            )}
          />
        )
      }
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  banner:      { backgroundColor: '#1a3a2a', padding: 24 },
  bannerGreet: { fontSize: 13, color: '#95d5b2' },
  bannerName:  { fontSize: 24, fontWeight: '800', color: '#fff', marginTop: 2 },
  bannerSub:   { fontSize: 12, color: '#95d5b2', marginTop: 4 },
  scanBtn:     { backgroundColor: '#dda15e', marginTop: 16, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, alignSelf: 'flex-start' },
  scanBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  listHeader:  { padding: 16, paddingBottom: 4 },
  listTitle:   { fontSize: 20, fontWeight: '800', color: '#1a3a2a' },
  listSub:     { fontSize: 13, color: '#888', marginTop: 2 },
  empty:       { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle:  { fontSize: 18, fontWeight: '700', color: '#333', marginTop: 12 },
  emptySub:    { fontSize: 13, color: '#888', marginTop: 4 },
  card:        { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1.5, borderColor: '#e0e0d8' },
  iconBox:     { width: 52, height: 52, backgroundColor: '#f4f4f0', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  cardName:    { fontWeight: '700', color: '#1a3a2a', fontSize: 15 },
  cardMeta:    { fontSize: 12, color: '#888', marginTop: 2 },
  badge:       { alignItems: 'center', borderWidth: 3, borderRadius: 40, width: 56, height: 56, justifyContent: 'center' },
  badgeScore:  { fontWeight: '800', fontSize: 16 },
  badgeSub:    { fontSize: 9, fontWeight: '600' },
});