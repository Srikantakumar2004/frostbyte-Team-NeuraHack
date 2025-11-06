import { useState } from 'react';

interface DevicePermissions {
  camera: boolean;
  microphone: boolean;
  geolocation: boolean;
}

type PermissionError = {
  name: string;
  message: string;
}

export function useDevicePermissions() {
  const [permissions, setPermissions] = useState<DevicePermissions>({
    camera: false,
    microphone: false,
    geolocation: false,
  });

  const [error, setError] = useState<string | null>(null);

  const stopMediaTracks = (stream: MediaStream) => {
    for (const track of stream.getTracks()) {
      track.stop();
    }
  };

  const handlePermissionError = (err: PermissionError, deviceName: string) => {
    const errorMessage = err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
      ? `${deviceName} access denied. Please enable ${deviceName.toLowerCase()} access in your browser settings.`
      : `Error accessing ${deviceName.toLowerCase()}: ${err.message}`;
    setError(errorMessage);
    return false;
  };

  const requestCameraPermission = async (): Promise<boolean> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stopMediaTracks(stream);
      setPermissions((prev: DevicePermissions) => ({ ...prev, camera: true }));
      setError(null);
      return true;
    } catch (err) {
      setPermissions((prev: DevicePermissions) => ({ ...prev, camera: false }));
      return handlePermissionError(err as PermissionError, 'Camera');
    }
  };

  const requestMicrophonePermission = async (): Promise<boolean> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stopMediaTracks(stream);
      setPermissions((prev: DevicePermissions) => ({ ...prev, microphone: true }));
      setError(null);
      return true;
    } catch (err) {
      setPermissions((prev: DevicePermissions) => ({ ...prev, microphone: false }));
      return handlePermissionError(err as PermissionError, 'Microphone');
    }
  };

  const requestGeolocationPermission = async (): Promise<boolean> => {
    try {
      await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      setPermissions((prev: DevicePermissions) => ({ ...prev, geolocation: true }));
      setError(null);
      return true;
    } catch (err) {
      setPermissions((prev: DevicePermissions) => ({ ...prev, geolocation: false }));
      return handlePermissionError(err as PermissionError, 'Location');
    }
  };

  return {
    permissions,
    error,
    requestCameraPermission,
    requestMicrophonePermission,
    requestGeolocationPermission,
  };
}