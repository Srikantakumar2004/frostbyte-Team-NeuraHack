import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Bell, Send, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface AlertsPanelProps {
  sensorData: {
    noise: number;
    airQuality: number;
    visualPollution: number;
  };
  overallRisk: 'low' | 'moderate' | 'high' | 'critical';
}

interface Alert {
  id: string;
  type: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  timestamp: Date;
  autoSent: boolean;
}

export function AlertsPanel({ sensorData, overallRisk }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    // Generate alerts based on sensor data
    const newAlerts: Alert[] = [];

    if (sensorData.noise > 85) {
      newAlerts.push({
        id: `noise-${Date.now()}`,
        type: 'Noise Pollution',
        message: 'Dangerous noise levels detected. Hearing protection recommended.',
        severity: 'critical',
        timestamp: new Date(),
        autoSent: overallRisk === 'critical'
      });
    }

    if (sensorData.airQuality > 200) {
      newAlerts.push({
        id: `air-${Date.now()}`,
        type: 'Air Quality',
        message: 'Very unhealthy air quality detected. Indoor shelter recommended.',
        severity: 'critical',
        timestamp: new Date(),
        autoSent: overallRisk === 'critical'
      });
    }

    if (overallRisk === 'critical' && alerts.length === 0) {
      newAlerts.push({
        id: `critical-${Date.now()}`,
        type: 'Critical Alert',
        message: 'Critical pollution levels detected. Authorities have been automatically notified.',
        severity: 'critical',
        timestamp: new Date(),
        autoSent: true
      });
    }

    if (newAlerts.length > 0) {
      setAlerts(prev => {
        const combined = [...newAlerts, ...prev];
        return combined.slice(0, 5); // Keep only last 5 alerts
      });
    }
  }, [sensorData, overallRisk]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-500 border-red-500/30 bg-red-500/10';
      case 'warning': return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
      default: return 'text-blue-500 border-blue-500/30 bg-blue-500/10';
    }
  };

  const manualAlert = () => {
    const newAlert: Alert = {
      id: `manual-${Date.now()}`,
      type: 'Manual Report',
      message: 'Manual pollution report sent to local authorities.',
      severity: 'warning',
      timestamp: new Date(),
      autoSent: false
    };
    setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
  };

  return (
    <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Bell className="h-6 w-6 text-emerald-400" />
          <h2 className="text-emerald-400">Alerts & Notifications</h2>
        </div>
        <Button 
          onClick={manualAlert}
          variant="outline"
          className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
        >
          <Send className="h-4 w-4 mr-2" />
          Report Issue
        </Button>
      </div>

      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <CheckCircle2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No active alerts</p>
            <p className="text-sm">All systems monitoring normally</p>
          </div>
        ) : (
          alerts.map(alert => (
            <Card 
              key={alert.id}
              className={`p-4 border ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  <span className="text-slate-200">{alert.type}</span>
                </div>
                {alert.autoSent && (
                  <Badge 
                    variant="outline" 
                    className="text-xs border-current"
                  >
                    Auto-sent
                  </Badge>
                )}
              </div>
              <p className="text-sm text-slate-400 mb-2">{alert.message}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="h-3 w-3" />
                {alert.timestamp.toLocaleTimeString()}
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Alert Settings Info */}
      <div className="mt-6 pt-6 border-t border-slate-800">
        <p className="text-slate-400 text-sm">
          <span className="text-emerald-400">Auto-Alert:</span> When pollution reaches critical levels, 
          authorities are automatically notified with your location and sensor data.
        </p>
      </div>
    </Card>
  );
}
