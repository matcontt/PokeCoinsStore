// components/organisms/QRScannerView.tsx
import React from 'react';
import { StyleSheet, View, Text, Dimensions, TouchableOpacity, Linking } from 'react-native';
import { CameraView, BarcodeScanningResult } from 'expo-camera';
import { useQRScanner } from '../../lib/modules/scanner/QRScannerProvider';
import { UI_COLORS } from '../../lib/core/config';
import ScanButton from '../atoms/ScanButton';

const { width } = Dimensions.get('window');
const SCAN_AREA_SIZE = width * 0.7;

export default function QRScannerView() {
  const { handleScan, isScanning, scannedData, clearScan, openURL } = useQRScanner();

  const onBarcodeScanned = (result: BarcodeScanningResult) => {
    if (isScanning && result.data) {
      handleScan(result.data, result.type);
    }
  };

  const copyToClipboard = async () => {
    if (scannedData?.data) {
      // En React Native necesitarías @react-native-clipboard/clipboard
      // Por ahora solo mostramos el dato
      console.log('Dato copiado:', scannedData.data);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={isScanning ? onBarcodeScanned : undefined}
      >
        <View style={styles.overlay}>
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            
            {/* Línea de escaneo animada */}
            <View style={styles.scanLine} />
          </View>

          <View style={styles.instructions}>
            <Text style={styles.instructionText}>
              {isScanning 
                ? '📱 Apunta al código QR' 
                : scannedData?.isURL 
                  ? '🌐 Abriendo enlace...' 
                  : '✓ Código escaneado'}
            </Text>
          </View>
        </View>
      </CameraView>

      {scannedData && (
        <View style={styles.resultContainer}>
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>
                {scannedData.isURL ? '🌐 URL Detectada' : '✓ Código Escaneado'}
              </Text>
              {scannedData.isURL && (
                <View style={styles.urlBadge}>
                  <Text style={styles.urlBadgeText}>Link</Text>
                </View>
              )}
            </View>

            <Text style={styles.resultType}>Tipo: {scannedData.type}</Text>
            
            <View style={styles.dataContainer}>
              <Text style={styles.resultData} numberOfLines={3}>
                {scannedData.data}
              </Text>
            </View>

            <Text style={styles.resultTime}>
              Escaneado: {scannedData.timestamp.toLocaleTimeString()}
            </Text>

            <View style={styles.buttonGroup}>
              {scannedData.isURL && (
                <TouchableOpacity 
                  style={styles.openButton}
                  onPress={() => openURL(scannedData.data)}
                >
                  <Text style={styles.openButtonText}>🌐 Abrir en Navegador</Text>
                </TouchableOpacity>
              )}
              
              <ScanButton 
                title="Escanear Otro" 
                onPress={clearScan}
                variant="secondary"
              />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scanArea: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: SCAN_AREA_SIZE,
    height: SCAN_AREA_SIZE,
    marginLeft: -SCAN_AREA_SIZE / 2,
    marginTop: -SCAN_AREA_SIZE / 2,
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: UI_COLORS.primary,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  scanLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: UI_COLORS.primary,
    opacity: 0.5,
  },
  instructions: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    backgroundColor: UI_COLORS.overlay,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  instructionText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: UI_COLORS.overlay,
    padding: 20,
  },
  resultCard: {
    backgroundColor: UI_COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: UI_COLORS.success,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: UI_COLORS.success,
  },
  urlBadge: {
    backgroundColor: UI_COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  urlBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  resultType: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  dataContainer: {
    backgroundColor: '#0A0A0A',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  resultData: {
    fontSize: 14,
    color: UI_COLORS.text,
    fontFamily: 'monospace',
  },
  resultTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 16,
  },
  buttonGroup: {
    gap: 12,
  },
  openButton: {
    backgroundColor: UI_COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  openButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});