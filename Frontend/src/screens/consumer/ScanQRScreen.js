import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { getProductById } from '../../services/api';

export default function ScanQRScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permText}>
          Camera permission is required to scan QR codes
        </Text>
        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleScan = async ({ data }) => {
    if (scanned || loading) return;
    setScanned(true);
    const parts = data.split('/');
    const productId = parts[parts.length - 1];
    if (!productId) {
      Alert.alert('Invalid QR', 'Not an AgriTrustChain QR code');
      return;
    }
    setLoading(true);
    try {
      const res = await getProductById(productId);
      navigation.navigate('ProductTrace', { product: res.data.product });
    } catch (e) {
      Alert.alert('Not Found', 'Product not found in blockchain records');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan QR Code</Text>
      </View>

      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={scanned ? undefined : handleScan}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
      />

      <View style={styles.overlay}>
        <View style={styles.frame} />
        {loading ? (
          <ActivityIndicator color="#fff" style={{ marginTop: 20 }} />
        ) : (
          <Text style={styles.hint}>Point camera at product QR code</Text>
        )}
        {scanned && !loading && (
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={() => setScanned(false)}
          >
            <Text style={styles.resetText}>Scan Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1a3a2a',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 10,
    zIndex: 10,
  },
  back:        { color: '#fff', fontSize: 22 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  center:      { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  permText:    { fontSize: 15, textAlign: 'center', marginBottom: 20, color: '#333' },
  permBtn:     { backgroundColor: '#2d6a4f', padding: 14, borderRadius: 10 },
  permBtnText: { color: '#fff', fontWeight: '700' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  frame: {
    width: 240,
    height: 240,
    borderWidth: 3,
    borderColor: '#52b788',
    borderRadius: 12,
  },
  hint:      { color: '#fff', marginTop: 20, fontSize: 14 },
  resetBtn:  { marginTop: 20, backgroundColor: '#2d6a4f', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10 },
  resetText: { color: '#fff', fontWeight: '700' },
});