import { Card } from './ui/card';
import { Heart, ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';

interface HealthTipsProps {
  overallRisk: 'low' | 'moderate' | 'high' | 'critical';
  sensorData: {
    noise: number;
    airQuality: number;
    visualPollution: number;
  };
}

export function HealthTips({ overallRisk, sensorData }: HealthTipsProps) {
  const getTips = () => {
    const tips = [];

    // Noise-based tips
    if (sensorData.noise > 70) {
      tips.push({
        icon: AlertCircle,
        title: 'High Noise Exposure',
        tip: 'Wear noise-canceling headphones or earplugs. Prolonged exposure can damage hearing.',
        severity: 'warning'
      });
    } else if (sensorData.noise < 30) {
      tips.push({
        icon: CheckCircle,
        title: 'Quiet Environment',
        tip: 'Noise levels are within safe limits. Good for relaxation and concentration.',
        severity: 'safe'
      });
    }

    // Air quality tips
    if (sensorData.airQuality > 150) {
      tips.push({
        icon: AlertCircle,
        title: 'Poor Air Quality',
        tip: 'Wear an N95 mask outdoors. Limit outdoor activities and keep windows closed.',
        severity: 'danger'
      });
    } else if (sensorData.airQuality > 100) {
      tips.push({
        icon: AlertCircle,
        title: 'Moderate Air Quality',
        tip: 'Sensitive individuals should reduce prolonged outdoor exertion.',
        severity: 'warning'
      });
    } else {
      tips.push({
        icon: CheckCircle,
        title: 'Good Air Quality',
        tip: 'Air quality is acceptable. Safe for outdoor activities.',
        severity: 'safe'
      });
    }

    // Visual pollution tips
    if (sensorData.visualPollution > 60) {
      tips.push({
        icon: AlertCircle,
        title: 'High Visual Pollution',
        tip: 'Take regular breaks to rest your eyes. Consider relocating to a less cluttered area.',
        severity: 'warning'
      });
    }

    // Overall risk tips
    if (overallRisk === 'critical') {
      tips.push({
        icon: AlertCircle,
        title: 'Critical Risk Level',
        tip: 'Seek indoor shelter immediately. Authorities have been notified.',
        severity: 'danger'
      });
    }

    return tips;
  };

  const tips = getTips();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'danger': return 'text-red-500 border-red-500/30 bg-red-500/5';
      case 'warning': return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/5';
      default: return 'text-emerald-500 border-emerald-500/30 bg-emerald-500/5';
    }
  };

  return (
    <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4">
        <Heart className="h-6 w-6 text-emerald-400" />
        <h2 className="text-emerald-400">Health Protection Tips</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          return (
            <Card 
              key={index}
              className={`p-4 border ${getSeverityColor(tip.severity)}`}
            >
              <div className="flex gap-3">
                <Icon className="h-5 w-5 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-slate-200 mb-1">{tip.title}</h4>
                  <p className="text-slate-400 text-sm">{tip.tip}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* General Wellness Tips */}
      <div className="mt-6 pt-6 border-t border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          <h3 className="text-slate-300">General Wellness</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="text-sm text-slate-400">
            <span className="text-emerald-400">•</span> Stay hydrated throughout the day
          </div>
          <div className="text-sm text-slate-400">
            <span className="text-emerald-400">•</span> Take breaks from screens regularly
          </div>
          <div className="text-sm text-slate-400">
            <span className="text-emerald-400">•</span> Monitor pollution levels daily
          </div>
        </div>
      </div>
    </Card>
  );
}
