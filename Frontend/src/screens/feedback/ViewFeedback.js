// ============================================================
// FILE: frontend/src/screens/feedback/ViewFeedback.js
// ROLE: Displays all reviews for a product
//       Calls GET /api/feedback/:productId
// ============================================================
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import ScreenWrapper  from '../../components/ScreenWrapper';
import { getFeedback } from '../../services/api';

export default function ViewFeedback({ route, navigation }) {
  const { product } = route.params;
  const [feedback, setFeedback] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    (async () => {
      try { const res = await getFeedback(product._id); setFeedback(res.data.feedback); }
      catch (e) { console.log(e); }
      finally { setLoading(false); }
    })();
  }, []);

  const avg = feedback.length
    ? (feedback.reduce((a, f) => a + f.rating, 0) / feedback.length).toFixed(1)
    : 0;

  return (
    <ScreenWrapper scroll={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Reviews</Text>
          <Text style={styles.headerSub}>{product.name}</Text>
        </View>
      </View>

      {feedback.length > 0 && (
        <View style={styles.avgCard}>
          <Text style={styles.avgScore}>{avg}</Text>
          <Text style={{ color: '#dda15e', fontSize: 24 }}>{'⭐'.repeat(Math.round(avg))}</Text>
          <Text style={styles.avgLabel}>{feedback.length} review{feedback.length !== 1 ? 's' : ''}</Text>
        </View>
      )}

      {loading ? <ActivityIndicator style={{ marginTop: 40 }} color="#2d6a4f" /> :
        feedback.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>💬</Text>
            <Text style={styles.emptyTitle}>No reviews yet</Text>
            <Text style={styles.emptySub}>Be the first to review this product</Text>
          </View>
        ) : (
          <FlatList
            data={feedback}
            keyExtractor={i => String(i._id)}
            contentContainerStyle={{ padding: 16 }}
            renderItem={({ item }) => (
              <View style={styles.fbCard}>
                <View style={styles.fbHeader}>
                  <Text style={styles.fbName}>{item.userName}</Text>
                  <Text style={styles.fbDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                </View>
                <Text style={{ color: '#dda15e', marginBottom: 6 }}>{'⭐'.repeat(item.rating)}</Text>
                <Text style={styles.fbComment}>{item.comment}</Text>
              </View>
            )}
          />
        )
      }
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  back:        { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  headerSub:   { color: '#95d5b2', fontSize: 11 },
  avgCard:     { backgroundColor: '#fff', margin: 16, borderRadius: 14, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#e0e0d8' },
  avgScore:    { fontSize: 48, fontWeight: '800', color: '#1a3a2a' },
  avgLabel:    { fontSize: 13, color: '#888', marginTop: 6 },
  empty:       { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle:  { fontSize: 18, fontWeight: '700', color: '#333', marginTop: 12 },
  emptySub:    { fontSize: 13, color: '#888', marginTop: 4 },
  fbCard:      { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e0e0d8' },
  fbHeader:    { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  fbName:      { fontWeight: '700', color: '#1a3a2a', fontSize: 13 },
  fbDate:      { fontSize: 11, color: '#aaa' },
  fbComment:   { fontSize: 13, color: '#555', lineHeight: 18 },
});