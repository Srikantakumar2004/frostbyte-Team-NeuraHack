import { Card } from './ui/card';
import { Activity, Wind, Eye, AlertTriangle } from 'lucide-react';
import { PollutionChart } from './PollutionChart';
import { Badge } from './ui/badge';

interface DashboardProps {
  sensorData: {
    noise: number;
    airQuality: number;
    visualPollution: number;
  };
  overallRisk: 'low' | 'moderate' | 'high' | 'critical';
}

export function Dashboard({ sensorData, overallRisk }: DashboardProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'moderate': return 'text-yellow-500';
      default: return 'text-emerald-500';
    }
  };

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'bg-red-500/10 border-red-500/30';
      case 'high': return 'bg-orange-500/10 border-orange-500/30';
      case 'moderate': return 'bg-yellow-500/10 border-yellow-500/30';
      default: return 'bg-emerald-500/10 border-emerald-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Risk Status */}
      <Card className={`p-6 ${getRiskBgColor(overallRisk)} backdrop-blur-sm`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AlertTriangle className={`h-12 w-12 ${getRiskColor(overallRisk)}`} />
            <div>
              <p className="text-slate-400 text-sm">Overall Pollution Risk</p>
              <h2 className={`${getRiskColor(overallRisk)} uppercase tracking-wider`}>
                {overallRisk}
              </h2>
            </div>
          </div>
          <Badge 
            variant="outline" 
            className={`${getRiskColor(overallRisk)} border-current px-6 py-2`}
          >
            Live Monitoring
          </Badge>
        </div>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Noise Pollution */}
        <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <Activity className="h-6 w-6 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-sm">Noise Level</p>
                <p className="text-emerald-400">{sensorData.noise.toFixed(1)} dB</p>
              </div>
            </div>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${sensorData.noise}%` }}
            />
          </div>
        </Card>

        {/* Air Quality */}
        <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <Wind className="h-6 w-6 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-sm">Air Quality Index</p>
                <p className="text-emerald-400">{sensorData.airQuality.toFixed(0)} AQI</p>
              </div>
            </div>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.min((sensorData.airQuality / 500) * 100, 100)}%` }}
            />
          </div>
        </Card>

        {/* Visual Pollution */}
        <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <Eye className="h-6 w-6 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-sm">Visual Pollution</p>
                <p className="text-emerald-400">{sensorData.visualPollution.toFixed(1)}%</p>
              </div>
            </div>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${sensorData.visualPollution}%` }}
            />
          </div>
        </Card>
      </div>

      {/* Chart */}
      <PollutionChart sensorData={sensorData} />
    </div>
  );
}
