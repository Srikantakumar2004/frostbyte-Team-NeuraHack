import { Card } from './ui/card';
import { MapPin, Navigation } from 'lucide-react';

interface MapViewProps {
  location: {
    lat: number;
    lng: number;
  };
  overallRisk: 'low' | 'moderate' | 'high' | 'critical';
}

export function MapView({ location, overallRisk }: MapViewProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return '#ef4444';
      case 'high': return '#f97316';
      case 'moderate': return '#eab308';
      default: return '#10b981';
    }
  };

  return (
    <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4">
        <Navigation className="h-6 w-6 text-emerald-400" />
        <h2 className="text-emerald-400">Location & Risk Map</h2>
      </div>

      {/* Map Container */}
      <div className="relative h-64 bg-slate-800 rounded-lg overflow-hidden mb-4">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900">
          {/* Grid pattern for map effect */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, #475569 1px, transparent 1px),
                linear-gradient(to bottom, #475569 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px'
            }}
          />
        </div>

        {/* Location Marker */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Pulsing ring */}
            <div 
              className="absolute inset-0 rounded-full animate-ping opacity-75"
              style={{ 
                backgroundColor: getRiskColor(overallRisk),
                width: '80px',
                height: '80px',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            />
            {/* Main marker */}
            <MapPin 
              className="h-12 w-12 relative z-10" 
              style={{ color: getRiskColor(overallRisk) }}
            />
          </div>
        </div>

        {/* Risk indicator overlay */}
        <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-emerald-500/30">
          <p className="text-xs text-slate-400 mb-1">Current Risk</p>
          <p 
            className="uppercase tracking-wider"
            style={{ color: getRiskColor(overallRisk) }}
          >
            {overallRisk}
          </p>
        </div>
      </div>

      {/* Location Details */}
      <div className="space-y-2">
        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
          <span className="text-slate-400 text-sm">Latitude</span>
          <span className="text-emerald-400">{location.lat.toFixed(6)}°</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
          <span className="text-slate-400 text-sm">Longitude</span>
          <span className="text-emerald-400">{location.lng.toFixed(6)}°</span>
        </div>
      </div>

      {/* Status Info */}
      <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
        <p className="text-sm text-slate-400">
          <span className="text-emerald-400">GPS Active:</span> Your location is being monitored for pollution hotspots in real-time.
        </p>
      </div>
    </Card>
  );
}
