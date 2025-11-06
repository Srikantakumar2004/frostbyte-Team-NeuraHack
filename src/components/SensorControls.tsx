import { Mic, Camera, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useDevicePermissions } from '../utils/useDevicePermissions';

interface Sensors {
  microphone: boolean;
  camera: boolean;
  gps: boolean;
}

interface SensorControlsProps {
  readonly activeSensors: Sensors;
  readonly setActiveSensors: (sensors: Sensors) => void;
}

export function SensorControls({ activeSensors, setActiveSensors }: SensorControlsProps) {
  const { requestCameraPermission, requestMicrophonePermission, requestGeolocationPermission } = useDevicePermissions();

  const toggleSensor = async (sensor: keyof Sensors) => {
    let granted = false;

    // If trying to activate a sensor
    if (!activeSensors[sensor]) {
      switch (sensor) {
        case 'camera':
          granted = await requestCameraPermission();
          break;
        case 'microphone':
          granted = await requestMicrophonePermission();
          break;
        case 'gps':
          granted = await requestGeolocationPermission();
          break;
      }

      if (!granted) {
        return; // Don't toggle if permission was denied
      }
    }

    setActiveSensors({
      ...activeSensors,
      [sensor]: !activeSensors[sensor]
    });
  };

  return (
    <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
      <h2 className="text-emerald-400 mb-4">Sensor Controls</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Microphone */}
        <Button
          onClick={() => toggleSensor('microphone')}
          variant={activeSensors.microphone ? 'default' : 'outline'}
          className={`h-24 flex flex-col gap-2 ${
            activeSensors.microphone 
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-400' 
              : 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 border-slate-700'
          }`}
        >
          <Mic className={`h-8 w-8 ${activeSensors.microphone ? 'animate-pulse' : ''}`} />
          <div className="text-center">
            <div>Microphone</div>
            <div className="text-xs opacity-70">{activeSensors.microphone ? 'Active' : 'Inactive'}</div>
          </div>
        </Button>

        {/* Camera */}
        <Button
          onClick={() => toggleSensor('camera')}
          variant={activeSensors.camera ? 'default' : 'outline'}
          className={`h-24 flex flex-col gap-2 ${
            activeSensors.camera 
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-400' 
              : 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 border-slate-700'
          }`}
        >
          <Camera className={`h-8 w-8 ${activeSensors.camera ? 'animate-pulse' : ''}`} />
          <div className="text-center">
            <div>Camera</div>
            <div className="text-xs opacity-70">{activeSensors.camera ? 'Active' : 'Inactive'}</div>
          </div>
        </Button>

        {/* GPS */}
        <Button
          onClick={() => toggleSensor('gps')}
          variant={activeSensors.gps ? 'default' : 'outline'}
          className={`h-24 flex flex-col gap-2 ${
            activeSensors.gps 
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-400' 
              : 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 border-slate-700'
          }`}
        >
          <MapPin className={`h-8 w-8 ${activeSensors.gps ? 'animate-pulse' : ''}`} />
          <div className="text-center">
            <div>GPS</div>
            <div className="text-xs opacity-70">{activeSensors.gps ? 'Active' : 'Inactive'}</div>
          </div>
        </Button>
      </div>
    </Card>
  );
}
