// lib/modules/scanner/QRScannerProvider.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Vibration, Linking, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { SCANNER_CONFIG } from '../../core/config';

interface QRData {
  data: string;
  timestamp: Date;
  type: string;
  isURL: boolean;
}

interface QRScannerContextType {
  scannedData: QRData | null;
  isScanning: boolean;
  setScannedData: (data: QRData | null) => void;
  setIsScanning: (scanning: boolean) => void;
  handleScan: (data: string, type: string) => void;
  clearScan: () => void;
  openURL: (url: string) => void;
}

const QRScannerContext = createContext<QRScannerContextType | undefined>(undefined);

export const QRScannerProvider = ({ children }: { children: ReactNode }) => {
  const [scannedData, setScannedData] = useState<QRData | null>(null);
  const [isScanning, setIsScanning] = useState(true);

  // Función para detectar si es una URL
  const isValidURL = (string: string): boolean => {
    try {
      const url = new URL(string);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      // Si no tiene protocolo, intentar agregarlo
      if (string.startsWith('www.') || string.includes('.com') || string.includes('.net')) {
        return true;
      }
      return false;
    }
  };

  // Función para normalizar URLs
  const normalizeURL = (url: string): string => {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return 'https://' + url;
    }
    return url;
  };

  // Función para abrir URL
  const openURL = async (url: string) => {
    try {
      const normalizedURL = normalizeURL(url);
      
      // Intentar abrir en navegador in-app primero
      const result = await WebBrowser.openBrowserAsync(normalizedURL, {
        toolbarColor: '#1A1A1A',
        controlsColor: '#3B82F6',
        showTitle: true,
        enableBarCollapsing: true,
      });

      console.log('Navegador abierto:', result);
    } catch (error) {
      console.log('Error abriendo navegador in-app, intentando navegador externo...');
      
      // Si falla, intentar abrir en navegador externo
      const normalizedURL = normalizeURL(url);
      const canOpen = await Linking.canOpenURL(normalizedURL);
      
      if (canOpen) {
        await Linking.openURL(normalizedURL);
      } else {
        Alert.alert(
          'Error',
          'No se pudo abrir la URL. Cópiala manualmente.',
          [{ text: 'OK' }]
        );
      }
    }
  };

  const handleScan = (data: string, type: string) => {
    if (!isScanning) return;

    // Vibración de feedback
    Vibration.vibrate(SCANNER_CONFIG.vibrationDuration);

    const isURL = isValidURL(data);

    // Guardar datos escaneados
    const qrData: QRData = {
      data,
      type,
      timestamp: new Date(),
      isURL
    };

    setScannedData(qrData);
    setIsScanning(false);

    console.log('QR Escaneado:', qrData);

    // Si es una URL, abrir automáticamente
    if (isURL) {
      console.log('🌐 URL detectada, abriendo automáticamente...');
      setTimeout(() => {
        openURL(data);
      }, 500); // Pequeño delay para que el usuario vea el feedback
    }
  };

  const clearScan = () => {
    setScannedData(null);
    setIsScanning(true);
  };

  return (
    <QRScannerContext.Provider 
      value={{ 
        scannedData, 
        isScanning, 
        setScannedData, 
        setIsScanning,
        handleScan,
        clearScan,
        openURL
      }}
    >
      {children}
    </QRScannerContext.Provider>
  );
};

export const useQRScanner = () => {
  const context = useContext(QRScannerContext);
  if (!context) {
    throw new Error('useQRScanner debe usarse dentro de QRScannerProvider');
  }
  return context;
};