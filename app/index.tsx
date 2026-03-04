// app/index.tsx
import React from 'react';
import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useQRScannerPermissions } from '../lib/modules/scanner/useQRScanner';
import QRScannerView from '../components/organisms/QRScannerView';
import ScanButton from '../components/atoms/ScanButton';
import { UI_COLORS } from '../lib/core/config';

export default function App() {
  const { hasPermission, isLoading, requestPermissions } = useQRScannerPermissions();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={UI_COLORS.primary} />
        <Text style={styles.loadingText}>Verificando permisos...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <SafeAreaView style={styles.permissionContainer}>
        <View style={styles.permissionContent}>
          <Text style={styles.permissionIcon}>📷</Text>
          <Text style={styles.permissionTitle}>Permiso de Cámara Requerido</Text>
          <Text style={styles.permissionText}>
            Esta aplicación necesita acceso a tu cámara para escanear códigos QR.
          </Text>
          <ScanButton title="Conceder Permiso" onPress={requestPermissions} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Escáner QR</Text>
          <Text style={styles.headerSubtitle}>Pokémon GO Exchange</Text>
        </View>
        
        <QRScannerView />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: UI_COLORS.background,
  },
  loadingText: {
    marginTop: 16,
    color: UI_COLORS.text,
    fontSize: 16,
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
  },
  permissionContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  permissionIcon: {
    fontSize: 80,
    marginBottom: 24,
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: UI_COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: UI_COLORS.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: UI_COLORS.primary,
    marginTop: 4,
  },
});