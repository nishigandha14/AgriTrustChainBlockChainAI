// ============================================================
// FILE: frontend/src/components/ScreenWrapper.js
// ROLE: Wraps every screen with safe area + scroll + background
// ============================================================
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

export default function ScreenWrapper({ children, scroll = true, style }) {
  const Inner = scroll ? ScrollView : View;
  return (
    <SafeAreaView style={styles.safe}>
      <Inner
        style={[styles.container, style]}
        contentContainerStyle={scroll ? styles.scrollContent : undefined}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Inner>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fefae0' },
  container: { flex: 1, backgroundColor: '#fefae0' },
  scrollContent: { paddingBottom: 32 },
});