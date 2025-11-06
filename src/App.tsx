import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { SensorControls } from './components/SensorControls';
import { HealthTips } from './components/HealthTips';
import { AlertsPanel } from './components/AlertsPanel';
import { MapView } from './components/MapView';
import { WelcomePage } from './components/WelcomePage';
import { VoiceAssistant } from './components/VoiceAssistant';
import { Shield, Activity } from 'lucide-react';

interface SensorData {
  noise: number;
  airQuality: number;
  visualPollution: number;
  gpsLocation: {
    lat: number;
    lng: number;
  };
}

interface SensorStates {
  microphone: boolean;
  camera: boolean;
  gps: boolean;
}

type RiskLevel = 'low' | 'moderate' | 'high' | 'critical';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  
  const [sensorData, setSensorData] = useState<SensorData>({
    noise: 0,
    airQuality: 0,
    visualPollution: 0,
    gpsLocation: { lat: 40.7128, lng: -74.006 }
  });

  const [activeSensors, setActiveSensors] = useState<SensorStates>({
    microphone: false,
    camera: false,
    gps: false
  });

  const [overallRisk, setOverallRisk] = useState<RiskLevel>('low');

  const handleVoiceCommand = (command: string) => {
    switch (command) {
      case 'activate_camera':
        setActiveSensors(prev => ({ ...prev, camera: true }));
        break;
      case 'deactivate_camera':
        setActiveSensors(prev => ({ ...prev, camera: false }));
        break;
      case 'activate_microphone':
        setActiveSensors(prev => ({ ...prev, microphone: true }));
        break;
      case 'deactivate_microphone':
        setActiveSensors(prev => ({ ...prev, microphone: false }));
        break;
      case 'activate_gps':
        setActiveSensors(prev => ({ ...prev, gps: true }));
        break;
      case 'deactivate_gps':
        setActiveSensors(prev => ({ ...prev, gps: false }));
        break;
    }
  };

  useEffect(() => {
    // Simulate sensor data updates when sensors are active
    const interval = setInterval(() => {
      if (activeSensors.microphone || activeSensors.camera || activeSensors.gps) {
        setSensorData(prev => ({
          noise: activeSensors.microphone ? Math.random() * 100 : prev.noise,
          airQuality: activeSensors.camera ? Math.random() * 500 : prev.airQuality,
          visualPollution: activeSensors.camera ? Math.random() * 100 : prev.visualPollution,
          gpsLocation: activeSensors.gps 
            ? { 
                lat: 40.7128 + (Math.random() - 0.5) * 0.01, 
                lng: -74.006 + (Math.random() - 0.5) * 0.01 
              }
            : prev.gpsLocation
        }));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [activeSensors]);

  useEffect(() => {
    // Calculate overall risk based on sensor data
    const avgRisk = (sensorData.noise + sensorData.airQuality / 5 + sensorData.visualPollution) / 3;
    
    let newRisk: RiskLevel = 'low';
    if (avgRisk > 75) newRisk = 'critical';
    else if (avgRisk > 50) newRisk = 'high';
    else if (avgRisk > 25) newRisk = 'moderate';
    
    setOverallRisk(newRisk);
  }, [sensorData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
      {showWelcome ? (
        <WelcomePage onGetStarted={() => setShowWelcome(false)} />
      ) : (
        <>
          {/* Header */}
          <header className="border-b border-emerald-500/20 bg-slate-900/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Shield className="h-10 w-10 text-emerald-400" />
                  <Activity className="h-4 w-4 text-emerald-400 absolute -bottom-1 -right-1 animate-pulse" />
                </div>
                <div>
                  <h1 className="text-emerald-400">EcoSentinel</h1>
                  <p className="text-slate-400 text-xs">The AI Guardian of Your Surroundings</p>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-6 space-y-6">
            {/* Voice Assistant */}
            <VoiceAssistant
              onCommand={handleVoiceCommand}
              activeSensors={activeSensors}
              sensorData={sensorData}
              overallRisk={overallRisk}
            />

            {/* Sensor Controls */}
            <SensorControls 
              activeSensors={activeSensors}
              setActiveSensors={setActiveSensors}
            />

            {/* Dashboard */}
            <Dashboard 
              sensorData={sensorData}
              overallRisk={overallRisk}
            />

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Map View */}
              <MapView location={sensorData.gpsLocation} overallRisk={overallRisk} />

              {/* Alerts Panel */}
              <AlertsPanel 
                sensorData={sensorData}
                overallRisk={overallRisk}
              />
            </div>

            {/* Health Tips */}
            <HealthTips overallRisk={overallRisk} sensorData={sensorData} />
          </main>
        </>
      )}
    </div>
  );
}