// app/_layout.tsx
import { Stack } from 'expo-router';
import { QRScannerProvider } from '../lib/modules/scanner/QRScannerProvider';

export default function RootLayout() {
  return (
    <QRScannerProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>
    </QRScannerProvider>
  );
}