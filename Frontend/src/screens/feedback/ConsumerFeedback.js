// ============================================================
// FILE: frontend/src/screens/feedback/ConsumerFeedback.js
// ROLE: Submit star rating + comment for a product
//       Calls POST /api/feedback
// ============================================================
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import ScreenWrapper    from '../../components/ScreenWrapper';
import CustomButton     from '../../components/CustomButton';
import { submitFeedback } from '../../services/api';

export default function ConsumerFeedback({ route, navigation }) {
  const { product } = route.params;
  const [rating,  setRating]  = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0)      { Alert.alert('Rating required', 'Please select a star rating'); return; }
    if (!comment.trim())   { Alert.alert('Comment required', 'Please write a short review'); return; }
    setLoading(true);
    try {
      await submitFeedback(product._id, rating, comment);
      Alert.alert('✅ Thank you!', 'Your feedback has been submitted.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Leave Feedback</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.rateTitle}>Rate this product</Text>

        <View style={styles.stars}>
          {[1,2,3,4,5].map(n => (
            <TouchableOpacity key={n} onPress={() => setRating(n)}>
              <Text style={[styles.star, { opacity: n <= rating ? 1 : 0.25 }]}>⭐</Text>
            </TouchableOpacity>
          ))}
        </View>
        {rating > 0 && <Text style={styles.ratingLabel}>{LABELS[rating]}</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Review</Text>
        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={5}
          value={comment}
          onChangeText={setComment}
          placeholder="Share your experience with this product…"
          placeholderTextColor="#aaa"
          textAlignVertical="top"
        />
        <View style={{ marginTop: 14 }}>
          <CustomButton label={loading ? 'Submitting…' : 'Submit Feedback'} onPress={handleSubmit} loading={loading} icon="📤" />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header:      { backgroundColor: '#1a3a2a', flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  back:        { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  card:        { backgroundColor: '#fff', margin: 16, marginBottom: 0, borderRadius: 14, padding: 20, borderWidth: 1, borderColor: '#e0e0d8' },
  productName: { fontSize: 16, fontWeight: '700', color: '#1a3a2a', marginBottom: 16, textAlign: 'center' },
  rateTitle:   { textAlign: 'center', fontSize: 14, color: '#666', marginBottom: 12 },
  stars:       { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  star:        { fontSize: 38 },
  ratingLabel: { textAlign: 'center', marginTop: 8, color: '#2d6a4f', fontWeight: '700', fontSize: 15 },
  cardTitle:   { fontSize: 14, fontWeight: '700', color: '#1a3a2a', marginBottom: 10 },
  textArea:    { backgroundColor: '#f4f4f0', borderRadius: 10, padding: 12, fontSize: 14, color: '#333', minHeight: 120, borderWidth: 1.5, borderColor: '#e0e0d8' },
});