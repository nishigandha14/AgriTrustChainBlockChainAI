// ============================================================
// FILE: frontend/src/components/CustomButton.js
// ROLE: Reusable button with variants
// ============================================================
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function CustomButton({ label, onPress, variant = 'primary', loading, disabled, icon }) {
  const bgMap = { primary: '#2d6a4f', secondary: '#f4f4f0', amber: '#dda15e', outline: 'transparent' };
  const colorMap = { primary: '#fff', secondary: '#444', amber: '#fff', outline: '#2d6a4f' };

  return (
    <TouchableOpacity
      style={[styles.btn, { backgroundColor: bgMap[variant], borderColor: variant === 'outline' ? '#2d6a4f' : 'transparent', borderWidth: variant === 'outline' ? 1.5 : 0 }]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading
        ? <ActivityIndicator color={colorMap[variant]} />
        : <Text style={[styles.label, { color: colorMap[variant] }]}>{icon ? `${icon}  ` : ''}{label}</Text>
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  label: { fontSize: 15, fontWeight: '600' },
});