// ============================================================
// FILE: frontend/src/screens/farmer/MyProductsScreen.js
// ROLE: Lists all products added by this farmer
//       Calls GET /api/products/my
// ============================================================
import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import ScreenWrapper   from '../../components/ScreenWrapper';
import CustomButton    from '../../components/CustomButton';
import { getMyProducts } from '../../services/api';

function TrustBadge({ score }) {
  const color = score >= 80 ? '#2e7d32' : score >= 60 ? '#f57f17' : '#c0392b';
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={[styles.badgeScore, { color }]}>{score}</Text>
      <Text style={[styles.badgeSub, { color }]}>/100</Text>
    </View>
  );
}

export default function MyProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useFocusEffect(useCallback(() => {
    (async () => {
      setLoading(true);
      try { const res = await getMyProducts(); setProducts(res.data.products); }
      catch (e) { console.log(e); }
      finally { setLoading(false); }
    })();
  }, []));

  const cropIcon = { wheat:'🌾', rice:'🌾', cotton:'🪴', sugarcane:'🎋', tomato:'🍅', onion:'🧅' };

  return (
    <ScreenWrapper scroll={false}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.title}>My Products</Text>
          <Text style={styles.sub}>{products.length} batch{products.length !== 1 ? 'es' : ''} registered</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('Add Crop')}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 40 }} color="#2d6a4f" /> :
        products.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>🌱</Text>
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.emptySub}>Add your first crop batch</Text>
            <View style={{ marginTop: 20, width: 200 }}>
              <CustomButton label="Add Product" onPress={() => navigation.navigate('Add Crop')} />
            </View>
          </View>
        ) : (
          <FlatList
            data={products}
            keyExtractor={i => i._id}
            contentContainerStyle={{ padding: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProductDetails', { product: item })}>
                <View style={styles.iconBox}>
                  <Text style={{ fontSize: 28 }}>{cropIcon[item.cropType] || '🌱'}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <Text style={styles.cardMeta}>{item.quantity} {item.unit} · {item.location}</Text>
                  <Text style={styles.cardMeta}>{new Date(item.createdAt).toLocaleDateString()}</Text>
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
  topBar:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 8 },
  title:    { fontSize: 22, fontWeight: '800', color: '#1a3a2a' },
  sub:      { fontSize: 13, color: '#888', marginTop: 2 },
  addBtn:   { backgroundColor: '#2d6a4f', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  empty:    { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginTop: 12 },
  emptySub: { fontSize: 13, color: '#888', marginTop: 4 },
  card:     { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1.5, borderColor: '#e0e0d8' },
  iconBox:  { width: 52, height: 52, backgroundColor: '#f4f4f0', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  cardName: { fontWeight: '700', color: '#1a3a2a', fontSize: 15 },
  cardMeta: { fontSize: 12, color: '#888', marginTop: 2 },
  badge:    { alignItems: 'center', borderWidth: 3, borderRadius: 40, width: 60, height: 60, justifyContent: 'center' },
  badgeScore: { fontWeight: '800', fontSize: 18 },
  badgeSub: { fontSize: 9, fontWeight: '600' },
});