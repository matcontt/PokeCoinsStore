// lib/modules/scanner/useQRScanner.ts
import { useState, useEffect } from 'react';
import { CameraPermissions } from '../../core/permissions/camera.permissions';

export const useQRScannerPermissions = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    setIsLoading(true);
    const granted = await CameraPermissions.check();
    setHasPermission(granted);
    setIsLoading(false);
  };

  const requestPermissions = async () => {
    const granted = await CameraPermissions.request();
    setHasPermission(granted);
  };

  return {
    hasPermission,
    isLoading,
    requestPermissions
  };
};