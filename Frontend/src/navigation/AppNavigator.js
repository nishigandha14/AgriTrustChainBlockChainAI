// ============================================================
// FILE: frontend/src/navigation/AppNavigator.js
// ROLE: Handles all screen navigation + auth routing
// ============================================================

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

// ================= AUTH SCREENS =================
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// ================= FARMER SCREENS =================
// ⚠️ MAKE SURE THESE FILE NAMES MATCH EXACTLY
import MyProductsScreen from '../screens/farmer/MyProductsScreen';
import AddProductScreen from '../screens/farmer/AddProductsScreen';
import ProductDetailsScreen from '../screens/farmer/ProductDetailsScreen';
import QRCodeScreen from '../screens/farmer/QRCodeScreen';

// ================= CONSUMER SCREENS =================
import ConsumerDashboard from '../screens/consumer/ConsumerDashboard';
import ScanQRScreen from '../screens/consumer/ScanQRScreen';
import ProductTraceScreen from '../screens/consumer/ProductTraceScreen';

// ================= FEEDBACK SCREENS =================
import ConsumerFeedback from '../screens/feedback/ConsumerFeedback';
import ViewFeedback from '../screens/feedback/ViewFeedback';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


// ============================================================
// FARMER TABS
// ============================================================
function FarmerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2d6a4f',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { paddingBottom: 6, height: 60 },
        tabBarIcon: ({ focused }) => {
          const icons = {
            Products: '🌱',
            'Add Crop': '➕',
          };
          return (
            <Text style={{ fontSize: focused ? 22 : 18 }}>
              {icons[route.name]}
            </Text>
          );
        },
      })}
    >
      <Tab.Screen name="Products" component={MyProductsScreen} />
      <Tab.Screen name="Add Crop" component={AddProductScreen} />
    </Tab.Navigator>
  );
}


// ============================================================
// CONSUMER TABS
// ============================================================
function ConsumerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2d6a4f',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { paddingBottom: 6, height: 60 },
        tabBarIcon: ({ focused }) => {
          const icons = {
            Home: '🏠',
            'Scan QR': '📷',
          };
          return (
            <Text style={{ fontSize: focused ? 22 : 18 }}>
              {icons[route.name]}
            </Text>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={ConsumerDashboard} />
      <Tab.Screen name="Scan QR" component={ScanQRScreen} />
    </Tab.Navigator>
  );
}


// ============================================================
// ROOT NAVIGATOR
// ============================================================
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* ================= AUTH ================= */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* ================= FARMER ================= */}
        <Stack.Screen name="FarmerHome" component={FarmerTabs} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="QRCode" component={QRCodeScreen} />

        {/* ================= CONSUMER ================= */}
        <Stack.Screen name="ConsumerHome" component={ConsumerTabs} />
        <Stack.Screen name="ProductTrace" component={ProductTraceScreen} />

        {/* ================= FEEDBACK ================= */}
        <Stack.Screen name="ConsumerFeedback" component={ConsumerFeedback} />
        <Stack.Screen name="ViewFeedback" component={ViewFeedback} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}