// lib/core/permissions/camera.permissions.ts
import { Camera } from 'expo-camera';
import { Alert } from 'react-native';

export const CameraPermissions = {
  request: async (): Promise<boolean> => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permiso Requerido',
          'La cámara es necesaria para escanear códigos QR',
          [{ text: 'OK' }]
        );
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Error solicitando permisos:', error);
      return false;
    }
  },

  check: async (): Promise<boolean> => {
    const { status } = await Camera.getCameraPermissionsAsync();
    return status === 'granted';
  }
};